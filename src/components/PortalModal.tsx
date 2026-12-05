import { useEffect, useRef } from 'react';
import type { PortalContent } from '../i18n/types';
import { CheckCircleIcon, CloseIcon, ShieldIcon } from './Icons';

interface PortalModalProps {
  portal: PortalContent | null;
  milestoneBadge: string;
  statusNotice: string;
  closeLabel: string;
  onClose: () => void;
}

export function PortalModal({
  portal,
  milestoneBadge,
  statusNotice,
  closeLabel,
  onClose,
}: PortalModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!portal) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previouslyFocused?.focus();
    };
  }, [portal, onClose]);

  if (!portal) return null;

  return (
    <div
      className="portal-modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className={`portal-modal portal-modal--${portal.id}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="portal-modal-title"
      >
        <div className="portal-modal-header">
          <div>
            <span className={`portal-badge portal-badge--${portal.id}`}>
              {portal.badge}
            </span>
            <h3 id="portal-modal-title" className="portal-modal-title">
              {portal.title}
            </h3>
            <p className="portal-modal-subtitle">{portal.subtitle}</p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className="portal-modal-close"
            onClick={onClose}
          >
            <CloseIcon width={20} height={20} />
            <span>{closeLabel}</span>
          </button>
        </div>

        <div className="portal-modal-notice" role="note">
          <strong>{milestoneBadge}:</strong> {statusNotice}
        </div>

        <h4 className="portal-modal-list-title">{portal.plannedCapabilitiesTitle}</h4>
        <ul className="portal-modal-list">
          {portal.plannedCapabilities.map((item) => (
            <li key={item} className="portal-modal-list-item">
              <CheckCircleIcon width={20} height={20} className="portal-check-icon" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {portal.privacyNote && (
          <div className="portal-modal-privacy">
            <ShieldIcon width={20} height={20} />
            <span>{portal.privacyNote}</span>
          </div>
        )}
      </div>
    </div>
  );
}
