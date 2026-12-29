export type ProjectCategory = 'FILM' | 'EDITING AND MOTION' | 'GRAPHICS' | 'PHOTO';

export interface Project {
  id: number;
  slug: string;
  title: string;
  description: string;
  image: string;
  premiere: string;
  director: string;
  music: string;
  genre: string;
  actors: string[];
  category: ProjectCategory;
  videoUrl: string;
  stills?: string[];
}

export const PORTFOLIO_FILTERS: ReadonlyArray<{
  key: string;
  label: string;
  category: ProjectCategory | null;
}> = [
  { key: 'all', label: 'All', category: null },
  { key: 'film', label: 'Film', category: 'FILM' },
  { key: 'editing-and-motion', label: 'Editing and Motion', category: 'EDITING AND MOTION' },
  { key: 'graphics', label: 'Graphics', category: 'GRAPHICS' },
  { key: 'photo', label: 'Photo', category: 'PHOTO' },
];

export const PROJECTS: Project[] = [
  {
    id: 17,
    slug: "come-stai-eduardo-de-felice",
    title: "Come stai - Eduardo De Felice",
    description: "Set against the nostalgic backdrop of the early 2000s, the music video for 'Come stai' guides the track through an intimate visual journey woven from evocative places, subtle gestures, and period details. Rather than revealing everything at once, the narrative unfolds piece by piece, inviting the viewer to gradually uncover the unspoken story and emotional bond between its protagonists.",
    image: "https://i.ytimg.com/vi/L9pCMJG8LCg/maxresdefault.jpg",
    premiere: "25 NOVEMBER 2026",
    director: "OLLY",
    music: "TISCOLLYPRODUCTIONS\nSTRINGE",
    genre: "NARRATIVE AND VIDEOCLIP",
    actors: [],
    category: "FILM",
    videoUrl: "https://www.youtube.com/watch?v=L9pCMJG8LCg",
    stills: []
  },
  {
    id: 16,
    slug: "vocali-visuals-walo",
    title: "Vocali (Visuals) - Walo",
    description: "An intimate and unfiltered visual exploration of desire, vulnerability, and modern relationships. Translated from the raw honesty of late-night voice notes, the visualizer captures the visceral nuances of human connection and attraction, wrapping Walo's explicit storytelling in hypnotic, atmospheric imagery.",
    image: "https://i.postimg.cc/kGJyjtrP/Timeline-2-01-03-19-08.jpg",
    premiere: "26 JUNE 2026",
    director: "OLLY",
    music: "TISCOLLYPRODUCTIONS\nSTRINGE",
    genre: "VISUALS RAP",
    actors: [],
    category: "FILM",
    videoUrl: "https://www.youtube.com/watch?v=lMR1HhEvk8Y",
    stills: []
  },
  {
    id: 15,
    slug: "lacrimosa-unplugged-edition-walo",
    title: "Lacrimosa (Unplugged edition) - Walo",
    description: "An intimate and raw studio performance of 'Lacrimosa', stripped down to its unplugged essence. Leonardo's emotional journey and spiritual rebirth are laid bare in this acoustic version, where the haunting melodies and powerful lyrics transform pain into pure, unfiltered art, capturing the soulful depth of his new identity as Walo.",
    image: "https://i.postimg.cc/t4F31dkK/Screenshot-2026-06-20-alle-00-22-51.png",
    premiere: "29 MAY 2026",
    director: "OLLY",
    music: "TISCOLLYPRODUCTIONS\nSTRINGE",
    genre: "VIDEOCLIP",
    actors: [],
    category: "FILM",
    videoUrl: "https://www.youtube.com/watch?v=13Sg724dwlY",
    stills: []
  },
  {
    id: 1,
    slug: "lacrimosa-walo",
    title: "Lacrimosa - Walo",
    description: "Leonardo, shattered by a violent family reality and his own inner emptiness, hits rock bottom during a night of excess and delusions in Rome. Through a painful confrontation with himself and the power of music, he manages to fight back, driving out his mother's aggressor and transforming his pain into art. The conflict resolves in a liberating embrace, marking his spiritual rebirth and the birth of his new identity as Walo.",
    image: "https://i.postimg.cc/k5z1HtF7/WALO-28.jpg",
    premiere: "16 MARCH 2026",
    director: "OLLY",
    music: "TISCOLLYPRODUCTIONS\nSTRINGE\nARDENTEMENTE (PHOTOS)",
    genre: "VIDEOCLIP AND EMOTIONAL",
    actors: [],
    category: "FILM",
    videoUrl: "https://www.youtube.com/embed/AT_6074UM3Y?si=gC2g9uUN0x3WZy5q",
    stills: []
  },
  {
    id: 2,
    slug: "leuphorie-dune-rose",
    title: "L'euphorie d'une rose",
    description: "A creative collaboration exploring the delicate essence of beauty and emotion through visual storytelling.",
    image: "https://i.postimg.cc/CMN5HC4M/Screenshot-2026-03-09-alle-18-37-45.png",
    premiere: "20 DECEMBER 2025",
    director: "OLLY",
    music: "IED\nBALLOON MUSEUM\nTISCOLLYPRODUCTIONS\nSTRINGE",
    genre: "ADS AND EMOTIONAL",
    actors: ["IED STUDENTS"],
    category: "FILM",
    videoUrl: "https://www.youtube.com/watch?v=0zO5BSrg864",
    stills: []
  },
  {
    id: 4,
    slug: "il-piu-silenzioso-spec-ad-folletto",
    title: "Il più silenzioso - Spec Ad Folletto",
    description: "When the unexpected strikes, Folletto solves. Silent, precise, invisible.\nA silent gesture, almost invisible.\nA moment of chaos, resolved with elegance.\nThe power of Folletto technology, which transforms an unexpected event into an impeccable solution.\nDiscretion, efficiency, simplicity.",
    image: "https://i.postimg.cc/gjmtdFvX/Timeline-2-01-01-24-21.jpg",
    premiere: "MAY 5, 2025",
    director: "OLLY",
    music: "TISCOLLYPRODUCTIONS\nSTRINGE\nIED",
    genre: "ADS AND COMEDY",
    actors: [],
    category: "FILM",
    videoUrl: "https://www.youtube.com/watch?v=0QFIwoPNTJ0",
    stills: []
  },
  {
    id: 5,
    slug: "debonart-grand-hotel-telese",
    title: "DEBONART & GRAND HOTEL TELESE",
    description: "From the vibrant, disruptive energy of Debonart to the storied, sophisticated elegance of Grand Hotel Telese. Two iconic brands, two completely different souls, both brought to life through tailor-made design and a passion for storytelling.",
    image: "https://i.postimg.cc/CKdW6q0L/Screenshot-2026-03-11-alle-18-49-13.png",
    premiere: "15 JULY 2023",
    director: "OLLY",
    music: "TISCOLLYPRODUCTIONS",
    genre: "HOTELS SOCIAL POSTS",
    actors: [],
    category: "GRAPHICS",
    videoUrl: "https://www.behance.net/gallery/227109919/Debonart-Grand-Hotel-Telese-Graphic-Design-SMM",
    stills: []
  },
  {
    id: 6,
    slug: "ss-25-alessandro-enriquez",
    title: "SS 25 Alessandro Enriquez",
    description: "A feast for the eyes. 🍋✨ We’ve captured the soul of Alessandro Enriquez’s Summer 2025 collection—a vibrant celebration of love, colors, and Mediterranean sun. From bold graphic prints to that signature pop elegance, this shooting is a visual love letter to the Italian summer. Get ready to wear the joy.",
    image: "https://i.postimg.cc/fW00Q2Cf/P1200737.jpg",
    premiere: "28 OCTOBER 2025",
    director: "OLLY",
    music: "GRAVINA IN DANZA\nALESSANDRO ENRIQUEZ",
    genre: "FASHION SHOOTING",
    actors: [],
    category: "PHOTO",
    videoUrl: "https://www.behance.net/gallery/237539953/SS25-Alessandro-Enriquez-x-Gravina-in-Danza",
    stills: []
  },
  {
    id: 14,
    slug: "the-clock",
    title: "THE CLOCK",
    description: "In a city that never stops, one lonely doorman sees what everyone else misses. Agatha, Teodoro, and Antonio aren't just residents—they are living heartbeats. Through their unique watches that pulse with emotion and personality, our silent observer discovers that time isn't just measured in minutes, but in feelings. A story about the invisible gears that connect us all.",
    image: "https://i.postimg.cc/25FBMV7t/Screenshot-2026-03-11-alle-18-54-13.png",
    premiere: "28 FEBRUARY 2024",
    director: "OLLY",
    music: "IED\nTISCOLLYPRODUCTIONS",
    genre: "MOTION AND PSYCHOLOGICAL",
    actors: [],
    category: "FILM",
    videoUrl: "https://www.youtube.com/watch?v=o2TfunLwsxE",
    stills: []
  },
  {
    id: 7,
    slug: "quattro-inverni-ariete-fan-videoclip",
    title: "QUATTRO INVERNI - ARIETE\nFAN VIDEOCLIP",
    description: "\"Quattro Inverni\" by Ariete is about a broken relationship and struggle to communicate. Winter is used as a metaphor for loneliness and emotional pain. Ariete expresses waiting, feeling misunderstood, and emotional distance, all wrapped in a melancholic sound.",
    image: "https://i.postimg.cc/T117hjHH/Screenshot-2026-03-11-alle-16-47-37.png",
    premiere: "MAY 13, 2024",
    director: "OLLY",
    music: "IED\nTISCOLLYPRODUCTIONS",
    genre: "VIDEOCLIP, EMOTIONAL",
    actors: [],
    category: "FILM",
    videoUrl: "https://www.youtube.com/watch?v=cQkpyEyWFn4",
    stills: []
  },
  {
    id: 8,
    slug: "fuil-the-artisan",
    title: "FUIL : THE ARTISAN",
    description: "From the historic alleys of Naples’ Borgo Orefici to the global stage. Follow a master craftsman as he defies the era of mass production, blending centuries-old traditions with cutting-edge design. By mastering the art of TikTok, he’s not just making jewelry—he’s sparking a global revolution, one viral masterpiece at a time.",
    image: "https://i.postimg.cc/LsMmfhSQ/Screenshot-2026-03-11-alle-16-55-06.png",
    premiere: "15 JULY 2023",
    director: "OLLY",
    music: "IED\nTISCOLLYPRODUCTIONS",
    genre: "DOCUMENTARY AND NEAPOLITAN LIFE",
    actors: [],
    category: "FILM",
    videoUrl: "https://www.youtube.com/watch?v=8x6y4tBF2Vo",
    stills: []
  },
  {
    id: 9,
    slug: "il-trionfo-non-ha-sensi",
    title: "IL TRIONFO NON HA SENSI",
    description: "Alessandro Coppola is a model on a mission. Born deaf and diagnosed at 16 with Usher Syndrome—a rare condition leading to blindness—Alessandro is in a race against time. But instead of slowing down, he’s stepping into the spotlight. From high-fashion shoots to inspiring the next generation in schools, this is the story of a dream that refuses to fade into the dark.",
    image: "https://i.postimg.cc/BZ8Zdrmc/Screenshot-2026-03-11-alle-17-00-43.png",
    premiere: "15 APRIL 2023",
    director: "OLLY",
    music: "IED\nTISCOLLYPRODUCTIONS\nSTRINGE",
    genre: "MOCKUMENTARY AND EMOTIONAL",
    actors: [],
    category: "FILM",
    videoUrl: "https://www.youtube.com/watch?v=jf5v1t1B3U0",
    stills: []
  },
  {
    id: 11,
    slug: "fan-tutti-pazzi-per-cinema-e-serie",
    title: "FAN - TUTTI PAZZI PER CINEMA E SERIE",
    description: "What does it really mean to be a fan? \"FAN. Tutti pazzi per cinema e serie\" dives deep into the heart of movie and TV show obsessions. A docu-series that goes beyond the screen to capture the passion, the community, and the stories of those who live for their favorite characters. Produced in collaboration with IED Roma and Ottoemezzo Movie Factory.",
    image: "https://i.postimg.cc/s29KfHKP/Screenshot-2026-03-11-alle-17-18-42.png",
    premiere: "29 SEPTEMBER 2025",
    director: "CLAUDIO PORTUESI",
    music: "IED\nOTTOEMEZZO MOVIE FACTORY",
    genre: "DOCUMENTARY AND COMEDY",
    actors: [],
    category: "EDITING AND MOTION",
    videoUrl: "https://www.behance.net/gallery/236126557/FAN-TUTTI-PAZZI-PER-CINEMA-E-SERIE",
    stills: []
  },
  {
    id: 12,
    slug: "futuroroma-blue-jeans",
    title: "FUTUROROMA - BLUE JEANS",
    description: "More than just a garment, a symbol of identity. \"Blue Jeans\" explores the evolution of denim—from workwear to a metaphor for freedom and resistance. Watch as dancers deconstruct tradition in an immersive space where every move generates live visuals and sound. A multisensory journey into the heart of social transformation.",
    image: "https://i.postimg.cc/bdc2tpwg/futuro-roma-festival-danza-cultura-arte-contemporanea-matrice-n-programmma-wom-international-dance-t.jpg",
    premiere: "8 MAY 2025",
    director: "ALESSIA GATTA",
    music: "IED\nFUTUROROMA",
    genre: "EVENT AND DANCE",
    actors: [],
    category: "EDITING AND MOTION",
    videoUrl: "https://www.behance.net/gallery/227168497/GraphicsMotionVj-set-Blue-jeans-(Futuroroma)",
    stills: []
  },
  {
    id: 13,
    slug: "wake-up-now",
    title: "WAKE UP NOW",
    description: "Wake Up Now isn't just a name—it's a call to action. An invitation to wake up, connect, and transform your life. It's a space where people find inspiration, support, and fresh perspectives through motivational events and moments of personal growth.",
    image: "https://i.postimg.cc/85GpMcRL/fdbc11226932243-683706815381b.webp",
    premiere: "15 APRIL 2025",
    director: "OLLY",
    music: "TISCOLLYPRODUCTIONS",
    genre: "MOTIVATIONAL EVENTS",
    actors: [],
    category: "GRAPHICS",
    videoUrl: "https://www.behance.net/gallery/226932243/Rebrand-Guide-Wakeupnow",
    stills: []
  }
];

export function getProjectYear(premiere: string): string {
  return premiere.match(/\b(19|20)\d{2}\b/)?.[0] ?? '';
}

export function getProjectPlainTitle(title: string): string {
  return title.replace(/\s*\n\s*/g, ' ').trim();
}

export function getDirectorLabel(project: Project): string {
  if (project.title === 'THE CLOCK') return 'DIRECTOR & MOTION DESIGNER';
  if (project.category === 'GRAPHICS') return 'GRAPHIC DESIGNER';
  if (project.category === 'PHOTO') return 'PHOTOGRAPHER';
  return 'DIRECTOR';
}

export function getYouTubeVideoId(url: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

    if (
      host === 'youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'youtube-nocookie.com'
    ) {
      if (parsed.pathname.startsWith('/embed/')) {
        const id = parsed.pathname.split('/embed/')[1]?.split('/')[0];
        return id || null;
      }
      const v = parsed.searchParams.get('v');
      if (v) return v;
    }

    if (host === 'youtu.be') {
      const id = parsed.pathname.slice(1).split('/')[0];
      return id || null;
    }
  } catch {
    const embedMatch = url.match(/youtube(?:-nocookie)?\.com\/embed\/([^?&/]+)/i);
    if (embedMatch?.[1]) return embedMatch[1];
    const watchMatch = url.match(/[?&]v=([^?&/]+)/i);
    if (watchMatch?.[1]) return watchMatch[1];
  }
  return null;
}

export function isBehanceUrl(url: string): boolean {
  if (!url) return false;
  try {
    return new URL(url).hostname.replace(/^www\./, '').toLowerCase().includes('behance.net');
  } catch {
    return /behance\.net/i.test(url);
  }
}

export function getMetaDescription(description: string, maxLength = 155): string {
  const singleLine = description.replace(/\s+/g, ' ').trim();
  if (singleLine.length <= maxLength) return singleLine;
  const trimmed = singleLine.slice(0, maxLength - 3);
  const lastSpace = trimmed.lastIndexOf(' ');
  return `${lastSpace > 80 ? trimmed.slice(0, lastSpace) : trimmed}...`;
}
