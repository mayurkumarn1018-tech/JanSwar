export type Language = 'kn' | 'en';

export type PortalId = 'citizen' | 'panchayat' | 'journalist';

export interface PortalContent {
  id: PortalId;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  highlights: string[];
  ctaLabel: string;
  milestoneNote: string;
  plannedCapabilitiesTitle: string;
  plannedCapabilities: string[];
  privacyNote?: string;
}

export interface HowItWorksStep {
  stepNumber: string;
  title: string;
  description: string;
  iconName: 'report' | 'resolve' | 'accountability';
}

export interface RuralPrinciple {
  title: string;
  description: string;
  iconName: 'language' | 'voice' | 'offline' | 'shield' | 'location' | 'track';
}

export interface SlideshowSlide {
  id: string;
  tag: string;
  caption: string;
  subcaption: string;
  imageSrc: string;
  imageAlt: string;
}

export interface TranslationSchema {
  skipToContent: string;
  brand: {
    wordmark: string;
    tagline: string;
    taglineKannada: string;
  };
  nav: {
    portals: string;
    howItWorks: string;
    scope: string;
    languageGroupLabel: string;
    kannadaButton: string;
    englishButton: string;
    menuToggleLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    reportCta: string;
    trackCta: string;
    exploreCta: string;
    audioListenLabel: string;
    audioStopLabel: string;
    audioUnsupportedNote: string;
    audioScript: string;
    imageAlt: string;
    imageCaption: string;
    scopePillLabel: string;
  };
  slideshowSection: {
    eyebrow: string;
    title: string;
    lead: string;
    previousLabel: string;
    nextLabel: string;
    pauseLabel: string;
    playLabel: string;
    slideCounterLabel: string;
    slides: SlideshowSlide[];
  };
  portalsSection: {
    eyebrow: string;
    title: string;
    lead: string;
    milestoneBadge: string;
    closeModalLabel: string;
    modalStatusNotice: string;
    portals: PortalContent[];
  };
  howItWorksSection: {
    eyebrow: string;
    title: string;
    lead: string;
    steps: HowItWorksStep[];
    whyEyebrow: string;
    principlesTitle: string;
    principles: RuralPrinciple[];
  };
  scopeSection: {
    eyebrow: string;
    title: string;
    lead: string;
    impactTitle: string;
    impactBadge: string;
    impactStats: Array<{
      value: string;
      label: string;
      note: string;
    }>;
    levels: Array<{
      level: string;
      example: string;
    }>;
    demoNote: string;
  };
  footer: {
    summary: string;
    milestoneTag: string;
    disclosureTitle: string;
    disclosureBody: string;
    scopeLabel: string;
    scopeValue: string;
    languageHint: string;
    quickLinksTitle: string;
  };
}
