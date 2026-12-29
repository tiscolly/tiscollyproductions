import type { TranslationSchema } from './types';

export const en: TranslationSchema = {
  meta: {
    siteName: 'Tiscolly Productions',
    home: {
      title: 'Tiscollyproductions | Creative agency',
      description:
        'Tiscolly Productions is a creative agency in Italy specializing in cinematic motion, visionary design, and immersive storytelling.',
    },
    portfolio: {
      allTitle: 'Portfolio | Tiscolly Productions',
      allDescription:
        'Explore our portfolio of cinematic films, editing, motion graphics, and photography.',
      categoryTitle: '{category} Portfolio | Tiscolly Productions',
      categoryDescription:
        'Explore our {category} projects crafted by Tiscolly Productions.',
    },
    about: {
      title: 'About Us | Tiscolly Productions',
      description:
        'Learn more about Tiscolly Productions, our story, and our cinematic philosophy.',
    },
    contact: {
      title: 'Contact Us | Tiscolly Productions',
      description:
        'Get in touch with Tiscolly Productions for your next video production project in Italy.',
    },
    cookies: {
      title: 'Cookie Policy | Tiscolly Productions',
      description:
        'Read our cookie policy to understand how we use cookies on our website.',
    },
    terms: {
      title: 'Terms & Conditions | Tiscolly Productions',
      description:
        'Read our terms and conditions for using Tiscolly Productions services.',
    },
    notFound: {
      title: '404 - Page Not Found | Tiscolly Productions',
      description: 'The requested page could not be found.',
    },
    projectTitleSuffix: 'Tiscolly Productions',
  },
  langSwitcher: {
    groupAriaLabel: 'Language selector',
    enLabel: 'EN',
    itLabel: 'IT',
    switchToEnAria: 'Switch language to English',
    switchToItAria: 'Passa alla lingua italiana',
  },
  nav: {
    logoAria: 'Tiscolly Productions - Home',
    home: 'Home',
    portfolio: 'Portfolio',
    about: 'About',
    contacts: 'Contacts',
    openMenuAria: 'Open menu',
    closeMenuAria: 'Close menu',
  },
  cookie: {
    badge: 'Privacy Preference',
    titlePrefix: 'Cookies &',
    titleHighlight: 'Experience',
    body: 'We use cookies to enhance your cinematic journey. By clicking "Accept", you agree to our use of cookies for analytics and personalized content.',
    accept: 'Accept',
    decline: 'Decline',
    policyLink: 'Read our full policy',
  },
  footer: {
    tagline:
      'Elevating stories through cinematic motion and visionary design. Based in the heart of Italy, working worldwide.',
    legalHeading: 'Legal',
    cookiePolicy: 'Cookie Policy',
    terms: 'Terms & Conditions',
    socialHeading: 'Social',
    copyright: '© 2026 Tiscolly Productions. All rights reserved.',
    craftedIn: 'Crafted with passion in Italy',
  },
  hero: {
    line1: 'IGNITE',
    line2: 'YOUR',
    line3: 'VORTEX',
    subtitle:
      "Unleash the power of cinematic storytelling. We turn your vision into a swirling force of visual impact that captures the world's attention.",
    cta: 'Explore Portfolio',
    videoTitle: 'Tiscolly Productions background video',
  },
  aboutSection: {
    headingLine1: "WE DON'T JUST FILM.",
    headingLine2: 'WE CREATE VORTEXES.',
    body: 'We are an elite creative agency dedicated to producing visual content that pushes the boundaries of imagination. Founded on a passion for cinematic storytelling, Tiscolly Productions combines cutting-edge technology and artistic vision to create unforgettable experiences.',
    learnMore: 'Learn More',
    workWithUs: 'Work With Us',
    imageAlt: 'Visionary',
  },
  floatingCards: {
    basedLabel: 'Based',
    basedLine1: 'Rome,',
    basedLine2: 'Naples',
    contactsLabel: 'Contacts',
    emailAriaPrefix: 'Email',
    followUsLabel: 'Follow Us',
    liveBadge: 'LIVE',
  },
  aboutPage: {
    eyebrow: 'Our Story',
    headingLine1: "We Don't Just Film.",
    headingPrefix: 'We Create',
    headingHighlight: 'Vortexes',
    paragraph1:
      'Founded in the heart of Italy, Tiscolly Productions was born from a singular vision: to transform the traditional cinematic experience into a powerful, immersive force. We don\'t believe in static storytelling; we believe in the "Vortex"—a swirling convergence of emotion, technology, and artistic rebellion.',
    paragraph2:
      "Our journey started in the vibrant streets of Rome and Naples, where the contrast between ancient history and modern chaos provided the perfect canvas for our experimental approach. We've spent years honing a style that is both raw and polished, blending the grit of documentary filmmaking with the precision of high-end motion design.",
    cta: 'Start a Project',
    imageAlt: 'Visionary',
    philosophy: [
      {
        title: 'Innovation',
        desc: "We constantly push the boundaries of what's possible with motion design and cinematic techniques.",
        icon: '✨',
      },
      {
        title: 'Emotion',
        desc: 'Every frame must serve a purpose. We prioritize the emotional heartbeat of every story we tell.',
        icon: '❤️',
      },
      {
        title: 'Impact',
        desc: "We create visuals that stick. Our work is designed to leave a lasting impression on the viewer's mind.",
        icon: '💥',
      },
    ],
  },
  showreel: {
    eyebrow: 'Showreel',
    headingPrefix: 'Experience the Cinematic',
    headingHighlight: 'Vortex',
    iframeTitle: 'Tiscolly Productions Showreel',
  },
  homePortfolio: {
    eyebrow: 'Latest Works',
    heading: 'Recent Creations',
    cta: 'View Full Portfolio',
  },
  portfolioPage: {
    eyebrow: 'Selected Works',
    heading: 'Portfolio',
    filterNavAria: 'Filter projects by category',
    filters: {
      all: 'All',
      film: 'Film',
      'editing-and-motion': 'Editing and Motion',
      graphics: 'Graphics',
      photo: 'Photo',
    },
    categories: {
      FILM: 'FILM',
      'EDITING AND MOTION': 'EDITING AND MOTION',
      GRAPHICS: 'GRAPHICS',
      PHOTO: 'PHOTO',
    },
  },
  projectDetail: {
    backToPortfolio: 'Back to Portfolio',
    playVideoAriaPrefix: 'Play video',
    viewProject: 'View project',
    creditsAria: 'Project credits',
    credits: {
      premiere: 'PREMIERE',
      director: 'DIRECTOR',
      directorAndMotion: 'DIRECTOR & MOTION DESIGNER',
      graphicDesigner: 'GRAPHIC DESIGNER',
      photographer: 'PHOTOGRAPHER',
      productionBy: 'PRODUCTION BY',
      genre: 'GENRE',
      cast: 'CAST',
    },
    stillsHeading: 'Stills',
    stillsAria: 'Stills gallery',
    stillAltSuffix: 'still',
    adjacentNavAria: 'Adjacent projects',
    previousProject: 'Previous project',
    nextProject: 'Next project',
  },
  contact: {
    heading: 'Contacts',
    phoneLabel: 'Phone',
    emailLabel: 'E-mail',
    socialLabel: 'Social',
    getInTouch: 'Get in touch',
    writeToUs: 'Write to us',
  },
  cookiesPage: {
    titlePrefix: 'Cookie',
    titleHighlight: 'Policy',
    sections: [
      {
        heading: '1. Introduction',
        body: 'This Cookie Policy explains how Tiscolly Productions uses cookies and similar technologies to recognize you when you visit our website. It explains what these technologies are and why we use them, as well as your rights to control our use of them.',
      },
      {
        heading: '2. What are cookies?',
        body: 'Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.',
      },
      {
        heading: '3. Why do we use cookies?',
        body: 'We use first-party and third-party cookies for several reasons. Some cookies are required for technical reasons in order for our website to operate, and we refer to these as "essential" or "strictly necessary" cookies. Other cookies also enable us to track and target the interests of our users to enhance the experience on our Online Property.',
      },
      {
        heading: '4. How can I control cookies?',
        body: 'You have the right to decide whether to accept or reject cookies. You can set or amend your web browser controls to accept or refuse cookies. If you choose to reject cookies, you may still use our website though your access to some functionality and areas of our website may be restricted.',
      },
    ],
  },
  termsPage: {
    titlePrefix: 'Terms &',
    titleHighlight: 'Conditions',
    sections: [
      {
        heading: '1. Acceptance of Terms',
        body: 'By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services.',
      },
      {
        heading: '2. Intellectual Property',
        body: 'The Site and its original content, features, and functionality are owned by Tiscolly Productions and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.',
      },
      {
        heading: '3. User Responsibilities',
        body: 'You are responsible for your own communications and for any consequences thereof. Your use of the Services is subject to your acceptance of and compliance with the Agreement.',
      },
      {
        heading: '4. Limitation of Liability',
        body: 'In no event shall Tiscolly Productions, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.',
      },
    ],
  },
  notFound: {
    eyebrow: 'Error 404',
    code: '404',
    message: "This frame doesn't exist. Head back home or explore our portfolio.",
    homeCta: 'Home',
    portfolioCta: 'Portfolio',
  },
  social: {
    instagram: 'Instagram',
    youtube: 'YouTube',
    tiktok: 'TikTok',
    behance: 'Behance',
    linkedin: 'LinkedIn',
  },
  projects: {
    'come-stai-eduardo-de-felice': {
      description:
        "Set against the nostalgic backdrop of the early 2000s, the music video for 'Come stai' guides the track through an intimate visual journey woven from evocative places, subtle gestures, and period details. Rather than revealing everything at once, the narrative unfolds piece by piece, inviting the viewer to gradually uncover the unspoken story and emotional bond between its protagonists.",
      premiere: '25 NOVEMBER 2026',
      genre: 'NARRATIVE AND VIDEOCLIP',
    },
    'vocali-visuals-walo': {
      description:
        "An intimate and unfiltered visual exploration of desire, vulnerability, and modern relationships. Translated from the raw honesty of late-night voice notes, the visualizer captures the visceral nuances of human connection and attraction, wrapping Walo's explicit storytelling in hypnotic, atmospheric imagery.",
      premiere: '26 JUNE 2026',
      genre: 'VISUALS RAP',
    },
    'lacrimosa-unplugged-edition-walo': {
      description:
        "An intimate and raw studio performance of 'Lacrimosa', stripped down to its unplugged essence. Leonardo's emotional journey and spiritual rebirth are laid bare in this acoustic version, where the haunting melodies and powerful lyrics transform pain into pure, unfiltered art, capturing the soulful depth of his new identity as Walo.",
      premiere: '29 MAY 2026',
      genre: 'VIDEOCLIP',
    },
    'lacrimosa-walo': {
      description:
        "Leonardo, shattered by a violent family reality and his own inner emptiness, hits rock bottom during a night of excess and delusions in Rome. Through a painful confrontation with himself and the power of music, he manages to fight back, driving out his mother's aggressor and transforming his pain into art. The conflict resolves in a liberating embrace, marking his spiritual rebirth and the birth of his new identity as Walo.",
      premiere: '16 MARCH 2026',
      genre: 'VIDEOCLIP AND EMOTIONAL',
    },
    'leuphorie-dune-rose': {
      description:
        'A creative collaboration exploring the delicate essence of beauty and emotion through visual storytelling.',
      premiere: '20 DECEMBER 2025',
      genre: 'ADS AND EMOTIONAL',
      actors: ['IED STUDENTS'],
    },
    'il-piu-silenzioso-spec-ad-folletto': {
      description:
        'When the unexpected strikes, Folletto solves. Silent, precise, invisible.\nA silent gesture, almost invisible.\nA moment of chaos, resolved with elegance.\nThe power of Folletto technology, which transforms an unexpected event into an impeccable solution.\nDiscretion, efficiency, simplicity.',
      premiere: 'MAY 5, 2025',
      genre: 'ADS AND COMEDY',
    },
    'debonart-grand-hotel-telese': {
      description:
        'From the vibrant, disruptive energy of Debonart to the storied, sophisticated elegance of Grand Hotel Telese. Two iconic brands, two completely different souls, both brought to life through tailor-made design and a passion for storytelling.',
      premiere: '15 JULY 2023',
      genre: 'HOTELS SOCIAL POSTS',
    },
    'ss-25-alessandro-enriquez': {
      description:
        'A feast for the eyes. 🍋✨ We’ve captured the soul of Alessandro Enriquez’s Summer 2025 collection—a vibrant celebration of love, colors, and Mediterranean sun. From bold graphic prints to that signature pop elegance, this shooting is a visual love letter to the Italian summer. Get ready to wear the joy.',
      premiere: '28 OCTOBER 2025',
      genre: 'FASHION SHOOTING',
    },
    'the-clock': {
      description:
        "In a city that never stops, one lonely doorman sees what everyone else misses. Agatha, Teodoro, and Antonio aren't just residents—they are living heartbeats. Through their unique watches that pulse with emotion and personality, our silent observer discovers that time isn't just measured in minutes, but in feelings. A story about the invisible gears that connect us all.",
      premiere: '28 FEBRUARY 2024',
      genre: 'MOTION AND PSYCHOLOGICAL',
    },
    'quattro-inverni-ariete-fan-videoclip': {
      description:
        '"Quattro Inverni" by Ariete is about a broken relationship and struggle to communicate. Winter is used as a metaphor for loneliness and emotional pain. Ariete expresses waiting, feeling misunderstood, and emotional distance, all wrapped in a melancholic sound.',
      premiere: 'MAY 13, 2024',
      genre: 'VIDEOCLIP, EMOTIONAL',
    },
    'fuil-the-artisan': {
      description:
        'From the historic alleys of Naples’ Borgo Orefici to the global stage. Follow a master craftsman as he defies the era of mass production, blending centuries-old traditions with cutting-edge design. By mastering the art of TikTok, he’s not just making jewelry—he’s sparking a global revolution, one viral masterpiece at a time.',
      premiere: '15 JULY 2023',
      genre: 'DOCUMENTARY AND NEAPOLITAN LIFE',
    },
    'il-trionfo-non-ha-sensi': {
      description:
        'Alessandro Coppola is a model on a mission. Born deaf and diagnosed at 16 with Usher Syndrome—a rare condition leading to blindness—Alessandro is in a race against time. But instead of slowing down, he’s stepping into the spotlight. From high-fashion shoots to inspiring the next generation in schools, this is the story of a dream that refuses to fade into the dark.',
      premiere: '15 APRIL 2023',
      genre: 'MOCKUMENTARY AND EMOTIONAL',
    },
    'fan-tutti-pazzi-per-cinema-e-serie': {
      description:
        'What does it really mean to be a fan? "FAN. Tutti pazzi per cinema e serie" dives deep into the heart of movie and TV show obsessions. A docu-series that goes beyond the screen to capture the passion, the community, and the stories of those who live for their favorite characters. Produced in collaboration with IED Roma and Ottoemezzo Movie Factory.',
      premiere: '29 SEPTEMBER 2025',
      genre: 'DOCUMENTARY AND COMEDY',
    },
    'futuroroma-blue-jeans': {
      description:
        'More than just a garment, a symbol of identity. "Blue Jeans" explores the evolution of denim—from workwear to a metaphor for freedom and resistance. Watch as dancers deconstruct tradition in an immersive space where every move generates live visuals and sound. A multisensory journey into the heart of social transformation.',
      premiere: '8 MAY 2025',
      genre: 'EVENT AND DANCE',
    },
    'wake-up-now': {
      description:
        "Wake Up Now isn't just a name—it's a call to action. An invitation to wake up, connect, and transform your life. It's a space where people find inspiration, support, and fresh perspectives through motivational events and moments of personal growth.",
      premiere: '15 APRIL 2025',
      genre: 'MOTIVATIONAL EVENTS',
    },
  },
};
