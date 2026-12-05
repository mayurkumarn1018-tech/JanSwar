import { COMPLAINT_CATEGORIES } from '../../../i18n/citizenTranslations';
import type { CitizenPortalTranslation } from '../../../i18n/citizenTypes';
import type { Language } from '../../../i18n/types';
import type { ComplaintCategoryId } from '../../../types/complaint';
import { CheckCircleIcon, StopIcon, VolumeIcon } from '../../Icons';

interface StepCategoryProps {
  language: Language;
  t: CitizenPortalTranslation['report'];
  selectedCategory: ComplaintCategoryId | null;
  onSelectCategory: (categoryId: ComplaintCategoryId) => void;
  isSpeaking: boolean;
  onSpeakText: (text: string) => void;
}

export function StepCategory({
  language,
  t,
  selectedCategory,
  onSelectCategory,
  isSpeaking,
  onSpeakText,
}: StepCategoryProps) {
  return (
    <div>
      <div className="step-header">
        <div>
          <h2 className="step-heading">{t.stepA.heading}</h2>
          <p className="step-instruction">{t.stepA.instruction}</p>
        </div>

        <button
          type="button"
          className="btn btn-audio"
          aria-pressed={isSpeaking}
          onClick={() => onSpeakText(t.stepA.audioScript)}
        >
          {isSpeaking ? <StopIcon width={18} height={18} /> : <VolumeIcon width={20} height={20} />}
          <span>{isSpeaking ? t.stopStepAudioLabel : t.listenStepLabel}</span>
        </button>
      </div>

      <div className="category-grid" role="radiogroup" aria-label={t.stepA.heading}>
        {COMPLAINT_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category.id;
          const primaryLabel = language === 'kn' ? category.labelKn : category.labelEn;
          const secondaryLabel = language === 'kn' ? category.labelEn : category.labelKn;
          const shortDesc = language === 'kn' ? category.shortDescKn : category.shortDescEn;
          const alt = language === 'kn' ? category.imageAltKn : category.imageAltEn;
          const audioHint = language === 'kn' ? category.audioHintKn : category.audioHintEn;

          return (
            <div
              key={category.id}
              className={`category-card ${isSelected ? 'is-selected' : ''}`}
            >
              <button
                type="button"
                role="radio"
                aria-checked={isSelected}
                className="category-select-btn"
                onClick={() => onSelectCategory(category.id)}
              >
                <div className="category-photo-wrap">
                  <img src={category.imageSrc} alt={alt} loading="eager" />
                  {isSelected && (
                    <span className="category-selected-badge">
                      <CheckCircleIcon width={16} height={16} />
                      <span>{language === 'kn' ? 'ಆಯ್ಕೆಯಾಗಿದೆ' : 'Selected'}</span>
                    </span>
                  )}
                </div>
                <div className="category-text-block">
                  <span className="category-label-primary">{primaryLabel}</span>
                  <span className="category-label-secondary">{secondaryLabel}</span>
                  <span className="category-short-desc">{shortDesc}</span>
                </div>
              </button>

              <div className="category-audio-row">
                <button
                  type="button"
                  className="btn btn-audio category-listen-btn"
                  onClick={() => onSpeakText(audioHint)}
                >
                  <VolumeIcon width={17} height={17} />
                  <span>
                    {t.stepA.listenCategoryLabel} — {primaryLabel}
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
