import { useCallback, useEffect, useState } from 'react';
import { CitizenPortal } from './components/citizen/CitizenPortal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Navbar, type CitizenView } from './components/Navbar';
import { PortalCardsSection } from './components/PortalCardsSection';
import { ScopeSection } from './components/ScopeSection';
import { useLanguage } from './hooks/useLanguage';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { citizenTranslations } from './i18n/citizenTranslations';
import { translations } from './i18n/translations';

interface RouteState {
  portal: 'landing' | 'citizen';
  citizenView: CitizenView;
}

function parseHashRoute(): RouteState {
  if (typeof window === 'undefined') {
    return { portal: 'landing', citizenView: 'home' };
  }
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'citizen' || hash === 'citizen/') {
    return { portal: 'citizen', citizenView: 'home' };
  }
  if (hash === 'citizen/report') {
    return { portal: 'citizen', citizenView: 'report' };
  }
  if (hash === 'citizen/track') {
    return { portal: 'citizen', citizenView: 'track' };
  }
  if (hash === 'citizen/help') {
    return { portal: 'citizen', citizenView: 'help' };
  }
  return { portal: 'landing', citizenView: 'home' };
}

export function App() {
  const { language, setLanguage } = useLanguage();
  const isOnline = useOnlineStatus();
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());

  const t = translations[language];
  const citizenT = citizenTranslations[language];

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToLanding = useCallback(() => {
    window.location.hash = '';
    setRoute({ portal: 'landing', citizenView: 'home' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToCitizenView = useCallback((view: CitizenView) => {
    const nextHash = view === 'home' ? '#/citizen' : `#/citizen/${view}`;
    window.location.hash = nextHash;
    setRoute({ portal: 'citizen', citizenView: view });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>

      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        t={t}
        citizenT={citizenT}
        inCitizenPortal={route.portal === 'citizen'}
        activeCitizenView={route.citizenView}
        isOnline={isOnline}
        onExitCitizenPortal={navigateToLanding}
        onNavigateCitizenView={navigateToCitizenView}
      />

      <main id="main-content">
        {route.portal === 'citizen' ? (
          <CitizenPortal
            language={language}
            t={citizenT}
            activeView={route.citizenView}
            isOnline={isOnline}
            onNavigateView={navigateToCitizenView}
          />
        ) : (
          <>
            <HeroSection language={language} t={t} />
            <PortalCardsSection
              t={t}
              onEnterCitizenPortal={() => navigateToCitizenView('home')}
            />
            <HowItWorksSection t={t} />
            <ScopeSection t={t} />
          </>
        )}
      </main>

      <Footer language={language} onLanguageChange={setLanguage} t={t} />
    </>
  );
}

export default App;
