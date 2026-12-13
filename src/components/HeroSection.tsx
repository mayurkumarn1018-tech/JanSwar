import { useAudioGuide } from '../hooks/useAudioGuide';
import type { Language, TranslationSchema } from '../i18n/types';
import {
  CameraIcon,
  LanguageIcon,
  MapPinIcon,
  OfflineIcon,
  SearchIcon,
  ShieldIcon,
  StopIcon,
  VoiceIcon,
  VolumeIcon,
} from './Icons';
import './HeroSection.css';

interface HeroSectionProps {
  language: Language;
  t: TranslationSchema;
  onReportProblem: () => void;
  onTrackComplaint: () => void;
}

export function HeroSection({
  language,
  t,
  onReportProblem,
  onTrackComplaint,
}: HeroSectionProps) {
  const { isSpeaking, statusMessage, speak } = useAudioGuide(language);

  const pillars = [
    {
      icon: <LanguageIcon width={18} height={18} />,
      label: language === 'kn' ? 'ಕನ್ನಡ ಪ್ರಥಮ ವೇದಿಕೆ' : 'Kannada-First Design',
    },
    {
      icon: <OfflineIcon width={18} height={18} />,
      label: language === 'kn' ? 'ಆಫ್‌ಲೈನ್‌ನಲ್ಲೂ ಉಳಿಕೆ' : 'Offline-First Drafts',
    },
    {
      icon: <VoiceIcon width={18} height={18} />,
      label: language === 'kn' ? 'ಧ್ವನಿ ಮತ್ತು ಫೋಟೋ ಸಾಕ್ಷ್ಯ' : 'Voice & Photo Evidence',
    },
    {
      icon: <ShieldIcon width={18} height={18} />,
      label: language === 'kn' ? 'ಒಪ್ಪಿಗೆ ಆಧಾರಿತ ಗೌಪ್ಯತೆ' : 'Consent-Based Privacy',
    },
  ];

  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content hero-animate-in">
            <div className="hero-eyebrow">
              <MapPinIcon width={18} height={18} />
              <span>{t.hero.eyebrow}</span>
            </div>

            <h1 className="hero-headline">{t.hero.headline}</h1>
            <p className="hero-subheadline">{t.hero.subheadline}</p>

            <div className="hero-cta-group">
              <button
                type="button"
                className="btn btn-primary hero-primary-btn"
                onClick={onReportProblem}
              >
                <CameraIcon width={20} height={20} />
                <span>{t.hero.reportCta}</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary hero-secondary-btn"
                onClick={onTrackComplaint}
              >
                <SearchIcon width={19} height={19} />
                <span>{t.hero.trackCta}</span>
              </button>

              <button
                type="button"
                className="btn btn-audio"
                aria-pressed={isSpeaking}
                onClick={() => speak(t.hero.audioScript, t.hero.audioUnsupportedNote)}
              >
                {isSpeaking ? (
                  <StopIcon width={18} height={18} />
                ) : (
                  <VolumeIcon width={20} height={20} />
                )}
                <span>
                  {isSpeaking ? t.hero.audioStopLabel : t.hero.audioListenLabel}
                </span>
              </button>
            </div>

            {statusMessage && (
              <p className="hero-audio-note" role="status" aria-live="polite">
                {statusMessage}
              </p>
            )}

            <div className="hero-pillars-grid" aria-label="Core platform capabilities">
              {pillars.map((pillar) => (
                <div key={pillar.label} className="hero-pillar-chip">
                  <span className="hero-pillar-icon">{pillar.icon}</span>
                  <span>{pillar.label}</span>
                </div>
              ))}
            </div>
          </div>

          <figure className="hero-media-card hero-animate-media">
            <div className="hero-image-frame">
              <img
                src="/images/hero-karnataka-village.jpg"
                alt={t.hero.imageAlt}
                className="hero-image"
                loading="eager"
                decoding="async"
              />
            </div>
            <figcaption className="hero-image-caption">
              <span className="caption-dot" aria-hidden="true" />
              <span>{t.hero.imageCaption}</span>
            </figcaption>
          </figure>
        </div>

        <div className="hero-scope-strip" aria-label={t.hero.scopePillLabel}>
          <span className="scope-strip-label">{t.hero.scopePillLabel}:</span>
          <div className="scope-chain">
            {t.scopeSection.levels.map((item, idx) => (
              <span key={item.level} className="scope-chip-wrap">
                <span className="scope-chip">{item.level}</span>
                {idx < t.scopeSection.levels.length - 1 && (
                  <span className="scope-arrow" aria-hidden="true">
                    →
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
