import { useState } from 'react';
import { useAudioGuide } from '../../hooks/useAudioGuide';
import type { CitizenPortalTranslation } from '../../i18n/citizenTypes';
import type { Language } from '../../i18n/types';
import { ArrowLeftIcon, ArrowRightIcon, StopIcon, VolumeIcon } from '../Icons';

interface GetHelpViewProps {
  language: Language;
  t: CitizenPortalTranslation;
  onStartReport: () => void;
  onBackHome: () => void;
}

export function GetHelpView({
  language,
  t,
  onStartReport,
  onBackHome,
}: GetHelpViewProps) {
  const audio = useAudioGuide(language);
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const { help } = t;

  const handleSpeakTopic = (topicId: string, text: string) => {
    if (audio.isSpeaking && activeTopicId === topicId) {
      audio.stop();
      setActiveTopicId(null);
      return;
    }
    setActiveTopicId(topicId);
    audio.speak(text, t.home.audioUnsupportedNote);
  };

  return (
    <div className="wizard-shell">
      <div style={{ marginBottom: 'var(--space-4)' }}>
        <button type="button" className="btn btn-secondary" onClick={onBackHome}>
          <ArrowLeftIcon width={18} height={18} />
          <span>{t.nav.citizenHome}</span>
        </button>
      </div>

      <div className="citizen-header-bar">
        <div>
          <span className="section-eyebrow">{help.eyebrow}</span>
          <h1 className="citizen-header-title">{help.title}</h1>
          <p className="citizen-header-subtitle">{help.subtitle}</p>
        </div>

        <button
          type="button"
          className="btn btn-audio"
          aria-pressed={audio.isSpeaking && activeTopicId === 'intro'}
          onClick={() => handleSpeakTopic('intro', help.audioScript)}
        >
          {audio.isSpeaking && activeTopicId === 'intro' ? (
            <StopIcon width={18} height={18} />
          ) : (
            <VolumeIcon width={20} height={20} />
          )}
          <span>
            {audio.isSpeaking && activeTopicId === 'intro'
              ? t.home.audioStopLabel
              : t.home.audioLabel}
          </span>
        </button>
      </div>

      {audio.statusMessage && (
        <p className="hero-audio-note" role="status" aria-live="polite" style={{ marginBottom: 'var(--space-4)' }}>
          {audio.statusMessage}
        </p>
      )}

      <div className="help-grid">
        {help.topics.map((topic) => {
          const isThisPlaying = audio.isSpeaking && activeTopicId === topic.id;
          return (
            <article key={topic.id} className="help-card">
              <div className="help-card-header">
                <h2 className="help-card-title">{topic.title}</h2>
                <button
                  type="button"
                  className="btn btn-audio"
                  aria-pressed={isThisPlaying}
                  onClick={() => handleSpeakTopic(topic.id, topic.audioText)}
                >
                  {isThisPlaying ? (
                    <StopIcon width={17} height={17} />
                  ) : (
                    <VolumeIcon width={18} height={18} />
                  )}
                  <span>
                    {isThisPlaying ? help.stopTopicLabel : help.listenTopicLabel}
                  </span>
                </button>
              </div>

              <p style={{ margin: 0, fontWeight: 600, color: 'var(--color-ink)' }}>
                {topic.summary}
              </p>

              <ol className="help-steps-list">
                {topic.steps.map((stepText) => (
                  <li key={stepText}>{stepText}</li>
                ))}
              </ol>
            </article>
          );
        })}
      </div>

      <div style={{ marginTop: 'var(--space-8)', display: 'flex', justifyContent: 'center' }}>
        <button type="button" className="btn btn-primary citizen-action-btn" style={{ maxWidth: '24rem' }} onClick={onStartReport}>
          <span>{help.startReportCta}</span>
          <ArrowRightIcon width={20} height={20} />
        </button>
      </div>
    </div>
  );
}
