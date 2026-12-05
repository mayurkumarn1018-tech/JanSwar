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

export type CitizenView = 'home' | 'report' | 'track' | 'help';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: TranslationSchema;
  citizenT?: CitizenPortalTranslation;
  inCitizenPortal?: boolean;
  activeCitizenView?: CitizenView;
  isOnline?: boolean;
  onExitCitizenPortal?: () => void;
  onNavigateCitizenView?: (view: CitizenView) => void;
}

export function Navbar({
  language,
  onLanguageChange,
  t,
  citizenT,
  inCitizenPortal = false,
  activeCitizenView = 'home',
  isOnline = true,
  onExitCitizenPortal,
  onNavigateCitizenView,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  const handleCitizenNav = (view: CitizenView) => {
    setMenuOpen(false);
    onNavigateCitizenView?.(view);
  };

  return (
    <header className="navbar-wrapper">
      <div className="container navbar-inner">
        {inCitizenPortal ? (
          <button
            type="button"
            className="brand-link brand-link-btn"
            onClick={onExitCitizenPortal}
            aria-label={citizenT?.nav.backToLanding ?? t.brand.wordmark}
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
          {inCitizenPortal && citizenT ? (
            <>
              <span
                className={`connectivity-pill ${isOnline ? 'is-online' : 'is-offline'}`}
                role="status"
                aria-live="polite"
              >
                {isOnline ? (
                  <WifiOnIcon width={17} height={17} />
                ) : (
                  <WifiOffIcon width={17} height={17} />
                )}
                <span>
                  {isOnline ? citizenT.nav.onlineStatus : citizenT.nav.offlineStatus}
                </span>
              </span>

              <nav className="nav-desktop" aria-label="Citizen portal navigation">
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
                <button
                  type="button"
                  className="nav-exit-btn"
                  onClick={onExitCitizenPortal}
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
          {inCitizenPortal && citizenT ? (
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
              <button
                type="button"
                className="nav-mobile-link nav-mobile-btn"
                onClick={() => {
                  setMenuOpen(false);
                  onExitCitizenPortal?.();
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
            </>
          )}
        </nav>
      )}
    </header>
  );
}
