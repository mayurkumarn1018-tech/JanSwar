import { useEffect, useState } from 'react';
import { isLocationComplete } from '../../data/karnatakaDemoLocations';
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

    if (stepIndex === 2 && !isLocationComplete(draft.location)) {
      setValidationError(t.report.stepC.errorRequired);
      return;
    }

    setStepIndex((prev) => Math.min(prev + 1, 5));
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
    setStepIndex(5);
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

  return (
    <div className="wizard-shell">
      <div className="wizard-top-bar">
        <h1 className="wizard-title">{t.report.title}</h1>
        {draftSavedNotice && stepIndex < 5 && (
          <span className="draft-pill" role="status">
            <CheckCircleIcon width={15} height={15} />
            <span>{t.report.draftSavedIndicator}</span>
          </span>
        )}
      </div>

      {/* Stepper Progress Bar */}
      <ol className="stepper-list" aria-label={t.report.title}>
        {t.report.steps.map((step, idx) => {
          const isActive = idx === stepIndex;
          const isCompleted = idx < stepIndex;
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

        {stepIndex === 1 && (
          <StepPhotoEvidence
            t={t.report}
            photos={draft.photos}
            onChangePhotos={(photos) => updateDraft((prev) => ({ ...prev, photos }))}
            isSpeaking={audio.isSpeaking}
            onSpeakText={handleSpeak}
          />
        )}

        {stepIndex === 2 && (
          <StepLocation
            language={language}
            t={t.report}
            location={draft.location}
            onChangeLocation={(location) => updateDraft((prev) => ({ ...prev, location }))}
            isSpeaking={audio.isSpeaking}
            onSpeakText={handleSpeak}
          />
        )}

        {stepIndex === 3 && (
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

        {stepIndex === 4 && (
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

        {stepIndex === 5 && (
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

        {stepIndex < 5 && (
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
