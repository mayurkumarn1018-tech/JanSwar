import { formatLgdLocationHierarchy } from '../../services/karnatakaLocationService';
import { useAudioGuide } from '../../hooks/useAudioGuide';
import { COMPLAINT_CATEGORIES } from '../../i18n/citizenTranslations';
import type { CitizenPortalTranslation } from '../../i18n/citizenTypes';
import type { Language } from '../../i18n/types';
import type { ComplaintDraft, LocalQueueItem } from '../../types/complaint';
import {
  ArrowRightIcon,
  CameraIcon,
  CheckCircleIcon,
  ClockIcon,
  HelpCircleIcon,
  SearchIcon,
  StopIcon,
  VolumeIcon,
  WifiOffIcon,
  WifiOnIcon,
} from '../Icons';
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

function ActionIcon({ id }: { id: 'report' | 'track' | 'help' }) {
  switch (id) {
    case 'report':
      return <CameraIcon width={20} height={20} />;
    case 'track':
      return <SearchIcon width={20} height={20} />;
    case 'help':
      return <HelpCircleIcon width={20} height={20} />;
  }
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

  const pendingOfflineCount = queueItems.filter(
    (item) => item.queueState === 'queued_offline'
  ).length;
  const hasOfflinePending = pendingOfflineCount > 0;

  return (
    <div className="citizen-home-shell">
      <div className="citizen-welcome-hero">
        <div className="citizen-welcome-main">
          <span className="section-eyebrow">{home.eyebrow}</span>
          <h1 className="citizen-header-title">{home.title}</h1>
          <p className="citizen-header-subtitle">{home.subtitle}</p>

          <div className="citizen-status-strip">
            <span className={`connectivity-pill ${isOnline ? 'is-online' : 'is-offline'}`}>
              {isOnline ? <WifiOnIcon width={16} height={16} /> : <WifiOffIcon width={16} height={16} />}
              <span>
                {isOnline
                  ? language === 'kn'
                    ? 'ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕ ಸಿದ್ಧವಾಗಿದೆ'
                    : 'Connected — Ready to save locally'
                  : language === 'kn'
                  ? 'ಆಫ್‌ಲೈನ್ ಮೋಡ್: ದೂರು ಸಾಧನದಲ್ಲಿ ಉಳಿಯುತ್ತದೆ'
                  : 'Offline Mode — Reports save safely on device'}
              </span>
            </span>

            {hasOfflinePending && (
              <span className="draft-pill">
                <ClockIcon width={15} height={15} />
                <span>
                  {pendingOfflineCount}{' '}
                  {language === 'kn' ? 'ಕ್ಯೂನಲ್ಲಿವೆ' : 'pending sync'}
                </span>
              </span>
            )}
          </div>
        </div>

        <div className="citizen-welcome-audio">
          <button
            type="button"
            className="btn btn-audio citizen-audio-hero-btn"
            aria-pressed={audio.isSpeaking}
            onClick={() => audio.speak(home.audioScript, home.audioUnsupportedNote)}
          >
            {audio.isSpeaking ? <StopIcon width={18} height={18} /> : <VolumeIcon width={22} height={22} />}
            <span>{audio.isSpeaking ? home.audioStopLabel : home.audioLabel}</span>
          </button>
        </div>
      </div>

      {audio.statusMessage && (
        <p className="hero-audio-note" role="status" aria-live="polite" style={{ marginBottom: 'var(--space-5)' }}>
          {audio.statusMessage}
        </p>
      )}

      {syncNotice && (
        <div className="step-info-banner" role="status" style={{ backgroundColor: 'var(--color-primary-soft)', borderColor: 'var(--color-primary-border)', color: 'var(--color-primary-deep)' }}>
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
              <span>{home.resumeDraftButton}</span>
              <ArrowRightIcon width={18} height={18} />
            </button>
            <button type="button" className="btn btn-secondary" onClick={onDiscardDraft}>
              {home.discardDraftButton}
            </button>
          </div>
        </div>
      )}

      {/* Three Fixed Photographic Action Cards */}
      <div className="citizen-actions-grid">
        {home.actions.map((action, idx) => (
          <article
            key={action.id}
            className={`citizen-action-card citizen-action-card--${action.id}`}
          >
            <div className="citizen-action-media">
              <img src={action.imageSrc} alt={action.imageAlt} loading="eager" />
              <div className="citizen-action-scrim" aria-hidden="true" />
              <span className="citizen-action-badge">
                <ActionIcon id={action.id} />
                <span>{idx + 1}</span>
              </span>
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
                className={`btn citizen-action-btn citizen-action-btn--${action.id}`}
                onClick={() => onNavigate(action.id)}
              >
                <ActionIcon id={action.id} />
                <span>{action.buttonLabel}</span>
                <ArrowRightIcon width={18} height={18} />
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
                  ? `${cat.labelKn} (${cat.labelEn})`
                  : `${cat.labelEn} (${cat.labelKn})`
                : '';
              const locText = formatLgdLocationHierarchy(item.draft.location, language);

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
