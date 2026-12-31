export interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  period: string;
  description: string[];
}

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    company: 'Kristal.AI',
    role: 'Frontend Engineer',
    location: 'Bangalore',
    period: 'May 2022 - Present',
    description: [
      'RM Engagement Dashboard — Sole frontend author (Next.js, React, Ant Design, Redux) of a 5-view dashboard with optimistic UI, debounced search, server-side pagination, and async exports to boost RM productivity and conversion.',
      'Bulk Product Creation Wizard — Shipped a five-step CSV wizard (Next.js, Ant Design) with drag-and-drop upload, per-row validation, whitelist matrices, and Spring Boot ingestion for 3 instrument types, replacing manual one-by-one setup.',
      'KYC Information System — Built responsive Next.js onboarding (docs, video liveness, validations) and contributed to the Spring Boot KYC service integrating 8 verification providers — speeding up onboarding by up to 80%.',
      'IO Report System — Built the full-stack PDF engine (Puppeteer + React + Spring Boot) rendering pixel-accurate statements, contract notes, welcome letters, and tax reports.',
      'Internal Landing-Page Builder — Revamped internal tooling so teams launch custom landing pages without engineering dependency, increasing adoption and speed.',
      'Platform & Performance — Upgraded to the latest Next.js, added a shared-component submodule architecture across repos, and set up a global CDN for SCSS/images to improve load times.',
      'Webflow Marketing Sites — Delivered responsive marketing sites with custom animations and interactions across devices.',
      'Backend Modules (Spring Boot, PostgreSQL) — Built bulk Excel ticker mapping ingestion and CP Share Management modules (categories, fees, exceptions, history) across PostgreSQL schemas.',
      'FX-Buffer Order Validation — Automated real-time cash checks, 0.5% FX buffer, multi-currency balances, and Slack alerts for Allfunds trades — ensuring zero manual intervention.',
    ],
  },
  {
    company: 'Kristal.AI',
    role: 'Frontend Engineer Intern',
    location: 'Bangalore',
    period: 'Jan 2022 - Apr 2022',
    description: [
      'Led the migration of key modules from Angular to Next.js, improving performance and maintainability.',
      'Contributed to core product portal workflows, enhancing user efficiency and experience.',
      'Developed responsive and modular UI components using Next.js, SCSS, and Redux (with Saga Middleware).',
    ],
  },
];
