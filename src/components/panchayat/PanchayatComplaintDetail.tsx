import { useEffect, useMemo, useRef, useState } from 'react';
import { PANCHAYAT_DEMO_OFFICIALS } from '../../data/panchayatDemoPersonnel';
import { COMPLAINT_CATEGORIES } from '../../i18n/citizenTranslations';
import type { PanchayatPortalTranslation } from '../../i18n/portalDemoTranslations';
import type { Language } from '../../i18n/types';
import {
  assignComplaintOfficial,
  updateComplaintSeverity,
  updateComplaintStatusAdmin,
} from '../../services/complaintService';
import type {
  ComplaintRecordStatus,
  ComplaintSeverity,
  PanchayatOfficial,
  PhotoAttachment,
  UnifiedComplaintRecord,
} from '../../types/complaint';
import { processImageFile } from '../../utils/imageProcessor';
import { formatLocalizedDate } from '../../utils/complaintMetrics';
import {
  AlertIcon,
  ArrowLeftIcon,
  CameraIcon,
  CheckCircleIcon,
  ShieldIcon,
  TrashIcon,
} from '../Icons';

interface PanchayatComplaintDetailProps {
  language: Language;
  t: PanchayatPortalTranslation;
  complaint: UnifiedComplaintRecord;
  activeOfficial: PanchayatOfficial;
  onComplaintUpdated: () => Promise<void>;
  onBackToList: () => void;
}

export function PanchayatComplaintDetail({
  language,
  t,
  complaint,
  activeOfficial,
  onComplaintUpdated,
  onBackToList,
}: PanchayatComplaintDetailProps) {
  const { detail } = t;

  const [severity, setSeverity] = useState<ComplaintSeverity>(complaint.severity);
  const [selectedOfficialId, setSelectedOfficialId] = useState<string>(
    complaint.assignment?.officialId ?? PANCHAYAT_DEMO_OFFICIALS[0].id
  );
  const [internalNotes, setInternalNotes] = useState<string>(
    complaint.assignment?.internalNotes ?? ''
  );

  const [newStatus, setNewStatus] = useState<ComplaintRecordStatus>(complaint.status);
  const [explanationOrAction, setExplanationOrAction] = useState<string>('');
  const [resolutionDate, setResolutionDate] = useState<string>(
    new Date().toISOString().slice(0, 10)
  );
  const [resolutionNotes, setResolutionNotes] = useState<string>('');
  const [completionPhotos, setCompletionPhotos] = useState<PhotoAttachment[]>([]);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  const completionInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setSeverity(complaint.severity);
    setNewStatus(complaint.status);
    setSelectedOfficialId(complaint.assignment?.officialId ?? PANCHAYAT_DEMO_OFFICIALS[0].id);
    setInternalNotes(complaint.assignment?.internalNotes ?? '');
    setCompletionPhotos(complaint.resolution?.photos ?? []);
    setErrorMsg(null);
  }, [complaint]);

  const citizenPhotoUrls = useMemo(
    () =>
      complaint.citizenPhotos.map((p) => ({
        id: p.id,
        url: URL.createObjectURL(p.blob),
        name: p.fileName,
      })),
    [complaint.citizenPhotos]
  );

  const completionPhotoUrls = useMemo(
    () =>
      completionPhotos.map((p) => ({
        id: p.id,
        url: URL.createObjectURL(p.blob),
        name: p.fileName,
      })),
    [completionPhotos]
  );

  const citizenVoiceUrl = useMemo(
    () =>
      complaint.citizenVoiceNote ? URL.createObjectURL(complaint.citizenVoiceNote.blob) : null,
    [complaint.citizenVoiceNote]
  );

  useEffect(() => {
    return () => {
      citizenPhotoUrls.forEach((p) => URL.revokeObjectURL(p.url));
      completionPhotoUrls.forEach((p) => URL.revokeObjectURL(p.url));
      if (citizenVoiceUrl) URL.revokeObjectURL(citizenVoiceUrl);
    };
  }, [citizenPhotoUrls, completionPhotoUrls, citizenVoiceUrl]);

  const category = COMPLAINT_CATEGORIES.find((c) => c.id === complaint.categoryId);

  const handleSavePriority = async () => {
    setErrorMsg(null);
    setSavedMsg(null);
    await updateComplaintSeverity(complaint.complaintId, severity, activeOfficial);
    await onComplaintUpdated();
    setSavedMsg(detail.savedFeedback);
  };

  const handleAssignOfficial = async () => {
    setErrorMsg(null);
    setSavedMsg(null);
    const official = PANCHAYAT_DEMO_OFFICIALS.find((o) => o.id === selectedOfficialId);
    if (!official) return;
    await assignComplaintOfficial(
      complaint.complaintId,
      official,
      internalNotes,
      activeOfficial
    );
    await onComplaintUpdated();
    setSavedMsg(detail.savedFeedback);
  };

  const handleAddCompletionPhoto = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    try {
      const processed = await processImageFile(files[0]);
      const attachment: PhotoAttachment = {
        id: `res-photo-${Date.now()}`,
        blob: processed.blob,
        fileName: files[0].name || 'completion.jpg',
        mimeType: processed.mimeType,
        sizeBytes: processed.sizeBytes,
        capturedVia: 'gallery',
      };
      setCompletionPhotos((prev) => [...prev.slice(0, 2), attachment]);
    } catch {
      // Ignore invalid image file silently
    }
  };

  const handleUpdateStatus = async () => {
    setErrorMsg(null);
    setSavedMsg(null);

    try {
      await updateComplaintStatusAdmin(
        complaint.complaintId,
        {
          newStatus,
          explanationOrAction,
          resolutionDate,
          resolutionNotes,
          completionPhotos,
        },
        activeOfficial
      );
      setExplanationOrAction('');
      setResolutionNotes('');
      await onComplaintUpdated();
      setSavedMsg(detail.savedFeedback);
    } catch (err) {
      if (err instanceof Error && err.message === 'REJECTION_REASON_REQUIRED') {
        setErrorMsg(detail.errorRejectionReason);
      } else if (err instanceof Error && err.message === 'RESOLUTION_ACTION_REQUIRED') {
        setErrorMsg(detail.errorResolutionAction);
      }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
      <div>
        <button type="button" className="btn btn-secondary" onClick={onBackToList}>
          <ArrowLeftIcon width={18} height={18} />
          <span>{detail.backToList}</span>
        </button>
      </div>

      {/* Case Summary Header */}
      <div className="admin-page-header">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 'var(--space-3)', alignItems: 'center' }}>
          <div>
            <span className="draft-pill" style={{ marginBottom: '0.4rem' }}>
              {complaint.source === 'citizen_local_submission'
                ? detail.sourceCitizenLocal
                : detail.sourceDemoSeed}
            </span>
            <h2 className="admin-page-title">{complaint.complaintId}</h2>
            <p className="admin-page-subtitle">
              {language === 'kn' ? category?.labelKn : category?.labelEn} •{' '}
              {language === 'kn' ? complaint.locationLabelKn : complaint.locationLabelEn}
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span className={`status-badge status-badge--${complaint.status}`}>
              {t.statusLabels[complaint.status]}
            </span>
            <span className={`priority-badge priority-badge--${complaint.severity}`}>
              {t.severityLabels[complaint.severity]}
            </span>
          </div>
        </div>
      </div>

      <div className="detail-workspace-grid">
        {/* Left Column: Read-Only Citizen Evidence */}
        <section className="panel-card" aria-label={detail.citizenEvidenceHeading}>
          <h3 className="panel-title">{detail.citizenEvidenceHeading}</h3>
          <p style={{ marginTop: 0, fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)' }}>
            {detail.citizenEvidenceSubtitle}
          </p>

          <div className="demo-disclosure-banner" style={{ backgroundColor: 'var(--color-primary-soft)', borderColor: 'var(--color-primary-border)', color: 'var(--color-primary-deep)' }}>
            <ShieldIcon width={19} height={19} />
            <span>{detail.privacyBanner}</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div>
              <div className="review-label">{detail.locationLabel}</div>
              <div className="review-value">
                {language === 'kn' ? complaint.locationLabelKn : complaint.locationLabelEn}
              </div>
              {complaint.landmark && (
                <div style={{ fontSize: 'var(--text-sm)', marginTop: '0.25rem' }}>
                  <strong>{detail.landmarkLabel}: </strong>
                  {complaint.landmark}
                </div>
              )}
            </div>

            <div className="form-grid">
              <div>
                <div className="review-label">{detail.submittedAtLabel}</div>
                <div style={{ fontSize: 'var(--text-sm)' }}>
                  {formatLocalizedDate(complaint.submittedAt, language)}
                </div>
              </div>
              <div>
                <div className="review-label">{detail.lastUpdatedLabel}</div>
                <div style={{ fontSize: 'var(--text-sm)' }}>
                  {formatLocalizedDate(complaint.lastUpdatedAt, language)}
                </div>
              </div>
            </div>

            <div>
              <div className="review-label" style={{ marginBottom: '0.4rem' }}>
                {language === 'kn' ? 'ನಾಗರಿಕ ಫೋಟೋ ಸಾಕ್ಷ್ಯ' : 'Original Citizen Photographs'}
              </div>
              {citizenPhotoUrls.length === 0 ? (
                <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-ink-muted)' }}>
                  {detail.noCitizenPhotos}
                </p>
              ) : (
                <div className="evidence-photo-grid">
                  {citizenPhotoUrls.map((p) => (
                    <div key={p.id} className="evidence-photo-card">
                      <img src={p.url} alt={p.name} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <div className="review-label" style={{ marginBottom: '0.3rem' }}>
                {language === 'kn' ? 'ನಾಗರಿಕ ವಿವರಣೆ' : 'Citizen Description'}
              </div>
              <p style={{ margin: 0, fontSize: 'var(--text-base)' }}>
                {complaint.citizenDescription ?? detail.noCitizenText}
              </p>
            </div>

            <div>
              <div className="review-label" style={{ marginBottom: '0.3rem' }}>
                {language === 'kn' ? 'ಧ್ವನಿ ಸಂದೇಶ' : 'Citizen Voice Note'}
              </div>
              {citizenVoiceUrl ? (
                <audio controls src={citizenVoiceUrl} className="voice-audio-player" />
              ) : (
                <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-ink-muted)' }}>
                  {detail.noCitizenVoice}
                </p>
              )}
            </div>

            <div>
              <span className="draft-pill">
                {complaint.mediaConsent
                  ? detail.mediaConsentGranted
                  : detail.mediaConsentRestricted}
              </span>
            </div>
          </div>
        </section>

        {/* Right Column: Official Actions, Assignment & Resolution */}
        <section className="panel-card" aria-label={detail.officialWorkspaceHeading}>
          <h3 className="panel-title">{detail.officialWorkspaceHeading}</h3>

          {savedMsg && (
            <div className="step-info-banner" role="status" style={{ backgroundColor: 'var(--color-primary-soft)', borderColor: 'var(--color-primary-border)', color: 'var(--color-primary-deep)' }}>
              <CheckCircleIcon width={20} height={20} />
              <span>{savedMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div className="step-error-banner" role="alert" style={{ marginTop: 0, marginBottom: 'var(--space-4)' }}>
              <AlertIcon width={20} height={20} />
              <span>{errorMsg}</span>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
            {/* Priority Selection */}
            <div className="admin-form-section">
              <label htmlFor="admin-priority" className="form-label">
                {detail.priorityLabel}
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                <select
                  id="admin-priority"
                  className="form-select"
                  style={{ flex: 1, minWidth: '180px' }}
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value as ComplaintSeverity)}
                >
                  {(Object.keys(t.severityLabels) as ComplaintSeverity[]).map((sev) => (
                    <option key={sev} value={sev}>
                      {t.severityLabels[sev]}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => void handleSavePriority()}
                >
                  {detail.savePriorityBtn}
                </button>
              </div>
            </div>

            {/* Assignment Management */}
            <div className="admin-form-section">
              <h4 style={{ margin: 0, fontSize: 'var(--text-base)' }}>
                {detail.assignmentHeading}
              </h4>

              {complaint.assignment && (
                <div style={{ padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
                  <div>
                    <strong>{detail.assignedToLabel}: </strong>
                    {language === 'kn'
                      ? `${complaint.assignment.officialNameKn} (${complaint.assignment.roleKn})`
                      : `${complaint.assignment.officialNameEn} (${complaint.assignment.roleEn})`}
                  </div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-muted)' }}>
                    {detail.departmentLabel}:{' '}
                    {language === 'kn'
                      ? complaint.assignment.departmentKn
                      : complaint.assignment.departmentEn}{' '}
                    • {detail.assignedAtLabel}:{' '}
                    {formatLocalizedDate(complaint.assignment.assignedAt, language)}
                  </div>
                </div>
              )}

              <div className="form-field">
                <label htmlFor="assign-official" className="form-label">
                  {detail.selectOfficialLabel}
                </label>
                <select
                  id="assign-official"
                  className="form-select"
                  value={selectedOfficialId}
                  onChange={(e) => setSelectedOfficialId(e.target.value)}
                >
                  {PANCHAYAT_DEMO_OFFICIALS.map((off) => (
                    <option key={off.id} value={off.id}>
                      {language === 'kn'
                        ? `${off.nameKn} — ${off.roleKn}`
                        : `${off.nameEn} — ${off.roleEn}`}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="assign-notes" className="form-label">
                  {detail.internalNotesLabel}
                </label>
                <input
                  id="assign-notes"
                  type="text"
                  className="form-input"
                  value={internalNotes}
                  placeholder={detail.internalNotesPlaceholder}
                  onChange={(e) => setInternalNotes(e.target.value)}
                />
              </div>

              <div>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => void handleAssignOfficial()}
                >
                  {detail.saveAssignmentBtn}
                </button>
              </div>
            </div>

            {/* Status & Resolution Form */}
            <div className="admin-form-section">
              <h4 style={{ margin: 0, fontSize: 'var(--text-base)' }}>
                {detail.statusHeading}
              </h4>

              <div className="form-field">
                <label htmlFor="admin-status" className="form-label">
                  {detail.newStatusLabel}
                </label>
                <select
                  id="admin-status"
                  className="form-select"
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as ComplaintRecordStatus)}
                >
                  {(Object.keys(t.statusLabels) as ComplaintRecordStatus[]).map((st) => (
                    <option key={st} value={st}>
                      {t.statusLabels[st]}
                    </option>
                  ))}
                </select>
              </div>

              {newStatus === 'rejected' && (
                <p style={{ margin: 0, fontSize: 'var(--text-sm)', fontWeight: 700, color: '#8b1e1e' }}>
                  {detail.rejectionHint}
                </p>
              )}

              <div className="form-field">
                <label htmlFor="admin-explanation" className="form-label">
                  {detail.explanationLabel}
                </label>
                <textarea
                  id="admin-explanation"
                  className="form-textarea"
                  style={{ minHeight: '96px' }}
                  value={explanationOrAction}
                  placeholder={
                    newStatus === 'resolved'
                      ? detail.resolutionActionPlaceholder
                      : detail.explanationPlaceholder
                  }
                  onChange={(e) => setExplanationOrAction(e.target.value)}
                />
              </div>

              {newStatus === 'resolved' && (
                <>
                  <div className="form-field">
                    <label htmlFor="resolution-date" className="form-label">
                      {detail.resolutionDateLabel}
                    </label>
                    <input
                      id="resolution-date"
                      type="date"
                      className="form-input"
                      value={resolutionDate}
                      onChange={(e) => setResolutionDate(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="resolution-notes" className="form-label">
                      {detail.resolutionNotesLabel}
                    </label>
                    <input
                      id="resolution-notes"
                      type="text"
                      className="form-input"
                      value={resolutionNotes}
                      placeholder={detail.resolutionNotesPlaceholder}
                      onChange={(e) => setResolutionNotes(e.target.value)}
                    />
                  </div>

                  <div>
                    <div className="form-label" style={{ marginBottom: '0.4rem' }}>
                      {detail.completionPhotosLabel}
                    </div>
                    <input
                      ref={completionInputRef}
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => {
                        void handleAddCompletionPhoto(e.target.files);
                        e.target.value = '';
                      }}
                    />
                    <button
                      type="button"
                      className="btn btn-subtle"
                      onClick={() => completionInputRef.current?.click()}
                    >
                      <CameraIcon width={18} height={18} />
                      <span>{detail.addCompletionPhotoBtn}</span>
                    </button>

                    {completionPhotoUrls.length > 0 && (
                      <div className="evidence-photo-grid" style={{ marginTop: 'var(--space-3)' }}>
                        {completionPhotoUrls.map((p, idx) => (
                          <div key={p.id} className="evidence-photo-card">
                            <img src={p.url} alt={p.name} />
                            <div style={{ padding: '0.35rem' }}>
                              <button
                                type="button"
                                className="btn btn-subtle"
                                style={{ width: '100%', minHeight: '38px', fontSize: '0.82rem' }}
                                onClick={() =>
                                  setCompletionPhotos((prev) => prev.filter((_, i) => i !== idx))
                                }
                              >
                                <TrashIcon width={15} height={15} />
                                <span>{detail.removePhotoBtn}</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}

              <div>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => void handleUpdateStatus()}
                >
                  <CheckCircleIcon width={19} height={19} />
                  <span>{detail.updateStatusBtn}</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Append-Only Accountability Audit Trail */}
      <section className="panel-card" aria-label={detail.auditTrailHeading}>
        <h3 className="panel-title">{detail.auditTrailHeading}</h3>
        <p style={{ marginTop: 0, fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)' }}>
          {detail.auditTrailNote}
        </p>

        <ol className="audit-timeline-list">
          {complaint.auditTrail.map((entry) => (
            <li key={entry.id} className="audit-entry-card">
              <div className="audit-meta-row">
                <strong>
                  {detail.actorLabel}:{' '}
                  {language === 'kn'
                    ? `${entry.actorNameKn} (${entry.actorRoleKn})`
                    : `${entry.actorNameEn} (${entry.actorRoleEn})`}
                </strong>
                <span>{formatLocalizedDate(entry.timestamp, language)}</span>
              </div>

              <div style={{ fontWeight: 700, marginBottom: '0.2rem' }}>
                {language === 'kn' ? entry.summaryKn : entry.summaryEn}
              </div>

              {entry.previousStatus && entry.newStatus && entry.previousStatus !== entry.newStatus && (
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-ink-secondary)', marginBottom: '0.25rem' }}>
                  {detail.previousStatusLabel}: {t.statusLabels[entry.previousStatus]} →{' '}
                  {detail.newStatusBadgeLabel}: {t.statusLabels[entry.newStatus]}
                </div>
              )}

              {entry.details && (
                <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)' }}>
                  {entry.details}
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
