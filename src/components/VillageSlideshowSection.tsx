import { useCallback, useEffect, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { TranslationSchema } from '../i18n/types';
import { ArrowLeftIcon, ArrowRightIcon, PauseIcon, PlayIcon } from './Icons';
import './VillageSlideshowSection.css';

interface VillageSlideshowSectionProps {
  t: TranslationSchema;
}

const SLIDE_INTERVAL_MS = 5500;

export function VillageSlideshowSection({ t }: VillageSlideshowSectionProps) {
  const { slideshowSection } = t;
  const slides = slideshowSection.slides;
  const totalSlides = slides.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  });

  const reveal = useScrollReveal<HTMLElement>();

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (!isPlaying || totalSlides <= 1) return;
    const timerId = window.setInterval(goToNext, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timerId);
  }, [isPlaying, totalSlides, goToNext]);

  const activeSlide = slides[activeIndex];

  return (
    <section
      ref={reveal.ref}
      id="rural-stories"
      className={`section slideshow-section reveal-section ${
        reveal.isVisible ? 'is-revealed' : ''
      }`}
      aria-roledescription="carousel"
      aria-label={slideshowSection.title}
    >
      <div className="container">
        <div className="slideshow-header-row">
          <header className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-eyebrow">{slideshowSection.eyebrow}</span>
            <h2 className="section-title">{slideshowSection.title}</h2>
            <p className="section-lead">{slideshowSection.lead}</p>
          </header>

          <div className="slideshow-top-controls">
            <span className="slide-counter-pill" aria-live="polite">
              {slideshowSection.slideCounterLabel} {activeIndex + 1} / {totalSlides}
            </span>

            <button
              type="button"
              className="btn btn-audio slideshow-pause-btn"
              aria-pressed={!isPlaying}
              onClick={() => setIsPlaying((prev) => !prev)}
            >
              {isPlaying ? (
                <PauseIcon width={17} height={17} />
              ) : (
                <PlayIcon width={17} height={17} />
              )}
              <span>
                {isPlaying ? slideshowSection.pauseLabel : slideshowSection.playLabel}
              </span>
            </button>
          </div>
        </div>

        <div className="slideshow-stage-card">
          <div className="slideshow-viewport">
            {slides.map((slide, index) => {
              const isActive = index === activeIndex;
              const isAdjacent =
                index === (activeIndex + 1) % totalSlides ||
                index === (activeIndex - 1 + totalSlides) % totalSlides;

              return (
                <figure
                  key={slide.id}
                  className={`slide-frame ${isActive ? 'is-active' : ''}`}
                  aria-hidden={!isActive}
                >
                  <img
                    src={slide.imageSrc}
                    alt={slide.imageAlt}
                    className="slide-image"
                    loading={isActive || isAdjacent ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                  <div className="slide-scrim" aria-hidden="true" />
                  <figcaption className="slide-caption-overlay">
                    <span className="slide-tag-badge">{slide.tag}</span>
                    <h3 className="slide-caption-title">{slide.caption}</h3>
                    <p className="slide-caption-sub">{slide.subcaption}</p>
                  </figcaption>
                </figure>
              );
            })}
          </div>

          <div className="slideshow-controls-bar">
            <button
              type="button"
              className="btn btn-secondary slideshow-nav-btn"
              onClick={goToPrev}
            >
              <ArrowLeftIcon width={18} height={18} />
              <span>{slideshowSection.previousLabel}</span>
            </button>

            <div
              className="slide-indicators"
              role="tablist"
              aria-label={slideshowSection.slideCounterLabel}
            >
              {slides.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`${slideshowSection.slideCounterLabel} ${index + 1}: ${slide.tag}`}
                    className={`slide-dot-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveIndex(index)}
                  >
                    <span className="slide-dot-num">{index + 1}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="btn btn-primary slideshow-nav-btn"
              onClick={goToNext}
            >
              <span>{slideshowSection.nextLabel}</span>
              <ArrowRightIcon width={18} height={18} />
            </button>
          </div>

          <div className="sr-only" aria-live="polite">
            {activeSlide.tag}: {activeSlide.caption}
          </div>
        </div>
      </div>
    </section>
  );
}
