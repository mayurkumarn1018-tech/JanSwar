import { useState } from 'react';
import type { CitizenPortalTranslation } from '../i18n/citizenTypes';
import type { Language, TranslationSchema } from '../i18n/types';
import {
  ArrowLeftIcon,
  BrandEmblem,
  CloseIcon,
  MenuIcon,
  WifiOffIcon,
  WifiOnIcon,
} from './Icons';
import './Navbar.css';

export type ActivePortal = 'landing' | 'citizen' | 'panchayat' | 'journalist';
export type CitizenView = 'home' | 'report' | 'track' | 'help';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: TranslationSchema;
  citizenT: CitizenPortalTranslation;
  activePortal: ActivePortal;
  activeCitizenView?: CitizenView;
  isOnline?: boolean;
  onExitPortal: () => void;
  onNavigateCitizenView?: (view: CitizenView) => void;
  onOpenPortal: (portal: Exclude<ActivePortal, 'landing'>) => void;
}

export function Navbar({
  language,
  onLanguageChange,
  t,
  citizenT,
  activePortal,
  activeCitizenView = 'home',
  isOnline = true,
  onExitPortal,
  onNavigateCitizenView,
  onOpenPortal,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  const handleCitizenNav = (view: CitizenView) => {
    setMenuOpen(false);
    onNavigateCitizenView?.(view);
  };

  const inPortal = activePortal !== 'landing';

  const portalBadgeLabel =
    activePortal === 'citizen'
      ? language === 'kn'
        ? 'ನಾಗರಿಕ ಪೋರ್ಟಲ್'
        : 'Citizen Portal'
      : activePortal === 'panchayat'
      ? language === 'kn'
        ? 'ಪಂಚಾಯಿತಿ ಪ್ರದರ್ಶನ'
        : 'Panchayat Demo'
      : activePortal === 'journalist'
      ? language === 'kn'
        ? 'ಪತ್ರಕರ್ತರ ಪ್ರದರ್ಶನ'
        : 'Journalist Demo'
      : '';

  return (
    <header className="navbar-wrapper">
      <div className="container navbar-inner">
        {inPortal ? (
          <button
            type="button"
            className="brand-link brand-link-btn"
            onClick={onExitPortal}
            aria-label={citizenT.nav.backToLanding}
          >
            <BrandEmblem className="brand-emblem" />
            <span className="brand-text">
              <span className="brand-wordmark">{t.brand.wordmark}</span>
              <span className="brand-tagline">
                {language === 'kn'
                  ? `${t.brand.taglineKannada} • ${t.brand.tagline}`
                  : t.brand.tagline}
              </span>
            </span>
          </button>
        ) : (
          <a href="#top" className="brand-link" aria-label={t.brand.wordmark}>
            <BrandEmblem className="brand-emblem" />
            <span className="brand-text">
              <span className="brand-wordmark">{t.brand.wordmark}</span>
              <span className="brand-tagline">
                {language === 'kn'
                  ? `${t.brand.taglineKannada} • ${t.brand.tagline}`
                  : t.brand.tagline}
              </span>
            </span>
          </a>
        )}

        <div className="navbar-actions">
          {inPortal ? (
            <>
              <span className={`portal-context-pill portal-context-pill--${activePortal}`}>
                {portalBadgeLabel}
              </span>

              <span
                className={`connectivity-pill ${isOnline ? 'is-online' : 'is-offline'}`}
                role="status"
                aria-live="polite"
              >
                {isOnline ? (
                  <WifiOnIcon width={16} height={16} />
                ) : (
                  <WifiOffIcon width={16} height={16} />
                )}
                <span>
                  {isOnline ? citizenT.nav.onlineStatus : citizenT.nav.offlineStatus}
                </span>
              </span>

              <nav className="nav-desktop" aria-label="Portal navigation">
                {activePortal === 'citizen' && (
                  <>
                    <button
                      type="button"
                      className={`nav-link nav-btn ${activeCitizenView === 'home' ? 'is-current' : ''}`}
                      onClick={() => handleCitizenNav('home')}
                    >
                      {citizenT.nav.citizenHome}
                    </button>
                    <button
                      type="button"
                      className={`nav-link nav-btn ${activeCitizenView === 'report' ? 'is-current' : ''}`}
                      onClick={() => handleCitizenNav('report')}
                    >
                      {citizenT.nav.reportIssue}
                    </button>
                    <button
                      type="button"
                      className={`nav-link nav-btn ${activeCitizenView === 'track' ? 'is-current' : ''}`}
                      onClick={() => handleCitizenNav('track')}
                    >
                      {citizenT.nav.trackComplaint}
                    </button>
                    <button
                      type="button"
                      className={`nav-link nav-btn ${activeCitizenView === 'help' ? 'is-current' : ''}`}
                      onClick={() => handleCitizenNav('help')}
                    >
                      {citizenT.nav.getHelp}
                    </button>
                  </>
                )}

                <button
                  type="button"
                  className="nav-exit-btn"
                  onClick={onExitPortal}
                >
                  <ArrowLeftIcon width={17} height={17} />
                  <span>{citizenT.nav.backToLanding}</span>
                </button>
              </nav>
            </>
          ) : (
            <nav className="nav-desktop" aria-label="Primary navigation">
              <a href="#portals" className="nav-link">
                {t.nav.portals}
              </a>
              <a href="#how-it-works" className="nav-link">
                {t.nav.howItWorks}
              </a>
              <a href="#scope" className="nav-link">
                {t.nav.scope}
              </a>
              <button
                type="button"
                className="nav-quick-cta"
                onClick={() => onOpenPortal('citizen')}
              >
                {language === 'kn' ? 'ದೂರು ದಾಖಲಿಸಿ' : 'Citizen App'}
              </button>
            </nav>
          )}

          <div
            className="lang-switcher"
            role="group"
            aria-label={t.nav.languageGroupLabel}
          >
            <button
              type="button"
              className={`lang-btn ${language === 'kn' ? 'is-active' : ''}`}
              aria-pressed={language === 'kn'}
              onClick={() => onLanguageChange('kn')}
            >
              {t.nav.kannadaButton}
            </button>
            <button
              type="button"
              className={`lang-btn ${language === 'en' ? 'is-active' : ''}`}
              aria-pressed={language === 'en'}
              onClick={() => onLanguageChange('en')}
            >
              {t.nav.englishButton}
            </button>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={t.nav.menuToggleLabel}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon width={22} height={22} /> : <MenuIcon width={22} height={22} />}
            <span className="mobile-menu-label">{language === 'kn' ? 'ಮೆನು' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="nav-mobile-drawer container"
          aria-label="Mobile navigation"
        >
          {inPortal ? (
            <>
              {activePortal === 'citizen' && (
                <>
                  <button
                    type="button"
                    className={`nav-mobile-link nav-mobile-btn ${activeCitizenView === 'home' ? 'is-current' : ''}`}
                    onClick={() => handleCitizenNav('home')}
                  >
                    {citizenT.nav.citizenHome}
                  </button>
                  <button
                    type="button"
                    className={`nav-mobile-link nav-mobile-btn ${activeCitizenView === 'report' ? 'is-current' : ''}`}
                    onClick={() => handleCitizenNav('report')}
                  >
                    {citizenT.nav.reportIssue}
                  </button>
                  <button
                    type="button"
                    className={`nav-mobile-link nav-mobile-btn ${activeCitizenView === 'track' ? 'is-current' : ''}`}
                    onClick={() => handleCitizenNav('track')}
                  >
                    {citizenT.nav.trackComplaint}
                  </button>
                  <button
                    type="button"
                    className={`nav-mobile-link nav-mobile-btn ${activeCitizenView === 'help' ? 'is-current' : ''}`}
                    onClick={() => handleCitizenNav('help')}
                  >
                    {citizenT.nav.getHelp}
                  </button>
                </>
              )}
              <button
                type="button"
                className="nav-mobile-link nav-mobile-btn"
                onClick={() => {
                  setMenuOpen(false);
                  onExitPortal();
                }}
              >
                <ArrowLeftIcon width={18} height={18} />
                <span>{citizenT.nav.backToLanding}</span>
              </button>
            </>
          ) : (
            <>
              <a href="#portals" className="nav-mobile-link" onClick={handleNavClick}>
                {t.nav.portals}
              </a>
              <a href="#how-it-works" className="nav-mobile-link" onClick={handleNavClick}>
                {t.nav.howItWorks}
              </a>
              <a href="#scope" className="nav-mobile-link" onClick={handleNavClick}>
                {t.nav.scope}
              </a>
              <button
                type="button"
                className="nav-mobile-link nav-mobile-btn is-current"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenPortal('citizen');
                }}
              >
                <span>{language === 'kn' ? 'ನಾಗರಿಕ ಪೋರ್ಟಲ್ ತೆರೆಯಿರಿ' : 'Open Citizen Portal'}</span>
              </button>
            </>
          )}
        </nav>
      )}
    </header>
  );
}
