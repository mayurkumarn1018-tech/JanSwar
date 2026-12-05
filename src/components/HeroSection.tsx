import { useAudioGuide } from '../hooks/useAudioGuide';
import type { Language, TranslationSchema } from '../i18n/types';
import { ArrowDownIcon, MapPinIcon, StopIcon, VolumeIcon } from './Icons';
import './HeroSection.css';

interface HeroSectionProps {
  language: Language;
  t: TranslationSchema;
}

export function HeroSection({ language, t }: HeroSectionProps) {
  const { isSpeaking, statusMessage, speak } = useAudioGuide(language);

  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-eyebrow">
              <MapPinIcon width={18} height={18} />
              <span>{t.hero.eyebrow}</span>
            </div>

            <h1 className="hero-headline">{t.hero.headline}</h1>
            <p className="hero-subheadline">{t.hero.subheadline}</p>

            <div className="hero-cta-group">
              <a href="#portals" className="btn btn-primary hero-primary-btn">
                <span>{t.hero.primaryCta}</span>
                <ArrowDownIcon width={20} height={20} />
              </a>

              <a href="#how-it-works" className="btn btn-secondary">
                <span>{t.hero.secondaryCta}</span>
              </a>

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
          </div>

          <figure className="hero-media-card">
            <div className="hero-image-frame">
              <img
                src="/images/hero-karnataka-village.jpg"
                alt={t.hero.imageAlt}
                className="hero-image"
                loading="eager"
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
