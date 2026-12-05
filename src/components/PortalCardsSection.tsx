import { useState } from 'react';
import type { PortalContent, TranslationSchema } from '../i18n/types';
import { CheckCircleIcon } from './Icons';
import { PortalModal } from './PortalModal';
import './PortalCardsSection.css';

interface PortalCardsSectionProps {
  t: TranslationSchema;
  onEnterCitizenPortal: () => void;
}

export function PortalCardsSection({ t, onEnterCitizenPortal }: PortalCardsSectionProps) {
  const [selectedPortal, setSelectedPortal] = useState<PortalContent | null>(null);
  const { portalsSection } = t;

  return (
    <section id="portals" className="section portals-section">
      <div className="container">
        <header className="section-header">
          <span className="section-eyebrow">{portalsSection.eyebrow}</span>
          <h2 className="section-title">{portalsSection.title}</h2>
          <p className="section-lead">{portalsSection.lead}</p>
        </header>

        <div className="portals-grid">
          {portalsSection.portals.map((portal) => (
            <article
              key={portal.id}
              className={`portal-card portal-card--${portal.id}`}
            >
              <div className="portal-card-media">
                <img
                  src={portal.imageSrc}
                  alt={portal.imageAlt}
                  className="portal-card-image"
                  loading="lazy"
                />
                <span className={`portal-badge portal-badge--${portal.id}`}>
                  {portal.badge}
                </span>
              </div>

              <div className="portal-card-body">
                <div className="portal-card-heading">
                  <h3 className="portal-card-title">{portal.title}</h3>
                  <span className="portal-card-subtitle">{portal.subtitle}</span>
                </div>

                <p className="portal-card-desc">{portal.description}</p>

                <ul className="portal-highlights">
                  {portal.highlights.map((highlight) => (
                    <li key={highlight} className="portal-highlight-item">
                      <CheckCircleIcon width={19} height={19} className="portal-check-icon" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="portal-card-footer">
                <span className="portal-milestone-note">{portal.milestoneNote}</span>
                <button
                  type="button"
                  className={`btn portal-card-btn portal-card-btn--${portal.id}`}
                  onClick={() => {
                    if (portal.id === 'citizen') {
                      onEnterCitizenPortal();
                    } else {
                      setSelectedPortal(portal);
                    }
                  }}
                >
                  {portal.ctaLabel}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <PortalModal
        portal={selectedPortal}
        milestoneBadge={portalsSection.milestoneBadge}
        statusNotice={portalsSection.modalStatusNotice}
        closeLabel={portalsSection.closeModalLabel}
        onClose={() => setSelectedPortal(null)}
      />
    </section>
  );
}
