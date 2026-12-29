import type { ProjectCategory } from '../data/projects';

export type Language = 'en' | 'it';

export interface LegalSection {
  heading: string;
  body: string;
}

export interface ProjectTranslation {
  description: string;
  premiere: string;
  genre: string;
  actors?: string[];
}

export interface TranslationSchema {
  meta: {
    siteName: string;
    home: { title: string; description: string };
    portfolio: {
      allTitle: string;
      allDescription: string;
      categoryTitle: string;
      categoryDescription: string;
    };
    about: { title: string; description: string };
    contact: { title: string; description: string };
    cookies: { title: string; description: string };
    terms: { title: string; description: string };
    notFound: { title: string; description: string };
    projectTitleSuffix: string;
  };
  langSwitcher: {
    groupAriaLabel: string;
    enLabel: string;
    itLabel: string;
    switchToEnAria: string;
    switchToItAria: string;
  };
  nav: {
    logoAria: string;
    home: string;
    portfolio: string;
    about: string;
    contacts: string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  cookie: {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    body: string;
    accept: string;
    decline: string;
    policyLink: string;
  };
  footer: {
    tagline: string;
    legalHeading: string;
    cookiePolicy: string;
    terms: string;
    socialHeading: string;
    copyright: string;
    craftedIn: string;
  };
  hero: {
    line1: string;
    line2: string;
    line3: string;
    subtitle: string;
    cta: string;
    videoTitle: string;
  };
  aboutSection: {
    headingLine1: string;
    headingLine2: string;
    body: string;
    learnMore: string;
    workWithUs: string;
    imageAlt: string;
  };
  floatingCards: {
    basedLabel: string;
    basedLine1: string;
    basedLine2: string;
    contactsLabel: string;
    emailAriaPrefix: string;
    followUsLabel: string;
    liveBadge: string;
  };
  aboutPage: {
    eyebrow: string;
    headingLine1: string;
    headingPrefix: string;
    headingHighlight: string;
    paragraph1: string;
    paragraph2: string;
    cta: string;
    imageAlt: string;
    philosophy: ReadonlyArray<{
      title: string;
      desc: string;
      icon: string;
    }>;
  };
  showreel: {
    eyebrow: string;
    headingPrefix: string;
    headingHighlight: string;
    iframeTitle: string;
  };
  homePortfolio: {
    eyebrow: string;
    heading: string;
    cta: string;
  };
  portfolioPage: {
    eyebrow: string;
    heading: string;
    filterNavAria: string;
    filters: {
      all: string;
      film: string;
      'editing-and-motion': string;
      graphics: string;
      photo: string;
    };
    categories: Record<ProjectCategory, string>;
  };
  projectDetail: {
    backToPortfolio: string;
    playVideoAriaPrefix: string;
    viewProject: string;
    creditsAria: string;
    credits: {
      premiere: string;
      director: string;
      directorAndMotion: string;
      graphicDesigner: string;
      photographer: string;
      productionBy: string;
      genre: string;
      cast: string;
    };
    stillsHeading: string;
    stillsAria: string;
    stillAltSuffix: string;
    adjacentNavAria: string;
    previousProject: string;
    nextProject: string;
  };
  contact: {
    heading: string;
    phoneLabel: string;
    emailLabel: string;
    socialLabel: string;
    getInTouch: string;
    writeToUs: string;
  };
  cookiesPage: {
    titlePrefix: string;
    titleHighlight: string;
    sections: ReadonlyArray<LegalSection>;
  };
  termsPage: {
    titlePrefix: string;
    titleHighlight: string;
    sections: ReadonlyArray<LegalSection>;
  };
  notFound: {
    eyebrow: string;
    code: string;
    message: string;
    homeCta: string;
    portfolioCta: string;
  };
  social: {
    instagram: string;
    youtube: string;
    tiktok: string;
    behance: string;
    linkedin: string;
  };
  projects: Record<string, ProjectTranslation>;
}
