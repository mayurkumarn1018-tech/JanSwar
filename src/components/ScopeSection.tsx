import type { TranslationSchema } from '../i18n/types';
import { MapPinIcon } from './Icons';
import './ScopeSection.css';

interface ScopeSectionProps {
  t: TranslationSchema;
}

export function ScopeSection({ t }: ScopeSectionProps) {
  const { scopeSection } = t;

  return (
    <section id="scope" className="section scope-section">
      <div className="container">
        <header className="section-header">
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
