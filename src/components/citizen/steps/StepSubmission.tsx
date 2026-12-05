import type { CitizenPortalTranslation } from '../../../i18n/citizenTypes';
import type { SubmissionResult } from '../../../services/complaintService';
import { AlertIcon, CheckCircleIcon, ClockIcon, SearchIcon } from '../../Icons';

interface StepSubmissionProps {
  t: CitizenPortalTranslation['report'];
  isSubmitting: boolean;
  result: SubmissionResult | null;
  onTrackDemo: (referenceId: string) => void;
  onStartNew: () => void;
  onBackHome: () => void;
}

export function StepSubmission({
  t,
  isSubmitting,
  result,
  onTrackDemo,
  onStartNew,
  onBackHome,
}: StepSubmissionProps) {
  if (isSubmitting || !result) {
    return (
      <div className="submission-outcome-card" role="status" aria-live="polite">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <ClockIcon width={28} height={28} />
          <h2 style={{ margin: 0 }}>{t.stepF.preparingTitle}</h2>
        </div>
        <p style={{ margin: 0 }}>{t.stepF.preparingText}</p>
      </div>
    );
  }

  if (result.outcome === 'queued_offline') {
    return (
      <div className="submission-outcome-card submission-outcome-card--offline" role="status">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', color: 'var(--color-accent-ink)' }}>
          <ClockIcon width={30} height={30} />
          <h2 style={{ margin: 0 }}>{t.stepF.offlineTitle}</h2>
        </div>

        <p style={{ margin: 0, fontSize: 'var(--text-lg)' }}>{t.stepF.offlineBody}</p>

        <div className="step-info-banner" style={{ marginBottom: 0, backgroundColor: '#ffffff' }}>
          <AlertIcon width={20} height={20} />
          <span>{t.stepF.offlineNoIdNotice}</span>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
          <button type="button" className="btn btn-primary" onClick={onBackHome}>
            {t.stepF.backHomeBtn}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onStartNew}>
            {t.stepF.newComplaintBtn}
          </button>
        </div>
      </div>
    );
  }

  if (result.outcome === 'storage_error') {
    return (
      <div className="submission-outcome-card" role="alert">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', color: '#8b1e1e' }}>
          <AlertIcon width={28} height={28} />
          <h2 style={{ margin: 0 }}>{t.stepF.errorTitle}</h2>
        </div>
        <p style={{ margin: 0 }}>{t.stepF.errorBody}</p>
        <div>
          <button type="button" className="btn btn-primary" onClick={onBackHome}>
            {t.stepF.backHomeBtn}
          </button>
        </div>
      </div>
    );
  }

  const isDuplicate = result.outcome === 'duplicate_prevented';

  return (
    <div className="submission-outcome-card submission-outcome-card--demo" role="status">
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', color: 'var(--color-primary)' }}>
        <CheckCircleIcon width={30} height={30} />
        <h2 style={{ margin: 0 }}>
          {isDuplicate ? t.stepF.duplicateTitle : t.stepF.demoOnlineTitle}
        </h2>
      </div>

      <p style={{ margin: 0 }}>
        {isDuplicate ? t.stepF.duplicateBody : t.stepF.demoOnlineBody}
      </p>

      {result.demoReferenceId && (
        <div className="demo-ref-box">
          <span style={{ fontSize: 'var(--text-sm)', fontWeight: 700 }}>
            {t.stepF.demoReferenceLabel}
          </span>
          <strong className="demo-ref-code">{result.demoReferenceId}</strong>
          <span className="draft-pill">{t.stepF.demoNotOfficialBadge}</span>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        {result.demoReferenceId && (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onTrackDemo(result.demoReferenceId!)}
          >
            <SearchIcon width={19} height={19} />
            <span>{t.stepF.trackDemoBtn}</span>
          </button>
        )}
        <button type="button" className="btn btn-secondary" onClick={onStartNew}>
          {t.stepF.newComplaintBtn}
        </button>
        <button type="button" className="btn btn-secondary" onClick={onBackHome}>
          {t.stepF.backHomeBtn}
        </button>
      </div>
    </div>
  );
}
