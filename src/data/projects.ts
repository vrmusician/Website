export type ProjectCategory = 'All' | 'Virtual Worlds' | 'Music Tools' | 'AI Companions';

export type PlatformId = 'mobile' | 'pc' | 'vr';

export interface ProjectSplitLink {
  label: string;
  ctaLabel: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  status: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  url: string;
  ctaLabel: string;
  primaryLabel?: string;
  secondaryLink?: ProjectSplitLink;
  platforms: PlatformId[];
  platformNote?: string;
  image: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  icon: 'world' | 'companion' | 'radio';
}

export const APP_VERSION = 'v1.31';

export const SITE_LINKS = {
  altspace: 'https://altvr.app/',
  vradio: 'https://vrmusician.freepage.cc/VRadio/',
  theYard: 'https://vrmusician.freepage.cc/TheYard/',
  tuneher: 'https://tuneher.ai.studio',
  tunehim: 'https://tunehim.ai.studio',
  tutorialWatch: 'https://www.youtube.com/watch?v=eZFR64CkhTk',
  tutorialEmbed: 'https://www.youtube.com/embed/eZFR64CkhTk?autoplay=1&rel=0',
} as const;

export const HERO_MEDIA = {
  image: '/assets/aistudio/c6bfa5e9-a270-498b-b425-0313ccd3a86e_487adb23.webp',
  alt: 'VR_Musician avatar singing at a microphone and playing acoustic guitar on a virtual stage',
} as const;

export const TUTORIAL_DATA = {
  title: 'How to create a world in Altspace without Unity',
  kicker: 'Video guide · AltspaceVR',
  description:
    'A practical walkthrough showing how to shape, stage, and publish a virtual space in AltspaceVR directly—without needing to set up Unity first.',
  watchUrl: SITE_LINKS.tutorialWatch,
  embedUrl: SITE_LINKS.tutorialEmbed,
  image: '/src/assets/images/tutorial_altspace_world_1797974100069.jpg',
  imageAlt: 'Architectural preview of an open-air virtual amphitheater transitioning from wireframe to finished timber and concrete',
  highlights: [
    'Step-by-step world layout workflow',
    'No Unity installation or SDK setup required',
    'Designed for musicians and first-time builders',
  ],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'the-yard',
    title: 'The Yard',
    category: 'Virtual Worlds',
    status: 'Preview',
    shortDescription:
      'Step into a preview of The Yard, a virtual world in progress. Come see what’s taking shape.',
    fullDescription:
      'The Yard is an evolving outdoor virtual gathering place designed for casual hangouts and live music sessions. Explore the preview directly in your browser or headset as layouts, staging, and atmosphere continue to take shape.',
    highlights: [
      'Open-air courtyard stage designed for social music',
      'Live browser and headset preview experience',
      'Ongoing environment and lighting refinements',
    ],
    url: SITE_LINKS.theYard,
    ctaLabel: 'See The Yard preview',
    platforms: ['mobile', 'pc', 'vr'],
    image: '/assets/aistudio/527a6e50-7344-4339-819f-e6a28ae7f26b_393ddce0.webp',
    imageAlt: 'The Yard virtual stage artwork featuring VR_Musician avatar with acoustic and electric guitars',
    imageFit: 'cover',
    icon: 'world',
  },
  {
    id: 'tuneher',
    title: 'TuneHer / TuneHim',
    category: 'AI Companions',
    status: 'Explore',
    shortDescription:
      'AI companions designed to connect, chat, and keep you company. Click the left side for TuneHer or the right side for TuneHim.',
    fullDescription:
      'TuneHer and TuneHim explore warm, natural conversation and presence—built to keep you company while you work, unwind, or explore creative ideas. Click the TuneHer side to visit tuneher.ai.studio, or the TuneHim side to visit tunehim.ai.studio. Coming soon to VR!',
    highlights: [
      'Two conversational companions built for everyday connection',
      'Click left side for TuneHer or right side for TuneHim',
      'Virtual reality integration currently in development',
    ],
    url: SITE_LINKS.tuneher,
    ctaLabel: 'Visit TuneHer',
    primaryLabel: 'TuneHer',
    secondaryLink: {
      label: 'TuneHim',
      ctaLabel: 'Visit TuneHim',
      url: SITE_LINKS.tunehim,
    },
    platforms: ['mobile', 'pc'],
    platformNote: 'VR coming soon',
    image: '/assets/aistudio/TuneDuo_3c688bde.jpg',
    imageAlt: 'Split artwork for TuneHer on the left and TuneHim on the right separated by a diagonal glowing divider',
    imageFit: 'cover',
    icon: 'companion',
  },
  {
    id: 'vradio',
    title: 'VRadio',
    category: 'Music Tools',
    status: 'Available',
    shortDescription:
      'A radio experience for virtual spaces. Tune in and bring music along for the ride.',
    fullDescription:
      'VRadio brings curated listening into AltspaceVR and beyond. Built to be lightweight and effortless to open alongside any hangout or creative session, it runs cleanly across phone, desktop, and VR headsets.',
    highlights: [
      'Purpose-built audio stream tuner for virtual worlds',
      'Works seamlessly across mobile, PC, and VR browsers',
      'Clean, low-distraction playback interface',
    ],
    url: SITE_LINKS.vradio,
    ctaLabel: 'Visit VRadio',
    platforms: ['mobile', 'pc', 'vr'],
    image: '/assets/aistudio/Screenshot_2026-12-22_153417_6bf0c760.png',
    imageAlt: 'VRadio app interface displaying live station tuning, favorites playlist, volume control, and playback buttons',
    imageFit: 'contain',
    icon: 'radio',
  },
];

export const PLATFORM_META: Record<PlatformId, { label: string; title: string }> = {
  mobile: { label: 'Mobile', title: 'Works on cellphone' },
  pc: { label: 'PC', title: 'Works on PC' },
  vr: { label: 'VR', title: 'Works in VR' },
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Virtual Worlds',
  'Music Tools',
  'AI Companions',
];
