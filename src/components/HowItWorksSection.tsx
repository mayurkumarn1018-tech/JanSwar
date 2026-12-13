import { useScrollReveal } from '../hooks/useScrollReveal';
import type { HowItWorksStep, RuralPrinciple, TranslationSchema } from '../i18n/types';
import {
  AccountabilityIcon,
  LanguageIcon,
  MapPinIcon,
  OfflineIcon,
  ReportIcon,
  ResolveIcon,
  SearchIcon,
  ShieldIcon,
  VoiceIcon,
} from './Icons';
import './HowItWorksSection.css';

interface HowItWorksSectionProps {
  t: TranslationSchema;
}

function StepIcon({ name }: { name: HowItWorksStep['iconName'] }) {
  switch (name) {
    case 'report':
      return <ReportIcon width={26} height={26} />;
    case 'resolve':
      return <ResolveIcon width={26} height={26} />;
    case 'accountability':
      return <AccountabilityIcon width={26} height={26} />;
  }
}

function PrincipleIcon({ name }: { name: RuralPrinciple['iconName'] }) {
  switch (name) {
    case 'language':
      return <LanguageIcon width={22} height={22} />;
    case 'voice':
      return <VoiceIcon width={22} height={22} />;
    case 'offline':
      return <OfflineIcon width={22} height={22} />;
    case 'shield':
      return <ShieldIcon width={22} height={22} />;
    case 'location':
      return <MapPinIcon width={22} height={22} />;
    case 'track':
      return <SearchIcon width={22} height={22} />;
  }
}

export function HowItWorksSection({ t }: HowItWorksSectionProps) {
  const { howItWorksSection } = t;
  const reveal = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={reveal.ref}
      id="how-it-works"
      className={`section how-section reveal-section ${
        reveal.isVisible ? 'is-revealed' : ''
      }`}
    >
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{howItWorksSection.eyebrow}</span>
          <h2 className="section-title">{howItWorksSection.title}</h2>
          <p className="section-lead">{howItWorksSection.lead}</p>
        </header>

        <ol className="steps-grid">
          {howItWorksSection.steps.map((step) => (
            <li key={step.stepNumber} className="step-card">
              <div className="step-card-top">
                <span className="step-number">{step.stepNumber}</span>
                <span className="step-icon-box">
                  <StepIcon name={step.iconName} />
                </span>
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.description}</p>
            </li>
          ))}
        </ol>

        <div className="principles-block">
          <span className="section-eyebrow" style={{ marginBottom: '0.6rem' }}>
            {howItWorksSection.whyEyebrow}
          </span>
          <h3 className="principles-heading">{howItWorksSection.principlesTitle}</h3>
          <div className="principles-grid">
            {howItWorksSection.principles.map((principle) => (
              <div key={principle.title} className="principle-card">
                <span className="principle-icon">
                  <PrincipleIcon name={principle.iconName} />
                </span>
                <div>
                  <h4 className="principle-title">{principle.title}</h4>
                  <p className="principle-desc">{principle.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
