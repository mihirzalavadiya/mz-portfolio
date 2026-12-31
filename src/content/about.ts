// About Section Types and Content
type DeveloperCardConfig = {
  name: string;
  role: string;
  location: string;
  status: string;
};

type AboutStat = {
  value: string;
  label: string;
};

type SkillGroup = {
  category: string;
  items: string[];
};

type AboutSectionContent = {
  sectionTitle: string;
  headline: string;
  description: string[];
  techStackTitle: string;
  skills: string[];
  skillGroups: SkillGroup[];
  devCard: DeveloperCardConfig;
  stats: AboutStat[];
};

export const ABOUT_CONTENT: AboutSectionContent = {
  sectionTitle: 'About Me',
  headline: 'Transforming concepts into seamless user experiences.',
  description: [
    "I'm a passionate Frontend Developer based in Bangalore, specializing in modern web applications built with the latest technologies. My focus is clean, efficient code paired with intuitive, accessible interfaces.",
    "When I'm not coding, you'll find me exploring new tech trends or sharpening my problem-solving through side projects.",
  ],
  techStackTitle: 'tech stack',
  skills: [
    'Next.js',
    'React',
    'TypeScript',
    'JavaScript',
    'Tailwind CSS',
    'SCSS',
    'Node.js',
    'Java / Spring Boot',
    'PostgreSQL',
    'Redux',
    'Framer Motion',
    'Git',
  ],
  skillGroups: [
    {
      category: 'Frontend',
      items: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'SCSS'],
    },
    {
      category: 'Backend & Data',
      items: ['Node.js', 'Java / Spring Boot', 'PostgreSQL'],
    },
    {
      category: 'State, Motion & Tools',
      items: ['Redux', 'Framer Motion', 'Git'],
    },
  ],
  devCard: {
    name: 'Mihir Zalavadiya',
    role: 'Full-Stack Engineer',
    location: 'Bangalore',
    status: 'Building awesome',
  },
  stats: [
    { value: '12+', label: 'Technologies across the modern stack' },
    { value: '80%', label: 'Faster KYC onboarding at Kristal.AI' },
  ],
};
