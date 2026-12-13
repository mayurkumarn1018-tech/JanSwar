import { useEffect, useMemo } from 'react';
import { formatLgdLocationHierarchy } from '../../../services/karnatakaLocationService';
import { COMPLAINT_CATEGORIES } from '../../../i18n/citizenTranslations';
import type { CitizenPortalTranslation } from '../../../i18n/citizenTypes';
import type { Language } from '../../../i18n/types';
import type { ComplaintDraft } from '../../../types/complaint';
import { EditIcon, ShieldIcon, StopIcon, VolumeIcon } from '../../Icons';

interface StepReviewProps {
  language: Language;
  t: CitizenPortalTranslation['report'];
  draft: ComplaintDraft;
  onEditStep: (stepIndex: number) => void;
  onChangeConsent: (consent: boolean) => void;
  isSpeaking: boolean;
  onSpeakText: (text: string) => void;
}

export function StepReview({
  language,
  t,
  draft,
  onEditStep,
  onChangeConsent,
  isSpeaking,
  onSpeakText,
}: StepReviewProps) {
  const category = COMPLAINT_CATEGORIES.find((c) => c.id === draft.categoryId);
  const categoryLabel = category
    ? language === 'kn'
      ? `${category.labelKn} (${category.labelEn})`
      : `${category.labelEn} (${category.labelKn})`
    : t.stepE.notProvided;

  const photoUrls = useMemo(
    () =>
      draft.photos.map((photo) => ({
        id: photo.id,
        url: URL.createObjectURL(photo.blob),
        name: photo.fileName,
      })),
    [draft.photos]
  );

  const voiceUrl = useMemo(() => {
    if (!draft.voiceNote) return null;
    return URL.createObjectURL(draft.voiceNote.blob);
  }, [draft.voiceNote]);

  useEffect(() => {
    return () => {
      photoUrls.forEach((p) => URL.revokeObjectURL(p.url));
      if (voiceUrl) URL.revokeObjectURL(voiceUrl);
    };
  }, [photoUrls, voiceUrl]);

  const locationText = formatLgdLocationHierarchy(draft.location, language);

  return (
    <div>
      <div className="step-header">
        <div>
          <h2 className="step-heading">{t.stepE.heading}</h2>
          <p className="step-instruction">{t.stepE.instruction}</p>
        </div>

        <button
          type="button"
          className="btn btn-audio"
          aria-pressed={isSpeaking}
          onClick={() => onSpeakText(t.stepE.audioScript)}
        >
          {isSpeaking ? <StopIcon width={18} height={18} /> : <VolumeIcon width={20} height={20} />}
          <span>{isSpeaking ? t.stopStepAudioLabel : t.listenStepLabel}</span>
        </button>
      </div>

      <div className="review-list">
        {/* 1. Category (step 0) */}
        <div className="review-row">
          <div className="review-row-header">
            <span className="review-label">{t.stepE.categoryLabel}</span>
            <button type="button" className="btn btn-secondary" onClick={() => onEditStep(0)}>
              <EditIcon width={17} height={17} />
              <span>{t.stepE.editButton}</span>
            </button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            {category && (
              <img
                src={category.imageSrc}
                alt={language === 'kn' ? category.imageAltKn : category.imageAltEn}
                className="review-category-thumb"
              />
            )}
            <div className="review-value">{categoryLabel}</div>
          </div>
        </div>

        {/* 2. Photos (step 1) */}
        <div className="review-row">
          <div className="review-row-header">
            <span className="review-label">
              {t.stepE.photosLabel} ({draft.photos.length})
            </span>
            <button type="button" className="btn btn-secondary" onClick={() => onEditStep(1)}>
              <EditIcon width={17} height={17} />
              <span>{t.stepE.editButton}</span>
            </button>
          </div>
          <div className="review-photos-strip">
            {photoUrls.map((item) => (
              <img key={item.id} src={item.url} alt={item.name} className="review-thumb" />
            ))}
          </div>
        </div>

        {/* 3. Description & Voice Note (step 2) */}
        <div className="review-row">
          <div className="review-row-header">
            <span className="review-label">{t.stepE.descriptionLabel}</span>
            <button type="button" className="btn btn-secondary" onClick={() => onEditStep(2)}>
              <EditIcon width={17} height={17} />
              <span>{t.stepE.editButton}</span>
            </button>
          </div>
          <div className="review-value">
            {draft.textDescription.trim() ? draft.textDescription : t.stepE.notProvided}
          </div>

          <div>
            <span className="review-label">{t.stepE.voiceNoteLabel}: </span>
            {voiceUrl ? (
              <audio controls src={voiceUrl} className="voice-audio-player" />
            ) : (
              <span className="review-value">{t.stepE.notProvided}</span>
            )}
          </div>
        </div>

        {/* 4. Location (step 3) */}
        <div className="review-row">
          <div className="review-row-header">
            <span className="review-label">{t.stepE.locationLabel}</span>
            <button type="button" className="btn btn-secondary" onClick={() => onEditStep(3)}>
              <EditIcon width={17} height={17} />
              <span>{t.stepE.editButton}</span>
            </button>
          </div>
          <div className="review-value">{locationText}</div>
          <div>
            <span className="review-label">{t.stepE.landmarkLabel}: </span>
            <span className="review-value">
              {draft.location.landmark.trim() ? draft.location.landmark : t.stepE.notProvided}
            </span>
          </div>
        </div>
      </div>

      <div className="consent-box">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
            fontWeight: 700,
            color: 'var(--color-primary)',
            marginBottom: 'var(--space-2)',
          }}
        >
          <ShieldIcon width={19} height={19} />
          <span>{t.stepE.consentTitle}</span>
        </div>

        <label className="consent-checkbox-label">
          <input
            type="checkbox"
            checked={draft.mediaConsent}
            onChange={(e) => onChangeConsent(e.target.checked)}
          />
          <span>{t.stepE.consentLabel}</span>
        </label>

        <p
          style={{
            margin: 'var(--space-2) 0 0',
            fontSize: 'var(--text-sm)',
            color: 'var(--color-ink-secondary)',
          }}
        >
          {t.stepE.consentNote}
        </p>
      </div>
    </div>
  );
}
