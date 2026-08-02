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
      'Relationship Manager (RM) Engagement Dashboard — Sole frontend author of an RM engagement platform (Next.js, React, AntDesign, Redux): a five-view dashboard to track client interactions, view investment journeys, log actions, and prioritize high-intent clients significantly improving RM productivity and conversion. Engineered optimistic UI, debounced search, server-side pagination, and asynchronous report exports.',
      'Bulk Product (Kristal) Creation Wizard (UI + Backend) — Designed and shipped a four-step bulk-creation wizard (Next.js, React, Ant Design) that replaced manual one-by-one setup drag-and-drop CSV upload, dry-run validation with per-row review, whitelist matrices, and resumable server-persisted drafts backed by a Spring Boot ingestion service I built supporting three instrument types.',
      'KYC Information System (UI + Backend) — Designed and built a fully responsive KYC/onboarding UI in Next.js document uploads, in-person and video liveness verification, and automated validations and contributed to the Java/Spring Boot KYC platform integrating 8 verification providers, reducing manual onboarding errors and improving onboarding speed by up to 80%.',
      'IO Report (Investment Reporting) (UI + Backend) — Built both the UI and backend of the IO Report system: a Puppeteer-based server-side service that renders React pages into pixel-accurate client PDF reports statements, contract notes, welcome letters, and tax reports powered by a Java/Spring Boot data-assembly backend.',
      'Internal UI Tooling / Landing-Page Builder — Revamped internal UI tooling that lets teams build custom landing pages without engineering dependency, increasing adoption and team productivity.',
      'Platform, Performance & Reusability — Upgraded the entire codebase to the latest Next.js, introduced a GitHub-submodule + shared-component architecture across repositories for reusability, and configured a global CDN for SCSS and image assets improving page load times and worldwide delivery.',
      'Marketing Websites (Webflow) — Built high-quality marketing websites in Webflow with custom animations, interactions, and fully cross-device responsive behavior.',
      'Backend Modules (Java + Spring Boot, PostgreSQL) — Developed bulk Excel ingestion to update ticker mappings and detect missing tickers for new Kristals, and engineered the CP Share Management modules product categories, fee levels, exceptions, and history tracking across multiple PostgreSQL schemas.',
      'FX-Buffer Order Validation — Implemented an intelligent FX-buffer order validation system for Allfunds trades: real-time cash checks, automated 0.5% buffer application, currency-wise balance handling, and smart Slack alerts ensuring accurate order placement, smoother settlements, and zero manual intervention.',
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
