import { useEffect, useMemo, useState } from 'react';
import { DEMO_TRACKED_COMPLAINTS } from '../../data/demoComplaints';
import { useAudioGuide } from '../../hooks/useAudioGuide';
import { COMPLAINT_CATEGORIES } from '../../i18n/citizenTranslations';
import type { CitizenPortalTranslation } from '../../i18n/citizenTypes';
import type { Language } from '../../i18n/types';
import { lookupComplaintById } from '../../services/complaintService';
import type {
  ComplaintRecordStatus,
  LocalQueueItem,
  TrackedComplaintRecord,
} from '../../types/complaint';
import {
  AlertIcon,
  ArrowLeftIcon,
  CheckCircleIcon,
  ClockIcon,
  HelpCircleIcon,
  SearchIcon,
  StopIcon,
  VolumeIcon,
} from '../Icons';

interface TrackComplaintViewProps {
  language: Language;
  t: CitizenPortalTranslation;
  initialQueryId?: string;
  queueItems: LocalQueueItem[];
  onBackHome: () => void;
}

const MAIN_PROGRESSION: ComplaintRecordStatus[] = [
  'submitted',
  'under_review',
  'action_started',
  'resolved',
];

function StatusIcon({ status }: { status: ComplaintRecordStatus }) {
  switch (status) {
    case 'resolved':
      return <CheckCircleIcon width={18} height={18} />;
    case 'more_info_required':
      return <HelpCircleIcon width={18} height={18} />;
    case 'rejected':
      return <AlertIcon width={18} height={18} />;
    default:
      return <ClockIcon width={18} height={18} />;
  }
}

function formatReadableDate(iso: string, language: Language): string {
  try {
    return new Intl.DateTimeFormat(language === 'kn' ? 'kn-IN' : 'en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function TrackComplaintView({
  language,
  t,
  initialQueryId = '',
  queueItems,
  onBackHome,
}: TrackComplaintViewProps) {
  const [queryId, setQueryId] = useState(initialQueryId || 'DEMO-KA-101');
  const [record, setRecord] = useState<TrackedComplaintRecord | null>(null);
  const [notFound, setNotFound] = useState(false);

  const audio = useAudioGuide(language);
  const { track } = t;

  const runLookup = async (idToSearch: string) => {
    const found = await lookupComplaintById(idToSearch);
    setRecord(found);
    setNotFound(!found && idToSearch.trim().length > 0);
  };

  useEffect(() => {
    const startId = initialQueryId || 'DEMO-KA-101';
    setQueryId(startId);
    void runLookup(startId);
  }, [initialQueryId]);

  const attachedPhotoUrls = useMemo(() => {
    if (!record?.attachedPhotos || record.attachedPhotos.length === 0) return [];
    return record.attachedPhotos.map((p) => ({
      id: p.id,
      url: URL.createObjectURL(p.blob),
      name: p.fileName,
    }));
  }, [record]);

  useEffect(() => {
    return () => {
      attachedPhotoUrls.forEach((p) => URL.revokeObjectURL(p.url));
    };
  }, [attachedPhotoUrls]);

  const localDemoRefs = queueItems.filter(
    (item) => item.queueState === 'local_demo_saved' && item.demoReferenceId
  );

  const category = record
    ? COMPLAINT_CATEGORIES.find((c) => c.id === record.categoryId)
    : null;

  const reachedIndex = record ? MAIN_PROGRESSION.indexOf(record.status) : -1;
  const progressionPct =
    reachedIndex >= 0
      ? Math.round(((reachedIndex + 1) / MAIN_PROGRESSION.length) * 100)
      : 0;

  return (
    <div className="wizard-shell">
      <div style={{ marginBottom: 'var(--space-4)' }}>
        <button type="button" className="btn btn-secondary" onClick={onBackHome}>
          <ArrowLeftIcon width={18} height={18} />
          <span>{t.nav.citizenHome}</span>
        </button>
      </div>

      <div className="citizen-header-bar">
        <div>
          <span className="section-eyebrow">{track.eyebrow}</span>
          <h1 className="citizen-header-title">{track.title}</h1>
          <p className="citizen-header-subtitle">{track.subtitle}</p>
        </div>

        <button
          type="button"
          className="btn btn-audio"
          aria-pressed={audio.isSpeaking}
          onClick={() => audio.speak(track.audioScript, t.home.audioUnsupportedNote)}
        >
          {audio.isSpeaking ? <StopIcon width={18} height={18} /> : <VolumeIcon width={20} height={20} />}
          <span>{audio.isSpeaking ? t.home.audioStopLabel : t.home.audioLabel}</span>
        </button>
      </div>

      {audio.statusMessage && (
        <p className="hero-audio-note" role="status" aria-live="polite" style={{ marginBottom: 'var(--space-4)' }}>
          {audio.statusMessage}
        </p>
      )}

      <div className="step-info-banner" role="note">
        <AlertIcon width={20} height={20} />
        <div>
          <strong>{track.demoDisclosureTitle}: </strong>
          <span>{track.demoDisclosureBody}</span>
        </div>
      </div>

      <div className="track-search-card">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void runLookup(queryId);
          }}
        >
          <label htmlFor="track-complaint-id" className="form-label" style={{ display: 'block', marginBottom: '0.5rem' }}>
            {track.inputLabel}
          </label>
          <div className="track-search-row">
            <input
              id="track-complaint-id"
              type="text"
              className="form-input"
              value={queryId}
              placeholder={track.inputPlaceholder}
              onChange={(e) => setQueryId(e.target.value)}
            />
            <button type="submit" className="btn btn-primary" style={{ whiteSpace: 'nowrap' }}>
              <SearchIcon width={19} height={19} />
              <span>{track.searchButton}</span>
            </button>
          </div>
        </form>

        <div style={{ marginTop: 'var(--space-4)' }}>
          <span style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--color-ink-secondary)' }}>
            {track.sampleIdsLabel}
          </span>
          <div className="sample-chips-row">
            {DEMO_TRACKED_COMPLAINTS.map((demo) => (
              <button
                key={demo.referenceId}
                type="button"
                className={`sample-id-chip ${
                  record?.referenceId === demo.referenceId ? 'is-active' : ''
                }`}
                onClick={() => {
                  setQueryId(demo.referenceId);
                  void runLookup(demo.referenceId);
                }}
              >
                {demo.referenceId} ({track.statusLabels[demo.status]})
              </button>
            ))}
          </div>
        </div>

        {localDemoRefs.length > 0 && (
          <div style={{ marginTop: 'var(--space-4)' }}>
            <span style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--color-primary)' }}>
              {track.localDemoIdsLabel}
            </span>
            <div className="sample-chips-row">
              {localDemoRefs.map((item) => (
                <button
                  key={item.clientSubmissionId}
                  type="button"
                  className={`sample-id-chip ${
                    record?.referenceId === item.demoReferenceId ? 'is-active' : ''
                  }`}
                  onClick={() => {
                    setQueryId(item.demoReferenceId!);
                    void runLookup(item.demoReferenceId!);
                  }}
                >
                  {item.demoReferenceId}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {notFound && (
        <div className="step-error-banner" role="alert">
          <AlertIcon width={20} height={20} />
          <span>{track.notFoundMessage}</span>
        </div>
      )}

      {record && (
        <article className="track-result-card">
          <div className="track-result-header">
            <div>
              <span className="draft-pill" style={{ marginBottom: '0.4rem' }}>
                {record.isLocalDeviceDemo ? track.localDeviceBadge : track.demoRecordBadge}
              </span>
              <h2 style={{ margin: 0, fontSize: 'var(--text-2xl)' }}>{record.referenceId}</h2>
            </div>

            <span className={`status-badge status-badge--${record.status}`}>
              <StatusIcon status={record.status} />
              <span>{track.statusLabels[record.status]}</span>
            </span>
          </div>

          <p style={{ margin: '0 0 var(--space-4)', fontWeight: 600, color: 'var(--color-ink-secondary)' }}>
            {track.statusDescriptions[record.status]}
          </p>

          {/* Animated Visual 4-Stage Status Progression */}
          {record.status !== 'rejected' && record.status !== 'more_info_required' && (
            <div className="track-progress-wrapper">
              <div className="wizard-progress-track" aria-hidden="true">
                <div
                  className="wizard-progress-fill"
                  style={{ width: `${progressionPct}%` }}
                />
              </div>
              <div className="status-progression-bar" aria-label={track.timelineTitle}>
                {MAIN_PROGRESSION.map((stepStatus, idx) => {
                  const isReached = idx <= reachedIndex;
                  const isCurrent = idx === reachedIndex;
                  return (
                    <div
                      key={stepStatus}
                      className={`progression-step ${isReached ? 'is-reached' : ''} ${
                        isCurrent ? 'is-current' : ''
                      }`}
                    >
                      <span className="progression-step-dot">
                        {isReached ? <CheckCircleIcon width={16} height={16} /> : idx + 1}
                      </span>
                      <span>{track.statusLabels[stepStatus]}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Category + Complaint Photograph Showcase */}
          <div className="track-visual-row">
            <div className="track-photo-box">
              {attachedPhotoUrls.length > 0 ? (
                <img
                  src={attachedPhotoUrls[0].url}
                  alt={attachedPhotoUrls[0].name}
                  className="track-photo-img"
                />
              ) : (
                category && (
                  <img
                    src={category.imageSrc}
                    alt={language === 'kn' ? category.imageAltKn : category.imageAltEn}
                    className="track-photo-img"
                  />
                )
              )}
              <span className="track-photo-caption">
                {attachedPhotoUrls.length > 0
                  ? language === 'kn'
                    ? 'ನೀವು ಲಗತ್ತಿಸಿದ ಫೋಟೋ'
                    : 'Your attached photo'
                  : language === 'kn'
                  ? 'ಪ್ರದರ್ಶನ ವಿಭಾಗದ ಪ್ರತಿನಿಧಿ ಚಿತ್ರ'
                  : 'Representative category image (demo seed)'}
              </span>
            </div>

            <div className="track-meta-box">
              <div>
                <span className="review-label">{track.categoryLabel}</span>
                <div className="review-value">
                  {category
                    ? language === 'kn'
                      ? `${category.labelKn} (${category.labelEn})`
                      : `${category.labelEn} (${category.labelKn})`
                    : record.categoryId}
                </div>
              </div>

              <div>
                <span className="review-label">{track.locationLabel}</span>
                <div className="review-value">
                  {language === 'kn' ? record.locationLabelKn : record.locationLabelEn}
                </div>
                {record.landmark && (
                  <div style={{ marginTop: '0.25rem', fontSize: 'var(--text-sm)' }}>
                    <strong>{track.landmarkLabel}: </strong>
                    <span>{record.landmark}</span>
                  </div>
                )}
              </div>

              <div className="form-grid">
                <div>
                  <span className="review-label">{track.submittedAtLabel}: </span>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>
                    {formatReadableDate(record.submittedAt, language)}
                  </div>
                </div>
                <div>
                  <span className="review-label">{track.lastUpdatedLabel}: </span>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>
                    {formatReadableDate(record.lastUpdatedAt, language)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="review-list" style={{ marginTop: 'var(--space-4)' }}>
            <div className="review-row">
              <span className="review-label">{track.latestUpdateLabel}</span>
              <span className="review-value">
                {language === 'kn' ? record.latestUpdateKn : record.latestUpdateEn}
              </span>
            </div>

            {(record.panchayatActionKn || record.panchayatActionEn) && (
              <div className="review-row" style={{ backgroundColor: 'var(--color-primary-soft)', borderColor: 'var(--color-primary-border)' }}>
                <span className="review-label">{track.panchayatActionLabel}</span>
                <span className="review-value">
                  {language === 'kn' ? record.panchayatActionKn : record.panchayatActionEn}
                </span>
              </div>
            )}

            {(record.statusReasonKn || record.statusReasonEn) && (
              <div className="review-row" style={{ backgroundColor: 'var(--color-accent-soft)', borderColor: 'var(--color-accent-border)' }}>
                <span className="review-label" style={{ color: 'var(--color-accent-ink)' }}>
                  {track.reasonLabel}
                </span>
                <span className="review-value">
                  {language === 'kn' ? record.statusReasonKn : record.statusReasonEn}
                </span>
              </div>
            )}
          </div>

          <h3 style={{ marginTop: 'var(--space-6)', marginBottom: '0.5rem' }}>
            {track.timelineTitle}
          </h3>
          <ol className="timeline-list">
            {record.timeline.map((entry, idx) => (
              <li key={`${entry.status}-${idx}`} className="timeline-item">
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <span className={`status-badge status-badge--${entry.status}`}>
                    {track.statusLabels[entry.status]}
                  </span>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink-muted)' }}>
                    {formatReadableDate(entry.timestamp, language)}
                  </span>
                </div>
                <div>{language === 'kn' ? entry.noteKn : entry.noteEn}</div>
              </li>
            ))}
          </ol>
        </article>
      )}
    </div>
  );
}
