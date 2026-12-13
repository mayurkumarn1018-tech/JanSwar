import { useEffect, useState } from 'react';
import { isLgdLocationComplete } from '../../services/karnatakaLocationService';
import { useAudioGuide } from '../../hooks/useAudioGuide';
import type { CitizenPortalTranslation } from '../../i18n/citizenTypes';
import type { Language } from '../../i18n/types';
import { submitComplaint, type SubmissionResult } from '../../services/complaintService';
import { createEmptyDraft, saveActiveDraft } from '../../services/offlineStorage';
import type { ComplaintDraft } from '../../types/complaint';
import { AlertIcon, ArrowLeftIcon, ArrowRightIcon, CheckCircleIcon } from '../Icons';
import { StepCategory } from './steps/StepCategory';
import { StepDescription } from './steps/StepDescription';
import { StepLocation } from './steps/StepLocation';
import { StepPhotoEvidence } from './steps/StepPhotoEvidence';
import { StepReview } from './steps/StepReview';
import { StepSubmission } from './steps/StepSubmission';

interface ReportWizardProps {
  language: Language;
  t: CitizenPortalTranslation;
  initialDraft: ComplaintDraft;
  isOnline: boolean;
  onDraftSaved: (draft: ComplaintDraft) => void;
  onSubmitted: () => void;
  onTrackDemo: (referenceId: string) => void;
  onBackHome: () => void;
}

const TOTAL_STEPS = 5;

export function ReportWizard({
  language,
  t,
  initialDraft,
  isOnline,
  onDraftSaved,
  onSubmitted,
  onTrackDemo,
  onBackHome,
}: ReportWizardProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [draft, setDraft] = useState<ComplaintDraft>(initialDraft);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [draftSavedNotice, setDraftSavedNotice] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<SubmissionResult | null>(null);

  const audio = useAudioGuide(language);

  useEffect(() => {
    setDraft(initialDraft);
  }, [initialDraft]);

  const updateDraft = (updater: (prev: ComplaintDraft) => ComplaintDraft) => {
    setValidationError(null);
    setDraft((prev) => {
      const next = updater(prev);
      void saveActiveDraft(next).then((ok) => {
        if (ok) {
          setDraftSavedNotice(true);
          onDraftSaved(next);
        }
      });
      return next;
    });
  };

  const handleSpeak = (text: string) => {
    audio.speak(text, t.home.audioUnsupportedNote);
  };

  const handleNext = () => {
    audio.stop();
    setValidationError(null);

    if (stepIndex === 0 && !draft.categoryId) {
      setValidationError(t.report.stepA.errorRequired);
      return;
    }

    if (stepIndex === 1 && draft.photos.length === 0) {
      setValidationError(t.report.stepB.errorRequired);
      return;
    }

    if (stepIndex === 3 && !isLgdLocationComplete(draft.location)) {
      setValidationError(t.report.stepC.errorRequired);
      return;
    }

    setStepIndex((prev) => Math.min(prev + 1, TOTAL_STEPS - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    audio.stop();
    setValidationError(null);
    if (stepIndex === 0) {
      onBackHome();
      return;
    }
    setStepIndex((prev) => Math.max(prev - 1, 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    audio.stop();
    setValidationError(null);
    setIsSubmitting(true);

    const outcome = await submitComplaint(draft, isOnline);
    setSubmissionResult(outcome);
    setIsSubmitting(false);
    onSubmitted();
  };

  const handleStartNew = () => {
    const fresh = createEmptyDraft();
    setDraft(fresh);
    setSubmissionResult(null);
    setValidationError(null);
    setStepIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showSubmissionOutcome = stepIndex === 4 && (isSubmitting || submissionResult !== null);
  const progressPercent = Math.round(((stepIndex + 1) / TOTAL_STEPS) * 100);

  return (
    <div className="wizard-shell">
      <div className="wizard-top-bar">
        <div className="wizard-title-wrap">
          <span className="wizard-step-counter">
            {t.report.stepOf} {stepIndex + 1} / {TOTAL_STEPS}
          </span>
          <h1 className="wizard-title">{t.report.title}</h1>
        </div>
        {draftSavedNotice && !showSubmissionOutcome && (
          <span className="draft-pill" role="status">
            <CheckCircleIcon width={15} height={15} />
            <span>{t.report.draftSavedIndicator}</span>
          </span>
        )}
      </div>

      {/* Smooth Progress Track */}
      <div className="wizard-progress-track" aria-hidden="true">
        <div
          className="wizard-progress-fill"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* 5-Step Guided Progress Bar */}
      <ol className="stepper-list stepper-list--five" aria-label={t.report.title}>
        {t.report.steps.map((step, idx) => {
          const isActive = idx === stepIndex;
          const isCompleted = idx < stepIndex || (idx === 4 && showSubmissionOutcome);
          return (
            <li
              key={step.key}
              className={`stepper-item ${isActive ? 'is-active' : ''} ${
                isCompleted ? 'is-completed' : ''
              }`}
              aria-current={isActive ? 'step' : undefined}
            >
              <span className="stepper-num">
                {isCompleted ? <CheckCircleIcon width={15} height={15} /> : idx + 1}
              </span>
              <span>{step.shortLabel}</span>
            </li>
          );
        })}
      </ol>

      <div className="wizard-card">
        {/* Step 1: Select Problem Category */}
        {stepIndex === 0 && (
          <StepCategory
            language={language}
            t={t.report}
            selectedCategory={draft.categoryId}
            onSelectCategory={(categoryId) =>
              updateDraft((prev) => ({ ...prev, categoryId }))
            }
            isSpeaking={audio.isSpeaking}
            onSpeakText={handleSpeak}
          />
        )}

        {/* Step 2: Upload Photo */}
        {stepIndex === 1 && (
          <StepPhotoEvidence
            t={t.report}
            photos={draft.photos}
            onChangePhotos={(photos) => updateDraft((prev) => ({ ...prev, photos }))}
            isSpeaking={audio.isSpeaking}
            onSpeakText={handleSpeak}
          />
        )}

        {/* Step 3: Describe Problem (Optional Text & Voice) */}
        {stepIndex === 2 && (
          <StepDescription
            language={language}
            t={t.report}
            textDescription={draft.textDescription}
            voiceNote={draft.voiceNote}
            onChangeText={(textDescription) =>
              updateDraft((prev) => ({ ...prev, textDescription }))
            }
            onChangeVoice={(voiceNote) => updateDraft((prev) => ({ ...prev, voiceNote }))}
            isSpeaking={audio.isSpeaking}
            onSpeakText={handleSpeak}
          />
        )}

        {/* Step 4: Select Location (GPS + Karnataka Hierarchy) */}
        {stepIndex === 3 && (
          <StepLocation
            language={language}
            t={t.report}
            location={draft.location}
            onChangeLocation={(location) => updateDraft((prev) => ({ ...prev, location }))}
            isSpeaking={audio.isSpeaking}
            onSpeakText={handleSpeak}
          />
        )}

        {/* Step 5: Review & Submit */}
        {stepIndex === 4 && !showSubmissionOutcome && (
          <StepReview
            language={language}
            t={t.report}
            draft={draft}
            onEditStep={(targetIndex) => {
              audio.stop();
              setValidationError(null);
              setStepIndex(targetIndex);
            }}
            onChangeConsent={(mediaConsent) =>
              updateDraft((prev) => ({ ...prev, mediaConsent }))
            }
            isSpeaking={audio.isSpeaking}
            onSpeakText={handleSpeak}
          />
        )}

        {showSubmissionOutcome && (
          <StepSubmission
            t={t.report}
            isSubmitting={isSubmitting}
            result={submissionResult}
            onTrackDemo={onTrackDemo}
            onStartNew={handleStartNew}
            onBackHome={onBackHome}
          />
        )}

        {audio.statusMessage && (
          <p className="hero-audio-note" role="status" aria-live="polite">
            {audio.statusMessage}
          </p>
        )}

        {validationError && (
          <div className="step-error-banner" role="alert">
            <AlertIcon width={20} height={20} />
            <span>{validationError}</span>
          </div>
        )}

        {!showSubmissionOutcome && (
          <div className="wizard-footer-nav">
            <button
              type="button"
              className="btn btn-secondary wizard-nav-btn"
              onClick={handleBack}
            >
              <ArrowLeftIcon width={19} height={19} />
              <span>{t.report.backButton}</span>
            </button>

            {stepIndex < 4 ? (
              <button
                type="button"
                className="btn btn-primary wizard-nav-btn"
                onClick={handleNext}
              >
                <span>{t.report.continueButton}</span>
                <ArrowRightIcon width={19} height={19} />
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary wizard-nav-btn"
                onClick={() => void handleSubmit()}
              >
                <span>
                  {isOnline
                    ? t.report.submitOnlineButton
                    : t.report.submitOfflineButton}
                </span>
                <CheckCircleIcon width={19} height={19} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
