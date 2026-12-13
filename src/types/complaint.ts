export type ComplaintCategoryId =
  | 'roads'
  | 'water'
  | 'electricity'
  | 'sanitation'
  | 'public_property'
  | 'drainage';

export type LocationSource = 'gps_confirmed' | 'gps_adjusted' | 'manual';

export interface GpsCoordinates {
  lat: number;
  lng: number;
  accuracyMeters: number;
}

export interface ComplaintLocation {
  state: 'Karnataka';
  districtId: string;
  talukId: string;
  gramPanchayatId: string;
  villageId: string;
  wardId: string;
  landmark: string;
  locationSource: LocationSource;
  gpsCoordinates?: GpsCoordinates;
}

export interface PhotoAttachment {
  id: string;
  blob: Blob;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  capturedVia: 'camera' | 'gallery';
}

export interface VoiceAttachment {
  blob: Blob;
  mimeType: string;
  durationSeconds: number;
}

export interface ComplaintDraft {
  clientSubmissionId: string;
  categoryId: ComplaintCategoryId | null;
  photos: PhotoAttachment[];
  location: ComplaintLocation;
  textDescription: string;
  voiceNote: VoiceAttachment | null;
  mediaConsent: boolean;
  updatedAt: string;
}

export type QueueState = 'queued_offline' | 'syncing' | 'local_demo_saved';

export interface LocalQueueItem {
  clientSubmissionId: string;
  draft: ComplaintDraft;
  queueState: QueueState;
  demoReferenceId?: string;
  createdAt: string;
  syncedAt?: string;
}

export type ComplaintRecordStatus =
  | 'submitted'
  | 'under_review'
  | 'action_started'
  | 'resolved'
  | 'more_info_required'
  | 'rejected';

export type ComplaintSeverity = 'low' | 'medium' | 'high' | 'urgent';

export interface PanchayatOfficial {
  id: string;
  employeeCode: string;
  nameKn: string;
  nameEn: string;
  roleKn: string;
  roleEn: string;
  departmentKn: string;
  departmentEn: string;
  panchayatScopeKn: string;
  panchayatScopeEn: string;
}

export interface ComplaintAssignment {
  officialId: string;
  officialNameKn: string;
  officialNameEn: string;
  roleKn: string;
  roleEn: string;
  departmentKn: string;
  departmentEn: string;
  assignedByKn: string;
  assignedByEn: string;
  assignedAt: string;
  internalNotes: string;
}

export interface ResolutionEvidence {
  actionTaken: string;
  resolutionDate: string;
  notes: string;
  photos: PhotoAttachment[];
  recordedByKn: string;
  recordedByEn: string;
  recordedAt: string;
}

export type AuditTrailEventType =
  | 'complaint_received'
  | 'complaint_reviewed'
  | 'official_assigned'
  | 'priority_changed'
  | 'status_changed'
  | 'action_recorded'
  | 'resolution_submitted';

export interface AuditTrailEntry {
  id: string;
  type: AuditTrailEventType;
  timestamp: string;
  previousStatus?: ComplaintRecordStatus;
  newStatus?: ComplaintRecordStatus;
  actorNameKn: string;
  actorNameEn: string;
  actorRoleKn: string;
  actorRoleEn: string;
  summaryKn: string;
  summaryEn: string;
  details?: string;
}

/**
 * Append-only administrative updates persisted in IndexedDB without mutating
 * the citizen's original submission or photographic/voice evidence.
 */
export interface AdministrativeOverlay {
  complaintId: string;
  status: ComplaintRecordStatus;
  severity: ComplaintSeverity;
  assignment?: ComplaintAssignment;
  latestActionNote?: string;
  statusReason?: string;
  resolution?: ResolutionEvidence;
  auditTrail: AuditTrailEntry[];
  lastUpdatedAt: string;
}

export interface ComplaintTimelineEntry {
  status: ComplaintRecordStatus;
  timestamp: string;
  noteKn: string;
  noteEn: string;
}

export interface TrackedComplaintRecord {
  referenceId: string;
  isDemoRecord: boolean;
  isLocalDeviceDemo?: boolean;
  categoryId: ComplaintCategoryId;
  locationLabelKn: string;
  locationLabelEn: string;
  villageNameKn?: string;
  villageNameEn?: string;
  gramPanchayatNameKn?: string;
  gramPanchayatNameEn?: string;
  landmark?: string;
  severity?: ComplaintSeverity;
  status: ComplaintRecordStatus;
  submittedAt: string;
  lastUpdatedAt: string;
  latestUpdateKn: string;
  latestUpdateEn: string;
  panchayatActionKn?: string;
  panchayatActionEn?: string;
  statusReasonKn?: string;
  statusReasonEn?: string;
  attachedPhotos?: PhotoAttachment[];
  timeline: ComplaintTimelineEntry[];
}

/**
 * Unified complaint view shared between Citizen tracking and Panchayat management.
 * Keeps original citizen evidence strictly separate from official resolution evidence.
 */
export interface UnifiedComplaintRecord {
  complaintId: string;
  source: 'citizen_local_submission' | 'demo_seed';
  queueState?: QueueState;
  isDemoRecord: boolean;
  categoryId: ComplaintCategoryId;
  status: ComplaintRecordStatus;
  severity: ComplaintSeverity;
  submittedAt: string;
  lastUpdatedAt: string;
  locationLabelKn: string;
  locationLabelEn: string;
  villageNameKn: string;
  villageNameEn: string;
  gramPanchayatNameKn: string;
  gramPanchayatNameEn: string;
  landmark?: string;
  citizenDescription?: string;
  citizenPhotos: PhotoAttachment[];
  citizenVoiceNote: VoiceAttachment | null;
  mediaConsent: boolean;
  assignment?: ComplaintAssignment;
  latestActionNote?: string;
  statusReason?: string;
  resolution?: ResolutionEvidence;
  auditTrail: AuditTrailEntry[];
}
