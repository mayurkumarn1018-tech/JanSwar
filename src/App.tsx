import { useCallback, useEffect, useState } from 'react';
import { CitizenPortal } from './components/citizen/CitizenPortal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { JournalistPortal } from './components/journalist/JournalistPortal';
import { Navbar, type ActivePortal, type CitizenView } from './components/Navbar';
import { PanchayatPortal } from './components/panchayat/PanchayatPortal';
import { PortalCardsSection } from './components/PortalCardsSection';
import { ScopeSection } from './components/ScopeSection';
import { VillageSlideshowSection } from './components/VillageSlideshowSection';
import { useLanguage } from './hooks/useLanguage';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { citizenTranslations } from './i18n/citizenTranslations';
import {
  journalistTranslations,
  panchayatTranslations,
} from './i18n/portalDemoTranslations';
import { translations } from './i18n/translations';
import type { PortalId } from './i18n/types';

interface RouteState {
  portal: ActivePortal;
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
  if (hash === 'panchayat' || hash.startsWith('panchayat/')) {
    return { portal: 'panchayat', citizenView: 'home' };
  }
  if (hash === 'journalist' || hash.startsWith('journalist/')) {
    return { portal: 'journalist', citizenView: 'home' };
  }
  return { portal: 'landing', citizenView: 'home' };
}

export function App() {
  const { language, setLanguage } = useLanguage();
  const isOnline = useOnlineStatus();
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());

  const t = translations[language];
  const citizenT = citizenTranslations[language];
  const panchayatT = panchayatTranslations[language];
  const journalistT = journalistTranslations[language];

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

  const navigateToPortal = useCallback(
    (portalId: PortalId) => {
      if (portalId === 'citizen') {
        navigateToCitizenView('home');
        return;
      }
      window.location.hash = `#/${portalId}`;
      setRoute({ portal: portalId, citizenView: 'home' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [navigateToCitizenView]
  );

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
        activePortal={route.portal}
        activeCitizenView={route.citizenView}
        isOnline={isOnline}
        onExitPortal={navigateToLanding}
        onNavigateCitizenView={navigateToCitizenView}
        onOpenPortal={(p) => navigateToPortal(p)}
      />

      <main id="main-content">
        {route.portal === 'citizen' && (
          <CitizenPortal
            language={language}
            t={citizenT}
            activeView={route.citizenView}
            isOnline={isOnline}
            onNavigateView={navigateToCitizenView}
          />
        )}

        {route.portal === 'panchayat' && (
          <PanchayatPortal
            language={language}
            t={panchayatT}
            onExitPortal={navigateToLanding}
          />
        )}

        {route.portal === 'journalist' && (
          <JournalistPortal
            language={language}
            t={journalistT}
            panchayatT={panchayatT}
            onExitPortal={navigateToLanding}
          />
        )}

        {route.portal === 'landing' && (
          <>
            <HeroSection
              language={language}
              t={t}
              onReportProblem={() => navigateToCitizenView('report')}
              onTrackComplaint={() => navigateToCitizenView('track')}
            />
            <VillageSlideshowSection t={t} />
            <PortalCardsSection
              language={language}
              t={t}
              onEnterPortal={navigateToPortal}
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
