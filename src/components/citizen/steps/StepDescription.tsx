import { useEffect, useMemo } from 'react';
import { useSpeechToText } from '../../../hooks/useSpeechToText';
import { useVoiceRecorder } from '../../../hooks/useVoiceRecorder';
import type { CitizenPortalTranslation } from '../../../i18n/citizenTypes';
import type { Language } from '../../../i18n/types';
import type { VoiceAttachment } from '../../../types/complaint';
import { AlertIcon, StopIcon, TrashIcon, VoiceIcon, VolumeIcon } from '../../Icons';

interface StepDescriptionProps {
  language: Language;
  t: CitizenPortalTranslation['report'];
  textDescription: string;
  voiceNote: VoiceAttachment | null;
  onChangeText: (text: string) => void;
  onChangeVoice: (voice: VoiceAttachment | null) => void;
  isSpeaking: boolean;
  onSpeakText: (text: string) => void;
}

export function StepDescription({
  language,
  t,
  textDescription,
  voiceNote,
  onChangeText,
  onChangeVoice,
  isSpeaking,
  onSpeakText,
}: StepDescriptionProps) {
  const recorder = useVoiceRecorder((recorded) => {
    onChangeVoice(recorded);
  });

  const dictation = useSpeechToText(language, (transcript) => {
    const nextText = textDescription
      ? `${textDescription.trim()} ${transcript}`
      : transcript;
    onChangeText(nextText);
  });

  const voiceAudioUrl = useMemo(() => {
    if (!voiceNote) return null;
    return URL.createObjectURL(voiceNote.blob);
  }, [voiceNote]);

  useEffect(() => {
    return () => {
      if (voiceAudioUrl) {
        URL.revokeObjectURL(voiceAudioUrl);
      }
    };
  }, [voiceAudioUrl]);

  return (
    <div>
      <div className="step-header">
        <div>
          <span className="draft-pill" style={{ marginBottom: '0.5rem' }}>
            {t.stepD.optionalBadge}
          </span>
          <h2 className="step-heading">{t.stepD.heading}</h2>
          <p className="step-instruction">{t.stepD.instruction}</p>
        </div>

        <button
          type="button"
          className="btn btn-audio"
          aria-pressed={isSpeaking}
          onClick={() => onSpeakText(t.stepD.audioScript)}
        >
          {isSpeaking ? <StopIcon width={18} height={18} /> : <VolumeIcon width={20} height={20} />}
          <span>{isSpeaking ? t.stopStepAudioLabel : t.listenStepLabel}</span>
        </button>
      </div>

      <div className="describe-panels">
        {/* Voice Description Panel */}
        <div className="describe-panel">
          <h3 style={{ margin: 0, fontSize: 'var(--text-lg)' }}>{t.stepD.voiceHeading}</h3>
          <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-ink-secondary)' }}>
            {t.stepD.voiceHelp}
          </p>

          {!recorder.isSupported ? (
            <div className="step-info-banner" role="note" style={{ marginBottom: 0 }}>
              <AlertIcon width={18} height={18} />
              <span>{t.stepD.voiceUnsupported}</span>
            </div>
          ) : (
            <>
              <div>
                {!recorder.isRecording ? (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => void recorder.startRecording()}
                  >
                    <VoiceIcon width={20} height={20} />
                    <span>{t.stepD.recordStartBtn}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-audio"
                    aria-pressed="true"
                    onClick={recorder.stopRecording}
                  >
                    <StopIcon width={18} height={18} />
                    <span>{t.stepD.recordStopBtn}</span>
                  </button>
                )}
              </div>

              {recorder.isRecording && (
                <div className="voice-recording-pill" role="status" aria-live="polite">
                  <span>●</span>
                  <span>
                    {t.stepD.recordingLabel}: {recorder.elapsedSeconds}s
                  </span>
                </div>
              )}

              {recorder.errorCode === 'permission_denied' && (
                <div className="step-error-banner" role="alert">
                  <AlertIcon width={18} height={18} />
                  <span>{t.stepD.voiceDenied}</span>
                </div>
              )}

              {voiceNote && voiceAudioUrl && (
                <div>
                  <audio controls src={voiceAudioUrl} className="voice-audio-player" />
                  <div style={{ marginTop: 'var(--space-2)' }}>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => onChangeVoice(null)}
                    >
                      <TrashIcon width={18} height={18} />
                      <span>{t.stepD.deleteVoiceBtn}</span>
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Text Description Panel */}
        <div className="describe-panel">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 'var(--space-2)',
              flexWrap: 'wrap',
            }}
          >
            <label htmlFor="complaint-text-desc" style={{ fontSize: 'var(--text-lg)', fontWeight: 700 }}>
              {t.stepD.textHeading}
            </label>

            {dictation.isSupported && (
              <button
                type="button"
                className="btn btn-audio"
                aria-pressed={dictation.isListening}
                onClick={dictation.startListening}
              >
                <VoiceIcon width={18} height={18} />
                <span>
                  {dictation.isListening ? t.stepD.dictateStopBtn : t.stepD.dictateTextBtn}
                </span>
              </button>
            )}
          </div>

          <textarea
            id="complaint-text-desc"
            className="form-textarea"
            value={textDescription}
            placeholder={t.stepD.textPlaceholder}
            onChange={(e) => onChangeText(e.target.value)}
          />
        </div>
      </div>

      <p
        style={{
          marginTop: 'var(--space-4)',
          marginBottom: 0,
          fontSize: 'var(--text-sm)',
          fontWeight: 600,
          color: 'var(--color-primary)',
        }}
      >
        {t.stepD.skipHint}
      </p>
    </div>
  );
}
