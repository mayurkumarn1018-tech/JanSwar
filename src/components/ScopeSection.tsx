import { useScrollReveal } from '../hooks/useScrollReveal';
import type { TranslationSchema } from '../i18n/types';
import { MapPinIcon } from './Icons';
import './ScopeSection.css';

interface ScopeSectionProps {
  t: TranslationSchema;
}

export function ScopeSection({ t }: ScopeSectionProps) {
  const { scopeSection } = t;
  const reveal = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={reveal.ref}
      id="scope"
      className={`section scope-section reveal-section ${
        reveal.isVisible ? 'is-revealed' : ''
      }`}
    >
      <div className="container">
        <div className="impact-panel">
          <div className="impact-header">
            <span className="draft-pill">{scopeSection.impactBadge}</span>
            <h2 className="section-title" style={{ marginTop: '0.6rem', marginBottom: 0 }}>
              {scopeSection.impactTitle}
            </h2>
          </div>

          <div className="impact-stats-grid">
            {scopeSection.impactStats.map((stat) => (
              <div key={stat.label} className="impact-stat-card">
                <strong className="impact-stat-value">{stat.value}</strong>
                <span className="impact-stat-label">{stat.label}</span>
                <span className="impact-stat-note">{stat.note}</span>
              </div>
            ))}
          </div>
        </div>

        <header className="section-header" style={{ marginTop: 'var(--space-12)' }}>
          <span className="section-eyebrow">
            <MapPinIcon width={16} height={16} />
            <span>{scopeSection.eyebrow}</span>
          </span>
          <h2 className="section-title">{scopeSection.title}</h2>
          <p className="section-lead">{scopeSection.lead}</p>
        </header>

        <ol className="hierarchy-grid">
          {scopeSection.levels.map((item, index) => (
            <li key={item.level} className="hierarchy-card">
              <span className="hierarchy-step">{index + 1}</span>
              <span className="hierarchy-level">{item.level}</span>
              <span className="hierarchy-example">{item.example}</span>
            </li>
          ))}
        </ol>

        <p className="scope-demo-note">{scopeSection.demoNote}</p>
      </div>
    </section>
  );
}
