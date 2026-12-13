import type { Language, TranslationSchema } from '../i18n/types';
import { BrandEmblem } from './Icons';
import './Footer.css';

interface FooterProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: TranslationSchema;
}

export function Footer({ language, onLanguageChange, t }: FooterProps) {
  const { footer, brand } = t;

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <div className="footer-brand">
            <BrandEmblem className="footer-emblem" />
            <div>
              <div className="footer-wordmark">{brand.wordmark}</div>
              <div className="footer-tagline">
                {language === 'kn'
                  ? `${brand.taglineKannada} • ${brand.tagline}`
                  : brand.tagline}
              </div>
            </div>
          </div>

          <p className="footer-summary">{footer.summary}</p>
          <span className="footer-milestone-pill">{footer.milestoneTag}</span>

          <div className="footer-nav-wrap">
            <span className="footer-meta-label">{footer.quickLinksTitle}: </span>
            <div className="footer-quick-links">
              <a href="#/citizen" className="footer-quick-link">
                {language === 'kn' ? 'ನಾಗರಿಕ ಪೋರ್ಟಲ್' : 'Citizen Portal'}
              </a>
              <a href="#/panchayat" className="footer-quick-link">
                {language === 'kn' ? 'ಪಂಚಾಯಿತಿ ಪ್ರದರ್ಶನ' : 'Panchayat Demo'}
              </a>
              <a href="#/journalist" className="footer-quick-link">
                {language === 'kn' ? 'ಪತ್ರಕರ್ತರ ಪ್ರದರ್ಶನ' : 'Journalist Demo'}
              </a>
            </div>
          </div>
        </div>

        <div className="footer-info-col">
          <div className="footer-disclosure">
            <h2 className="footer-heading">{footer.disclosureTitle}</h2>
            <p className="footer-text">{footer.disclosureBody}</p>
          </div>

          <div className="footer-meta-row">
            <div>
              <span className="footer-meta-label">{footer.scopeLabel}: </span>
              <span className="footer-meta-value">{footer.scopeValue}</span>
            </div>

            <div className="footer-lang-links">
              <button
                type="button"
                className={`footer-lang-btn ${language === 'kn' ? 'is-active' : ''}`}
                onClick={() => onLanguageChange('kn')}
              >
                ಕನ್ನಡ
              </button>
              <button
                type="button"
                className={`footer-lang-btn ${language === 'en' ? 'is-active' : ''}`}
                onClick={() => onLanguageChange('en')}
              >
                English
              </button>
            </div>
          </div>
          <p className="footer-hint">{footer.languageHint}</p>
        </div>
      </div>
    </footer>
  );
}
