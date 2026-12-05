import { DEMO_TRACKED_COMPLAINTS } from '../data/demoComplaints';
import { formatLocationHierarchy } from '../data/karnatakaDemoLocations';
import type {
  ComplaintDraft,
  LocalQueueItem,
  TrackedComplaintRecord,
} from '../types/complaint';
import {
  clearActiveDraft,
  getOutboxItemByClientId,
  getOutboxItems,
  upsertOutboxItem,
} from './offlineStorage';

/**
 * Indicates whether a live Gram Panchayat backend server is connected.
 * In Milestone 2, this remains false so the UI never pretends local storage is official registration.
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
      // Explicitly omit any complaint ID while offline.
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

  // Online flow: prepare payload and show realistic progress before local demonstration handling.
  await new Promise((resolve) => setTimeout(resolve, 650));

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
 * Uses clientSubmissionId to prevent duplicates and marks items cleanly as local demo synced
 * until a live backend server is connected.
 */
export async function syncOfflineQueue(): Promise<number> {
  const items = await getOutboxItems();
  const pending = items.filter((item) => item.queueState === 'queued_offline');
  if (pending.length === 0) return 0;

  let syncedCount = 0;
  let runningCount = items.length;

  for (const item of pending) {
    await upsertOutboxItem({ ...item, queueState: 'syncing' });
    await new Promise((resolve) => setTimeout(resolve, 300));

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

export function queueItemToTrackedRecord(item: LocalQueueItem): TrackedComplaintRecord {
  const locationKn = formatLocationHierarchy(item.draft.location, 'kn');
  const locationEn = formatLocationHierarchy(item.draft.location, 'en');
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

export async function lookupComplaintById(
  queryId: string
): Promise<TrackedComplaintRecord | null> {
  const normalized = queryId.trim().toUpperCase();
  if (!normalized) return null;

  const localItems = await getOutboxItems();
  const localMatch = localItems.find(
    (item) =>
      item.queueState === 'local_demo_saved' &&
      item.demoReferenceId?.toUpperCase() === normalized
  );
  if (localMatch) {
    return queueItemToTrackedRecord(localMatch);
  }

  const demoMatch = DEMO_TRACKED_COMPLAINTS.find(
    (record) => record.referenceId.toUpperCase() === normalized
  );
  return demoMatch ?? null;
}
