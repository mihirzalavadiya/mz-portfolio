export interface CaseStudy {
  problem: string;
  built: string;
  challenge: string;
  result: string;
}

export interface ProjectItem {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  techStack: string[];
  liveUrl: string;
  liveLabel?: string;
  githubUrl: string;
  keyFeatures: string[];
  overview: string;
  caseStudy?: CaseStudy;
  gallery?: string[];
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 10,
    title: 'Bulk Kristal Upload',
    category: 'FinTech',
    description:
      'An internal console for creating investment products in bulk from a CSV — a five-step wizard with real parsing, two-tier validation, per-record review, and whitelist matrices before publish.',
    image: '/projects/bulk_upload.png',
    techStack: ['Next.js', 'React', 'JavaScript', 'CSS Variables', 'Vitest'],
    liveUrl: 'https://bulk-product-upload.vercel.app/',
    githubUrl: 'https://github.com/mihirzalavadiya/bulk-product-upload',
    keyFeatures: [
      'Five-step wizard: upload → review → documents → whitelist → publish',
      'Real CSV parsing (quoted fields, embedded commas/newlines, CRLF, BOM)',
      'Two-tier validation — file-level rejects and per-row error/warning tiles',
      'Per-product-type templates & allowed-values sheets with worked examples',
      'Country × entity whitelist matrices and partner-code channels',
      'No-flash light/dark theme with OS-aware switching',
      'Fully accessible — focus rings, live-region announcements, reduced-motion',
    ],
    overview:
      'Bulk Kristal Upload is an internal console that lets operations teams create investment products (Bonds, Managed Funds, Direct Funds) in bulk from a single CSV. It runs a real parsing-and-validation pipeline — handling quoted fields, embedded commas, CRLF and BOM — and enforces two tiers of checks (file-level and row-level) so a bad file is rejected before anything is imported. Every non-error record must be opened and marked reviewed before publishing. Built in Next.js with a theme-agnostic component layer, a no-flash light/dark switch, and 78 tests covering the parser, validator, CSV output, and a full wizard walkthrough.',
    caseStudy: {
      problem:
        'Operations teams had to create investment products one by one manually, making bulk launches slow and error-prone.',
      built:
        'A five-step Next.js wizard (upload, review, documents, whitelist, publish) with downloadable templates, per-record review gates, and country × entity whitelist matrices.',
      challenge:
        'Real-world CSVs contain quoted fields, embedded commas, newlines, CRLF endings, and BOM markers. Solved with a custom two-tier parsing and validation pipeline that rejects malformed files before import.',
      result:
        'Covered by 78 Vitest tests across the parser, validator, CSV output, and full wizard flow, with zero unreviewed records allowed to publish.',
    },
    gallery: [
      '/projects/bulk_upload_1.png',
      '/projects/bulk_upload_2.png',
      '/projects/bulk_upload_3.png',
      '/projects/bulk_upload_4.png',
      '/projects/bulk_upload_5.png',
      '/projects/bulk_upload_6.png',
      '/projects/bulk_upload_7.png',
    ],
  },
  {
    id: 1,
    title: 'Namaste Tech',
    category: 'Tech',
    description:
      'A learning hub providing solutions to Namaste Dev problems, technical blogs, LeetCode explanations, and frontend project ideas.',
    image: '/projects/namste-tech-home.png',
    techStack: ['Next.js', 'JavaScript', 'Redux', 'CSS', 'Firebase'],
    liveUrl: 'https://namaste-tech.vercel.app/',
    githubUrl: 'https://github.com/mihirzalavadiya/namaste-tech',
    keyFeatures: [
      'Namaste Dev problem solutions',
      'Technical blog posts',
      'LeetCode explanations',
      'Curated frontend project ideas',
    ],
    overview:
      'Namaste Tech was built as a centralized platform for frontend learners to practice, learn, and grow. The project focuses on clean UI, scalable architecture, and performance using Next.js, while organizing educational content in an easy-to-navigate format.',
    gallery: [
      '/projects/namste-tech-listing.png',
      '/projects/namste-tech-search.png',
      '/projects/namste-tech-detail.png',
    ],
  },
  {
    id: 2,
    title: 'ShowFlix GPT',
    category: 'Entertainment',
    description:
      'ShowFlix GPT is an AI-powered movie discovery app that helps users explore trending movies, get personalized recommendations, and find similar titles through intelligent search.',
    image: '/projects/showflix_gpt.png',
    techStack: ['React.js', 'Tailwind CSS', 'Groq AI', 'Firebase'],
    liveUrl: 'https://show-flix-gpt.vercel.app/',
    githubUrl: 'https://github.com/mihirzalavadiya/showflix-gpt',
    keyFeatures: [
      'AI-powered movie search',
      'Personalized movie recommendations',
      'Trending and popular movies listing',
      'Similar movie suggestions',
    ],
    overview:
      'ShowFlix GPT was built to combine modern frontend development with AI-driven experiences. The focus was on creating a fast, intuitive UI using React.js while integrating AI-based search and recommendations to enhance content discovery. The app delivers a smooth and engaging movie browsing experience across devices.',
    gallery: [
      '/projects/showflix_gpt_1.png',
      '/projects/showflix_gpt_2.png',
      '/projects/showflix_gpt_3.png',
    ],
  },
  {
    id: 3,
    title: 'Frontend System Design Playground',
    category: 'Tech',
    description:
      'A browser-based tool that helps developers practice, visualize, and simulate frontend system design the kind of problems asked in interviews at companies like Swiggy, Netflix, Google, Amazon. Instead of drawing boxes on a whiteboard, you build the architecture interactively in the browser.',
    image: '/projects/fsdp.png',
    techStack: [
      'Next.js',
      'TypeScript',
      'Zustand',
      'Tailwind CSS',
      '@dnd-kit',
      'IndexedDB',
      'react-syntax-highlighter',
    ],
    liveUrl: 'https://frontend-system-design-playground.vercel.app/',
    githubUrl:
      'https://github.com/mihirzalavadiya/frontend-system-design-playground',
    keyFeatures: [
      'Visual component tree builder with drag & drop reordering',
      'Props and local state editor for each component',
      'Global state visualizer with auto prop drilling detection',
      'Simulated performance analyzer with score out of 100',
      'Auto-generates real React + TypeScript code from your design',
      'Save designs to IndexedDB, export/import as JSON',
      'Pre-built templates Swiggy, Netflix, Chat App',
    ],

    overview:
      'Frontend System Design Playground is a browser-based tool built for developers who want to go beyond whiteboard diagrams when practicing system design interviews. It lets you interactively define problems with scale metrics, build component hierarchies like React DevTools, map out global and local state, and instantly see performance warnings all in one place. The tool runs entirely in the browser with no backend, uses IndexedDB for persistence, and generates actual usable React + TypeScript code from your architecture. Built to bridge the gap between theory and real frontend thinking.',
    caseStudy: {
      problem:
        'Practicing frontend system design on static whiteboards makes it hard to spot prop drilling, state boundaries, or performance bottlenecks.',
      built:
        'An interactive drag-and-drop component tree builder with Zustand state mapping, prop-drilling detection, simulated scoring, IndexedDB saving, and React + TypeScript code generation.',
      challenge:
        'Keeping complex nested tree reordering, live analysis, and code generation responsive without any backend. Solved with normalized Zustand state, @dnd-kit, and local IndexedDB persistence.',
      result:
        'Developers can design, simulate, export/import JSON, and practice with built-in Swiggy, Netflix, and Chat App templates right in the browser.',
    },
    gallery: [
      '/projects/fsdp_1.png',
      '/projects/fsdp_2.png',
      '/projects/fsdp_3.png',
    ],
  },
  {
    id: 5,
    title: 'ViewTube',
    category: 'Entertainment',
    description:
      'A YouTube-inspired video streaming platform for browsing, searching, and watching trending videos with a clean and responsive UI.',
    image: '/projects/view_tube.png',
    techStack: ['React.js', 'YouTube Data API', 'Tailwind CSS'],
    liveUrl: 'https://view-tube-one.vercel.app/',
    githubUrl: 'https://github.com/mihirzalavadiya/view-tube',
    keyFeatures: [
      'Video listing with thumbnails',
      'Search functionality',
      'Video player with recommendations',
      'Responsive layout for all devices',
    ],
    overview:
      'ViewTube was built to understand how large-scale video platforms work under the hood. The focus was on efficient data fetching, reusable components, and delivering a smooth video browsing experience using React.js and modern frontend practices.',
    gallery: [
      '/projects/view_tube_1.png',
      '/projects/view_tube_2.png',
      '/projects/view_tube_3.png',
    ],
  },
  {
    id: 6,
    title: 'DevToolBox',
    category: 'Developer Productivity Suite',
    description:
      'A high-performance, all-in-one local-first productivity suite designed to streamline developer workflows with essential utilities in a single, minimal interface.',
    image: '/projects/dev_toolbox.png',
    techStack: [
      'Next.js 16',
      'TypeScript',
      'Tailwind CSS',
      'Shadcn UI',
      'Monaco Editor',
      'Lucide React',
      'Next Themes',
      'Sonner',
    ],
    liveUrl: 'https://dev-toolbox-mz.vercel.app/',
    githubUrl: 'https://github.com/mihirzalavadiya/dev-toolbox',
    keyFeatures: [
      'All-in-one developer utility hub (JSON, JWT, API, Regex, Base64, UUID)',
      'High-performance JSON formatter and validator',
      'JWT decoding and debugging with real-time feedback',
      'Postman-like API tester with request configuration',
      'Local Snippet Vault with persistent browser storage',
      'Monaco Editor integration for VS Code–like editing experience',
      'Local-first architecture with no external data dependency',
      'Dark / Light theme support with a sleek violet UI',
      'Keyboard-friendly and distraction-free UX',
    ],
    overview:
      'DevToolBox is built as a local-first developer productivity platform focused on speed, reliability, and minimalism. It removes the need for multiple external tools by consolidating essential debugging and formatting utilities into a single workspace. The system follows a modular architecture, allowing new tools to be added seamlessly while maintaining high performance and a consistent user experience.',
    caseStudy: {
      problem:
        'Developers constantly switch between ad-heavy online sites for basic tasks like JSON formatting, JWT decoding, regex checks, and API requests.',
      built:
        'A local-first Next.js workspace consolidating JSON, JWT, API testing, Regex, Base64, UUID utilities, and a persistent snippet vault with Monaco Editor.',
      challenge:
        'Delivering VS Code–grade editing without sending sensitive tokens or payloads to third-party servers. Solved with client-side execution, modular tool routing, and local browser persistence.',
      result:
        'One fast, distraction-free dark/light developer suite with keyboard-friendly workflows and zero external data dependencies.',
    },
    gallery: [
      '/projects/dev_toolbox_1.png',
      '/projects/dev_toolbox_2.png',
      '/projects/dev_toolbox_3.png',
    ],
  },
  {
    id: 7,
    title: 'Typing Speed Test',
    category: 'Utility',
    description:
      'A web-based typing speed test application to measure typing speed and accuracy in real time.',
    image: '/projects/typing_speed_test.png',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://masteroftype.netlify.app',
    githubUrl: 'https://github.com/mihirzalavadiya/typing-speed-test',
    keyFeatures: [
      'Real-time typing speed calculation',
      'Accuracy tracking',
      'Timer-based test sessions',
      'Responsive and minimal UI',
    ],
    overview:
      'Typing Speed Test was built to strengthen core JavaScript fundamentals and DOM manipulation skills. The project focuses on real-time input handling, performance calculation, and delivering a smooth user experience with a clean and responsive interface.',
    gallery: ['/projects/typing_speed_test_1.png'],
  },
  {
    id: 8,
    title: 'QR Generator',
    category: 'Utility',
    description:
      'A simple web application to generate QR codes instantly for text and URLs.',
    image: '/projects/qr_generator.png',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://qrgenerat.netlify.app',
    githubUrl: 'https://github.com/mihirzalavadiya/gegerate-qr-code',
    keyFeatures: [
      'Instant QR code generation',
      'Support for text and URL inputs',
      'Downloadable QR codes',
      'Clean and responsive UI',
    ],
    overview:
      'QR Generator was built to practice core JavaScript concepts and DOM manipulation. The focus was on creating a fast, lightweight utility with a simple user interface that allows users to generate QR codes effortlessly.',
  },
  {
    id: 9,
    title: 'Cart Saver Extension',
    category: 'Browser Extension',
    description:
      'A universal wishlist assistant that saves products from Amazon, Flipkart, and Myntra into a single dashboard using smart hybrid scraping.',
    image: '/projects/cart_saver.png',
    techStack: ['React', 'TypeScript', 'TailwindCSS', 'Vite', 'Chrome API'],
    liveUrl:
      'https://github.com/mihirzalavadiya/cart-saver-extention/blob/main/README.md',
    liveLabel: 'Installation Guide',
    githubUrl: 'https://github.com/mihirzalavadiya/cart-saver-extention',
    keyFeatures: [
      'Universal Scraping (Amazon, Flipkart, Myntra, etc.)',
      'Smart Fallback Logic (JSON-LD & Meta Tags)',
      'Persistent Local Storage using Zustand',
      'Modern Glassmorphism UI with TailwindCSS',
      'One-click direct access to product pages',
    ],
    overview:
      'Cart Saver was built to solve the fragmented shopping experience by unifying wishlists from multiple e-commerce platforms. It utilizes a robust hybrid scraping engine that switches between CSS selectors, JSON-LD structured data, and Open Graph metadata to ensure accurate price and image detection. The project leverages React for a clean UI and Zustand with local persistence for saved items, running only on the active tab when opened.',
    caseStudy: {
      problem:
        'Shoppers lose track of products saved across separate wishlists on Amazon, Flipkart, Myntra, and other stores.',
      built:
        'A Manifest V3 Chrome extension using activeTab + scripting permissions that saves product titles, formatted prices, images, and store badges into one local wishlist.',
      challenge:
        'E-commerce sites change DOM classes often and strict store reviews flag broad host permissions. Solved with a hybrid scraper (store selectors → JSON-LD/@graph → Open Graph → visual ₹ fallback) injected only when the popup opens.',
      result:
        'Zero broad <all_urls> permission warnings, consistent card layout across stores, and instant one-click access back to every saved product.',
    },
    gallery: ['/projects/cart_saver_1.png', '/projects/cart_saver_2.png'],
  },
];

// {
//   id: 6,
//   title: 'GBC (Goal Based Calculator)',
//   category: 'FinTech',
//   description:
//     'A goal-based financial planning calculator that helps users estimate returns, plan retirement goals, and visualize asset allocation.',
//   image: '/projects/gbc.png',
//   techStack: ['React.js', 'Chart.js', 'Tailwind CSS'],
//   liveUrl: 'https://gbc-ui.netlify.app/',
//   githubUrl: 'https://github.com/mihirzalavadiya/GBC',
//   keyFeatures: [
//     'Goal-based investment planning',
//     'Dynamic asset allocation visualization',
//     'Retirement and savings projections',
//     'Interactive charts and sliders',
//   ],
//   overview:
//     'GBC was built to simplify financial planning through an intuitive and data-driven interface. The focus was on real-time calculations, clean UI, and visual representation of investment goals and asset allocation to help users make informed financial decisions.',
//   gallery: ['/projects/gbc_1.png', '/projects/gbc_2.png'],
// },
