import { formatLocationHierarchy } from '../../data/karnatakaDemoLocations';
import { useAudioGuide } from '../../hooks/useAudioGuide';
import { COMPLAINT_CATEGORIES } from '../../i18n/citizenTranslations';
import type { CitizenPortalTranslation } from '../../i18n/citizenTypes';
import type { Language } from '../../i18n/types';
import type { ComplaintDraft, LocalQueueItem } from '../../types/complaint';
import { CheckCircleIcon, ClockIcon, SearchIcon, StopIcon, VolumeIcon } from '../Icons';
import type { CitizenView } from '../Navbar';

interface CitizenHomeProps {
  language: Language;
  t: CitizenPortalTranslation;
  hasSavedDraft: boolean;
  savedDraft: ComplaintDraft | null;
  queueItems: LocalQueueItem[];
  isOnline: boolean;
  syncNotice: string | null;
  onSyncNow: () => void;
  onNavigate: (view: CitizenView) => void;
  onResumeDraft: () => void;
  onDiscardDraft: () => void;
  onTrackReference: (referenceId: string) => void;
}

export function CitizenHome({
  language,
  t,
  hasSavedDraft,
  savedDraft,
  queueItems,
  isOnline,
  syncNotice,
  onSyncNow,
  onNavigate,
  onResumeDraft,
  onDiscardDraft,
  onTrackReference,
}: CitizenHomeProps) {
  const audio = useAudioGuide(language);
  const { home } = t;

  const hasOfflinePending = queueItems.some((item) => item.queueState === 'queued_offline');

  return (
    <div>
      <div className="citizen-header-bar">
        <div>
          <span className="section-eyebrow">{home.eyebrow}</span>
          <h1 className="citizen-header-title">{home.title}</h1>
          <p className="citizen-header-subtitle">{home.subtitle}</p>
        </div>

        <button
          type="button"
          className="btn btn-audio"
          aria-pressed={audio.isSpeaking}
          onClick={() => audio.speak(home.audioScript, home.audioUnsupportedNote)}
        >
          {audio.isSpeaking ? <StopIcon width={18} height={18} /> : <VolumeIcon width={20} height={20} />}
          <span>{audio.isSpeaking ? home.audioStopLabel : home.audioLabel}</span>
        </button>
      </div>

      {audio.statusMessage && (
        <p className="hero-audio-note" role="status" aria-live="polite" style={{ marginBottom: 'var(--space-5)' }}>
          {audio.statusMessage}
        </p>
      )}

      {syncNotice && (
        <div className="step-info-banner" role="status" style={{ backgroundColor: 'var(--color-primary-soft)', borderColor: 'var(--color-primary-border)', color: 'var(--color-primary)' }}>
          <CheckCircleIcon width={20} height={20} />
          <span>{syncNotice}</span>
        </div>
      )}

      {hasSavedDraft && savedDraft && (
        <div className="draft-resume-banner" role="region" aria-label={home.resumeDraftBannerTitle}>
          <div>
            <h2 className="draft-resume-title">{home.resumeDraftBannerTitle}</h2>
            <p className="draft-resume-text">{home.resumeDraftBannerText}</p>
          </div>
          <div className="draft-resume-actions">
            <button type="button" className="btn btn-primary" onClick={onResumeDraft}>
              {home.resumeDraftButton}
            </button>
            <button type="button" className="btn btn-secondary" onClick={onDiscardDraft}>
              {home.discardDraftButton}
            </button>
          </div>
        </div>
      )}

      {/* Three Fixed Prominent Action Cards */}
      <div className="citizen-actions-grid">
        {home.actions.map((action) => (
          <article
            key={action.id}
            className={`citizen-action-card citizen-action-card--${action.id}`}
          >
            <div className="citizen-action-media">
              <img src={action.imageSrc} alt={action.imageAlt} loading="eager" />
            </div>

            <div className="citizen-action-body">
              <h2 className="citizen-action-title-kn">
                {language === 'kn' ? action.titleKn : action.titleEn}
              </h2>
              <span className="citizen-action-title-en">
                {language === 'kn' ? action.titleEn : action.titleKn}
              </span>
              <p className="citizen-action-desc">{action.description}</p>
            </div>

            <div className="citizen-action-footer">
              <button
                type="button"
                className="btn btn-primary citizen-action-btn"
                onClick={() => onNavigate(action.id)}
              >
                {action.buttonLabel}
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Locally Saved Offline Queue / Demo Submissions */}
      {queueItems.length > 0 && (
        <section className="device-queue-section" aria-label={home.deviceQueueTitle}>
          <div className="device-queue-header">
            <div>
              <h2 className="device-queue-title">{home.deviceQueueTitle}</h2>
              <p className="device-queue-subtitle">{home.deviceQueueSubtitle}</p>
            </div>

            {hasOfflinePending && isOnline && (
              <button type="button" className="btn btn-secondary" onClick={onSyncNow}>
                {home.syncNowButton}
              </button>
            )}
          </div>

          <ul className="device-queue-list">
            {queueItems.map((item) => {
              const cat = COMPLAINT_CATEGORIES.find((c) => c.id === item.draft.categoryId);
              const catName = cat
                ? language === 'kn'
                  ? cat.labelKn
                  : cat.labelEn
                : '';
              const locText = formatLocationHierarchy(item.draft.location, language);

              return (
                <li key={item.clientSubmissionId} className="device-queue-item">
                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', marginBottom: '0.35rem' }}>
                      <strong>{catName}</strong>
                      {item.queueState === 'queued_offline' && (
                        <span className="status-badge status-badge--under_review">
                          <ClockIcon width={16} height={16} />
                          <span>{home.queueOfflineBadge}</span>
                        </span>
                      )}
                      {item.queueState === 'syncing' && (
                        <span className="status-badge status-badge--action_started">
                          <ClockIcon width={16} height={16} />
                          <span>{home.queueSyncingBadge}</span>
                        </span>
                      )}
                      {item.queueState === 'local_demo_saved' && (
                        <span className="status-badge status-badge--submitted">
                          <CheckCircleIcon width={16} height={16} />
                          <span>
                            {home.queueDemoBadge}
                            {item.demoReferenceId ? ` (${item.demoReferenceId})` : ''}
                          </span>
                        </span>
                      )}
                    </div>

                    <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)' }}>
                      {locText}
                    </div>
                    {item.queueState === 'queued_offline' && (
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-accent-ink)', marginTop: '0.25rem' }}>
                        {home.noOfficialIdYet}
                      </div>
                    )}
                  </div>

                  {item.demoReferenceId && (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => onTrackReference(item.demoReferenceId!)}
                    >
                      <SearchIcon width={18} height={18} />
                      <span>{home.viewInTrackButton}</span>
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
