import {
  DEMO_SEED_METADATA,
  DEMO_TRACKED_COMPLAINTS,
} from '../data/demoComplaints';
import {
  ensureLgdLocationsLoaded,
  formatLgdLocationHierarchy,
  getLgdLocationParts,
} from './karnatakaLocationService';
import type {
  AdministrativeOverlay,
  AuditTrailEntry,
  ComplaintAssignment,
  ComplaintDraft,
  ComplaintRecordStatus,
  ComplaintSeverity,
  LocalQueueItem,
  PanchayatOfficial,
  PhotoAttachment,
  TrackedComplaintRecord,
  UnifiedComplaintRecord,
} from '../types/complaint';
import {
  clearActiveDraft,
  getAdministrativeOverlayById,
  getAllAdministrativeOverlays,
  getOutboxItemByClientId,
  getOutboxItems,
  saveAdministrativeOverlay,
  upsertOutboxItem,
} from './offlineStorage';

/**
 * Indicates whether a live Gram Panchayat backend server is connected.
 * Remains false until a shared server API is integrated; all persistence is local IndexedDB + demo seed.
 */
export const BACKEND_CONNECTED = false;

export interface SubmissionResult {
  outcome: 'queued_offline' | 'local_demo_only' | 'duplicate_prevented' | 'storage_error';
  isOfficialRegistration: false;
  clientSubmissionId: string;
  demoReferenceId?: string;
}

function buildDemoReferenceId(existingCount: number): string {
  const suffix = String(existingCount + 201).padStart(3, '0');
  return `DEMO-LOCAL-${suffix}`;
}

function createAuditId(): string {
  return `audit-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Submits or queues a citizen complaint cleanly separated from UI components.
 * Prevents duplicate submissions via clientSubmissionId and enforces honest online/offline states.
 */
export async function submitComplaint(
  draft: ComplaintDraft,
  isOnline: boolean
): Promise<SubmissionResult> {
  const existing = await getOutboxItemByClientId(draft.clientSubmissionId);
  if (existing) {
    return {
      outcome: 'duplicate_prevented',
      isOfficialRegistration: false,
      clientSubmissionId: existing.clientSubmissionId,
      demoReferenceId: existing.demoReferenceId,
    };
  }

  const now = new Date().toISOString();

  if (!isOnline) {
    const queuedItem: LocalQueueItem = {
      clientSubmissionId: draft.clientSubmissionId,
      draft,
      queueState: 'queued_offline',
      createdAt: now,
    };

    const saved = await upsertOutboxItem(queuedItem);
    if (!saved) {
      return {
        outcome: 'storage_error',
        isOfficialRegistration: false,
        clientSubmissionId: draft.clientSubmissionId,
      };
    }

    await clearActiveDraft();
    return {
      outcome: 'queued_offline',
      isOfficialRegistration: false,
      clientSubmissionId: draft.clientSubmissionId,
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 550));

  const allItems = await getOutboxItems();
  const demoReferenceId = buildDemoReferenceId(allItems.length);

  const demoSavedItem: LocalQueueItem = {
    clientSubmissionId: draft.clientSubmissionId,
    draft,
    queueState: 'local_demo_saved',
    demoReferenceId,
    createdAt: now,
    syncedAt: now,
  };

  const saved = await upsertOutboxItem(demoSavedItem);
  if (!saved) {
    return {
      outcome: 'storage_error',
      isOfficialRegistration: false,
      clientSubmissionId: draft.clientSubmissionId,
    };
  }

  await clearActiveDraft();

  return {
    outcome: 'local_demo_only',
    isOfficialRegistration: false,
    clientSubmissionId: draft.clientSubmissionId,
    demoReferenceId,
  };
}

/**
 * Synchronizes queued offline complaints when internet returns.
 * Uses clientSubmissionId to prevent duplicates.
 */
export async function syncOfflineQueue(): Promise<number> {
  const items = await getOutboxItems();
  const pending = items.filter((item) => item.queueState === 'queued_offline');
  if (pending.length === 0) return 0;

  let syncedCount = 0;
  let runningCount = items.length;

  for (const item of pending) {
    await upsertOutboxItem({ ...item, queueState: 'syncing' });
    await new Promise((resolve) => setTimeout(resolve, 250));

    const demoReferenceId = item.demoReferenceId ?? buildDemoReferenceId(runningCount);
    runningCount += 1;

    const updated = await upsertOutboxItem({
      ...item,
      queueState: 'local_demo_saved',
      demoReferenceId,
      syncedAt: new Date().toISOString(),
    });

    if (updated) {
      syncedCount += 1;
    }
  }

  return syncedCount;
}

export async function listLocalQueueItems(): Promise<LocalQueueItem[]> {
  return getOutboxItems();
}

function buildInitialAuditFromSeed(seed: TrackedComplaintRecord): AuditTrailEntry[] {
  return seed.timeline.map((entry, idx) => ({
    id: `${seed.referenceId}-seed-${idx}`,
    type:
      entry.status === 'submitted'
        ? 'complaint_received'
        : entry.status === 'under_review'
        ? 'complaint_reviewed'
        : entry.status === 'resolved'
        ? 'resolution_submitted'
        : 'status_changed',
    timestamp: entry.timestamp,
    newStatus: entry.status,
    actorNameKn: entry.status === 'submitted' ? 'ನಾಗರಿಕ ಸಲ್ಲಿಕೆ' : 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ (ಪ್ರದರ್ಶನ)',
    actorNameEn: entry.status === 'submitted' ? 'Citizen Submission' : 'Gram Panchayat (Demo)',
    actorRoleKn: entry.status === 'submitted' ? 'ನಾಗರಿಕ' : 'ಆಡಳಿತ ಕಚೇರಿ',
    actorRoleEn: entry.status === 'submitted' ? 'Citizen' : 'Panchayat Office',
    summaryKn: entry.noteKn,
    summaryEn: entry.noteEn,
  }));
}

function mapQueueItemToUnified(
  item: LocalQueueItem,
  overlay?: AdministrativeOverlay
): UnifiedComplaintRecord {
  const complaintId = item.demoReferenceId ?? `OFFLINE-${item.clientSubmissionId.slice(0, 6).toUpperCase()}`;
  const locationKn = formatLgdLocationHierarchy(item.draft.location, 'kn');
  const locationEn = formatLgdLocationHierarchy(item.draft.location, 'en');
  const parts = getLgdLocationParts(item.draft.location);

  const initialAudit: AuditTrailEntry = {
    id: `${complaintId}-received`,
    type: 'complaint_received',
    timestamp: item.createdAt,
    newStatus: 'submitted',
    actorNameKn: 'ನಾಗರಿಕ ಸಲ್ಲಿಕೆ',
    actorNameEn: 'Citizen Submission',
    actorRoleKn: 'ನಾಗರಿಕ',
    actorRoleEn: 'Citizen',
    summaryKn:
      item.queueState === 'queued_offline'
        ? 'ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಸಾಧನದಲ್ಲಿ ದೂರು ದಾಖಲಾಗಿದೆ.'
        : 'ಸ್ಥಳೀಯ ಪ್ರದರ್ಶನ ಪಟ್ಟಿಯಲ್ಲಿ ದೂರು ದಾಖಲಾಗಿದೆ.',
    summaryEn:
      item.queueState === 'queued_offline'
        ? 'Complaint captured offline on device.'
        : 'Complaint recorded in local demonstration storage.',
  };

  return {
    complaintId,
    source: 'citizen_local_submission',
    queueState: item.queueState,
    isDemoRecord: true,
    categoryId: item.draft.categoryId ?? 'roads',
    status: overlay?.status ?? 'submitted',
    severity: overlay?.severity ?? 'medium',
    submittedAt: item.createdAt,
    lastUpdatedAt: overlay?.lastUpdatedAt ?? item.syncedAt ?? item.createdAt,
    locationLabelKn: locationKn,
    locationLabelEn: locationEn,
    villageNameKn: parts.villageNameKn,
    villageNameEn: parts.villageNameEn,
    gramPanchayatNameKn: parts.gramPanchayatNameKn,
    gramPanchayatNameEn: parts.gramPanchayatNameEn,
    landmark: item.draft.location.landmark || undefined,
    citizenDescription: item.draft.textDescription.trim() || undefined,
    citizenPhotos: item.draft.photos,
    citizenVoiceNote: item.draft.voiceNote,
    mediaConsent: item.draft.mediaConsent,
    assignment: overlay?.assignment,
    latestActionNote: overlay?.latestActionNote,
    statusReason: overlay?.statusReason,
    resolution: overlay?.resolution,
    auditTrail: overlay?.auditTrail?.length
      ? overlay.auditTrail
      : [initialAudit],
  };
}

function mapDemoSeedToUnified(
  seed: TrackedComplaintRecord,
  overlay?: AdministrativeOverlay
): UnifiedComplaintRecord {
  const meta = DEMO_SEED_METADATA[seed.referenceId];
  const baseAudit = buildInitialAuditFromSeed(seed);

  return {
    complaintId: seed.referenceId,
    source: 'demo_seed',
    isDemoRecord: true,
    categoryId: seed.categoryId,
    status: overlay?.status ?? seed.status,
    severity: overlay?.severity ?? meta?.severity ?? seed.severity ?? 'medium',
    submittedAt: seed.submittedAt,
    lastUpdatedAt: overlay?.lastUpdatedAt ?? seed.lastUpdatedAt,
    locationLabelKn: seed.locationLabelKn,
    locationLabelEn: seed.locationLabelEn,
    villageNameKn: meta?.villageNameKn ?? seed.villageNameKn ?? 'ಗ್ರಾಮ',
    villageNameEn: meta?.villageNameEn ?? seed.villageNameEn ?? 'Village',
    gramPanchayatNameKn: meta?.gramPanchayatNameKn ?? seed.gramPanchayatNameKn ?? 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ',
    gramPanchayatNameEn: meta?.gramPanchayatNameEn ?? seed.gramPanchayatNameEn ?? 'Gram Panchayat',
    landmark: seed.landmark,
    citizenDescription: meta?.citizenDescriptionKn
      ? `${meta.citizenDescriptionKn} / ${meta.citizenDescriptionEn}`
      : undefined,
    citizenPhotos: [],
    citizenVoiceNote: null,
    mediaConsent: meta?.mediaConsent ?? false,
    assignment: overlay?.assignment ?? meta?.initialAssignment,
    latestActionNote: overlay?.latestActionNote ?? seed.panchayatActionKn,
    statusReason: overlay?.statusReason ?? seed.statusReasonKn,
    resolution: overlay?.resolution,
    auditTrail: overlay?.auditTrail?.length ? overlay.auditTrail : baseAudit,
  };
}

/**
 * Returns the unified complaint list combining Citizen local submissions
 * and shared demonstration seed records, merged with any Panchayat administrative updates.
 */
export async function listUnifiedComplaints(): Promise<UnifiedComplaintRecord[]> {
  await ensureLgdLocationsLoaded();
  const [outbox, overlays] = await Promise.all([
    getOutboxItems(),
    getAllAdministrativeOverlays(),
  ]);

  const overlayMap = new Map(overlays.map((o) => [o.complaintId, o]));

  const localUnified = outbox.map((item) => {
    const id = item.demoReferenceId ?? `OFFLINE-${item.clientSubmissionId.slice(0, 6).toUpperCase()}`;
    return mapQueueItemToUnified(item, overlayMap.get(id));
  });

  const seedUnified = DEMO_TRACKED_COMPLAINTS.map((seed) =>
    mapDemoSeedToUnified(seed, overlayMap.get(seed.referenceId))
  );

  return [...localUnified, ...seedUnified].sort((a, b) =>
    b.submittedAt.localeCompare(a.submittedAt)
  );
}

export async function getUnifiedComplaintById(
  complaintId: string
): Promise<UnifiedComplaintRecord | null> {
  const all = await listUnifiedComplaints();
  return all.find((c) => c.complaintId.toUpperCase() === complaintId.trim().toUpperCase()) ?? null;
}

async function getOrCreateOverlay(complaintId: string): Promise<AdministrativeOverlay | null> {
  const existing = await getAdministrativeOverlayById(complaintId);
  if (existing) return existing;

  const unified = await getUnifiedComplaintById(complaintId);
  if (!unified) return null;

  return {
    complaintId: unified.complaintId,
    status: unified.status,
    severity: unified.severity,
    assignment: unified.assignment,
    latestActionNote: unified.latestActionNote,
    statusReason: unified.statusReason,
    resolution: unified.resolution,
    auditTrail: [...unified.auditTrail],
    lastUpdatedAt: unified.lastUpdatedAt,
  };
}

export async function assignComplaintOfficial(
  complaintId: string,
  official: PanchayatOfficial,
  internalNotes: string,
  actor: PanchayatOfficial
): Promise<UnifiedComplaintRecord | null> {
  const overlay = await getOrCreateOverlay(complaintId);
  if (!overlay) return null;

  const now = new Date().toISOString();
  const assignment: ComplaintAssignment = {
    officialId: official.id,
    officialNameKn: official.nameKn,
    officialNameEn: official.nameEn,
    roleKn: official.roleKn,
    roleEn: official.roleEn,
    departmentKn: official.departmentKn,
    departmentEn: official.departmentEn,
    assignedByKn: actor.nameKn,
    assignedByEn: actor.nameEn,
    assignedAt: now,
    internalNotes: internalNotes.trim(),
  };

  const entry: AuditTrailEntry = {
    id: createAuditId(),
    type: 'official_assigned',
    timestamp: now,
    previousStatus: overlay.status,
    newStatus: overlay.status,
    actorNameKn: actor.nameKn,
    actorNameEn: actor.nameEn,
    actorRoleKn: actor.roleKn,
    actorRoleEn: actor.roleEn,
    summaryKn: `${official.nameKn} (${official.roleKn}) ಅವರಿಗೆ ದೂರು ವಹಿಸಲಾಗಿದೆ.`,
    summaryEn: `Assigned to ${official.nameEn} (${official.roleEn}).`,
    details: internalNotes.trim() || undefined,
  };

  await saveAdministrativeOverlay({
    ...overlay,
    assignment,
    auditTrail: [...overlay.auditTrail, entry],
    lastUpdatedAt: now,
  });

  return getUnifiedComplaintById(complaintId);
}

export async function updateComplaintSeverity(
  complaintId: string,
  severity: ComplaintSeverity,
  actor: PanchayatOfficial
): Promise<UnifiedComplaintRecord | null> {
  const overlay = await getOrCreateOverlay(complaintId);
  if (!overlay || overlay.severity === severity) return getUnifiedComplaintById(complaintId);

  const now = new Date().toISOString();
  const entry: AuditTrailEntry = {
    id: createAuditId(),
    type: 'priority_changed',
    timestamp: now,
    previousStatus: overlay.status,
    newStatus: overlay.status,
    actorNameKn: actor.nameKn,
    actorNameEn: actor.nameEn,
    actorRoleKn: actor.roleKn,
    actorRoleEn: actor.roleEn,
    summaryKn: `ಆದ್ಯತೆಯನ್ನು "${overlay.severity}" ದಿಂದ "${severity}" ಗೆ ಬದಲಾಯಿಸಲಾಗಿದೆ.`,
    summaryEn: `Priority updated from "${overlay.severity}" to "${severity}".`,
  };

  await saveAdministrativeOverlay({
    ...overlay,
    severity,
    auditTrail: [...overlay.auditTrail, entry],
    lastUpdatedAt: now,
  });

  return getUnifiedComplaintById(complaintId);
}

export interface StatusUpdatePayload {
  newStatus: ComplaintRecordStatus;
  explanationOrAction: string;
  resolutionDate?: string;
  resolutionNotes?: string;
  completionPhotos?: PhotoAttachment[];
}

export async function updateComplaintStatusAdmin(
  complaintId: string,
  payload: StatusUpdatePayload,
  actor: PanchayatOfficial
): Promise<UnifiedComplaintRecord | null> {
  const overlay = await getOrCreateOverlay(complaintId);
  if (!overlay) return null;

  const trimmedNote = payload.explanationOrAction.trim();
  if (payload.newStatus === 'rejected' && !trimmedNote) {
    throw new Error('REJECTION_REASON_REQUIRED');
  }
  if (payload.newStatus === 'resolved' && !trimmedNote) {
    throw new Error('RESOLUTION_ACTION_REQUIRED');
  }

  const now = new Date().toISOString();
  const previousStatus = overlay.status;

  const entry: AuditTrailEntry = {
    id: createAuditId(),
    type: payload.newStatus === 'resolved' ? 'resolution_submitted' : 'status_changed',
    timestamp: now,
    previousStatus,
    newStatus: payload.newStatus,
    actorNameKn: actor.nameKn,
    actorNameEn: actor.nameEn,
    actorRoleKn: actor.roleKn,
    actorRoleEn: actor.roleEn,
    summaryKn: `ಸ್ಥಿತಿ "${previousStatus}" ದಿಂದ "${payload.newStatus}" ಗೆ ಬದಲಾಗಿದೆ.`,
    summaryEn: `Status changed from "${previousStatus}" to "${payload.newStatus}".`,
    details: trimmedNote || undefined,
  };

  const nextOverlay: AdministrativeOverlay = {
    ...overlay,
    status: payload.newStatus,
    latestActionNote: trimmedNote || overlay.latestActionNote,
    statusReason:
      payload.newStatus === 'rejected' || payload.newStatus === 'more_info_required'
        ? trimmedNote
        : overlay.statusReason,
    resolution:
      payload.newStatus === 'resolved'
        ? {
            actionTaken: trimmedNote,
            resolutionDate: payload.resolutionDate || now.slice(0, 10),
            notes: payload.resolutionNotes?.trim() ?? '',
            photos: payload.completionPhotos ?? [],
            recordedByKn: actor.nameKn,
            recordedByEn: actor.nameEn,
            recordedAt: now,
          }
        : overlay.resolution,
    auditTrail: [...overlay.auditTrail, entry],
    lastUpdatedAt: now,
  };

  await saveAdministrativeOverlay(nextOverlay);
  return getUnifiedComplaintById(complaintId);
}

export function queueItemToTrackedRecord(item: LocalQueueItem): TrackedComplaintRecord {
  const locationKn = formatLgdLocationHierarchy(item.draft.location, 'kn');
  const locationEn = formatLgdLocationHierarchy(item.draft.location, 'en');
  const refId = item.demoReferenceId ?? 'PENDING-OFFLINE';

  return {
    referenceId: refId,
    isDemoRecord: true,
    isLocalDeviceDemo: true,
    categoryId: item.draft.categoryId ?? 'roads',
    locationLabelKn: locationKn,
    locationLabelEn: locationEn,
    landmark: item.draft.location.landmark || undefined,
    status: 'submitted',
    submittedAt: item.createdAt,
    lastUpdatedAt: item.syncedAt ?? item.createdAt,
    latestUpdateKn:
      'ಈ ಸಾಧನದ ಪ್ರದರ್ಶನ ಪಟ್ಟಿಯಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ. ನಿಜವಾದ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಸರ್ವರ್ ಸಂಪರ್ಕದ ನಂತರ ಅಧಿಕೃತ ಪರಿಶೀಲನೆ ಆರಂಭವಾಗುತ್ತದೆ.',
    latestUpdateEn:
      'Saved in this device’s local demonstration log. Official Panchayat review will begin once a live backend server is connected.',
    timeline: [
      {
        status: 'submitted',
        timestamp: item.syncedAt ?? item.createdAt,
        noteKn: 'ಪ್ರದರ್ಶನ ಉಲ್ಲೇಖದೊಂದಿಗೆ ಸಾಧನದಲ್ಲಿ ದಾಖಲಾಗಿದೆ (ಅಧಿಕೃತ ನೋಂದಣಿ ಅಲ್ಲ).',
        noteEn: 'Recorded locally with a demonstration reference (not an official government registration).',
      },
    ],
  };
}

/**
 * Looks up a complaint for Citizen Tracking, automatically reflecting any
 * Panchayat administrative updates recorded on the same device.
 */
export async function lookupComplaintById(
  queryId: string
): Promise<TrackedComplaintRecord | null> {
  const normalized = queryId.trim().toUpperCase();
  if (!normalized) return null;

  const unified = await getUnifiedComplaintById(normalized);
  if (unified) {
    const lastAudit = unified.auditTrail[unified.auditTrail.length - 1];
    const seedMatch = DEMO_TRACKED_COMPLAINTS.find(
      (d) => d.referenceId.toUpperCase() === normalized
    );

    const hasAdminOverlay =
      Boolean(unified.resolution) ||
      Boolean(unified.latestActionNote && unified.source === 'citizen_local_submission') ||
      (seedMatch ? seedMatch.status !== unified.status || seedMatch.lastUpdatedAt !== unified.lastUpdatedAt : false);

    if (seedMatch && !hasAdminOverlay) {
      return seedMatch;
    }

    return {
      referenceId: unified.complaintId,
      isDemoRecord: true,
      isLocalDeviceDemo: unified.source === 'citizen_local_submission',
      categoryId: unified.categoryId,
      locationLabelKn: unified.locationLabelKn,
      locationLabelEn: unified.locationLabelEn,
      villageNameKn: unified.villageNameKn,
      villageNameEn: unified.villageNameEn,
      gramPanchayatNameKn: unified.gramPanchayatNameKn,
      gramPanchayatNameEn: unified.gramPanchayatNameEn,
      landmark: unified.landmark,
      severity: unified.severity,
      status: unified.status,
      submittedAt: unified.submittedAt,
      lastUpdatedAt: unified.lastUpdatedAt,
      latestUpdateKn:
        unified.resolution?.actionTaken ||
        unified.latestActionNote ||
        lastAudit?.summaryKn ||
        seedMatch?.latestUpdateKn ||
        'ಪ್ರದರ್ಶನ ಪಟ್ಟಿಯಲ್ಲಿ ದಾಖಲಾಗಿದೆ.',
      latestUpdateEn:
        unified.resolution?.actionTaken ||
        unified.latestActionNote ||
        lastAudit?.summaryEn ||
        seedMatch?.latestUpdateEn ||
        'Recorded in demonstration storage.',
      panchayatActionKn: unified.resolution?.actionTaken ?? unified.latestActionNote ?? seedMatch?.panchayatActionKn,
      panchayatActionEn: unified.resolution?.actionTaken ?? unified.latestActionNote ?? seedMatch?.panchayatActionEn,
      statusReasonKn: unified.statusReason ?? seedMatch?.statusReasonKn,
      statusReasonEn: unified.statusReason ?? seedMatch?.statusReasonEn,
      attachedPhotos: unified.citizenPhotos,
      timeline: unified.auditTrail.map((entry) => ({
        status: entry.newStatus ?? unified.status,
        timestamp: entry.timestamp,
        noteKn: entry.details ? `${entry.summaryKn} (${entry.details})` : entry.summaryKn,
        noteEn: entry.details ? `${entry.summaryEn} (${entry.details})` : entry.summaryEn,
      })),
    };
  }

  return null;
}
