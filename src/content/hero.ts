import { PROJECTS_DATA } from './projects';

export type HeroStat = {
  value: string;
  accent: string;
  label: string;
};

type HeroContent = {
  badge: string;
  headline: {
    pre: string;
    highlight: string;
    post: string;
  };
  subtitle: string;
  stats: HeroStat[];
};

export const HERO_CONTENT: HeroContent = {
  badge: 'Available for Work',
  headline: {
    pre: 'Frontend engineer crafting ',
    highlight: 'premium',
    post: ' web experiences.',
  },
  subtitle:
    "Hi, I'm Mihir — I build pixel-perfect, accessible, and performant interfaces with React & Next.js. Currently shaping fintech products at Kristal.AI, Bangalore.",
  stats: [
    { value: '4', accent: '+', label: 'Years building' },
    { value: String(PROJECTS_DATA.length), accent: '', label: 'Shipped projects' },
    { value: '25', accent: '%', label: 'Engagement lift' },
  ],
};
