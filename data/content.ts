export interface Profile {
  name: string
  title: string
  tagline: string
  email: string
  phone: string
  location: string
  linkedin: string
  github: string
}

export interface ExperienceEntry {
  title: string
  company: string
  dates: string
  bullets: string[]
}

export interface SkillItem {
  name: string
  level: number // filled segments out of 10
}

export interface SkillGroup {
  category: string
  items: SkillItem[]
}

export interface ProjectLink {
  url: string
  label: string
}

// One app screen. `src` is the capture to show; when the app was also captured
// in its dark theme, `srcDark` holds that one and the page shows whichever
// matches its own theme. Paths are under /public.
export interface ProjectScreen {
  name: string
  // Alt text: what the screen shows, for anyone who can't see the image.
  description: string
  src: string
  srcDark?: string
}

// A chapter of a project's demo video: where it starts (m:ss) and what it shows.
export interface VideoChapter {
  time: string
  label: string
}

// A project's demo video, the last item of its figure. It plays in the media
// viewer, from `poster` until pressed, so the file loads only when played.
export interface ProjectVideo {
  name: string
  // What the video shows, for anyone who can't see it.
  description: string
  src: string
  poster: string
  duration: string
  chapters: VideoChapter[]
}

// Real screenshots of a project, shown as a captioned figure beside it. The
// figure frames every screen at one pixel size; a capture a few pixels off it
// is trimmed at the bottom by the frame.
export interface ProjectFigure {
  screens: ProjectScreen[]
  width: number
  height: number
  caption: string
  video?: ProjectVideo
}

export interface Project {
  title: string
  description: string
  tech: string[]
  links?: ProjectLink[]
  figure?: ProjectFigure
  // Set for work still being built ("In progress"); finished projects have none.
  status?: string
}

export interface StackTechnology {
  name: string
  // Every spelling this technology goes by in project tech lists, project
  // descriptions, and experience bullets (e.g. "React.js" for React),
  // matched as whole words, case-insensitively.
  aliases: string[]
}

export interface StackLayer {
  id: string
  label: string
  technologies: StackTechnology[]
}

export interface EducationEntry {
  level: string
  school: string
  dates: string
  degree?: string
  location?: string
}

export const profile: Profile = {
  name: 'Carl John E. Caber',
  title: 'Full-Stack Web Developer',
  tagline:
    'Building scalable, user-friendly web applications with 5+ years of experience across JavaScript, TypeScript, Vue, React, Node.js, and Laravel.',
  email: 'cjcaber09@gmail.com',
  phone: '+63 977 792 6148',
  location: 'Kabankalan City, Negros Island, Philippines',
  linkedin: 'https://linkedin.com/in/carljohn09',
  github: 'https://github.com/cjcaber09',
}

export const summary =
  'Web Developer with 5+ years of experience building and maintaining scalable web applications. Skilled in JavaScript, TypeScript, Vue.js, React.js, Node.js, and PHP/Laravel. Experienced in API integrations, frontend UI implementation, and database management. Proficient in translating Figma and Adobe design assets into responsive web interfaces. Adept at working in Linux environments, maintaining production systems, and providing IT support. Strong problem solver with a track record of modernizing legacy systems and delivering user-friendly solutions.'

export const coreCompetencies: string[] = [
  'Full-Stack Web Development',
  'API Integration',
  'UI Implementation',
  'Responsive Design',
  'System Maintenance',
  'Technical Troubleshooting',
  'Legacy System Modernization',
]

export const experience: ExperienceEntry[] = [
  {
    title: 'Web Developer',
    company: 'Andy Experiences',
    dates: 'July 2026 — November 2026',
    bullets: [
      'Designed and built the company website, including SEO integration and web performance optimization.',
      'Developed a custom WordPress plugin tailored to internal needs.',
      'Built internal tools to support day-to-day company workflows.',
      'Edited video content to support marketing initiatives.',
    ],
  },
  {
    title: 'Web Developer',
    company: 'Advanced Technology Integrations (ATI LLC)',
    dates: 'April — June 2026',
    bullets: [
      'Contributed to an internal Vue.js tool, integrating Stripe for payment processing.',
      'Improved the markdown parser that turns AI-generated replies into structured JSON and formatted HTML.',
    ],
  },
  {
    title: 'Web Developer / IT Specialist',
    company: 'Profound Logic',
    dates: '2022 — 2026',
    bullets: [
      'Provided IT support including technical assistance, troubleshooting, and maintenance of internal IBM i systems.',
      'Transitioned to UI development, modernizing legacy IBM i applications using vanilla JavaScript and internal libraries.',
      'Designed and implemented responsive, user-friendly web interfaces integrated with backend IBM i services.',
      'Identified and resolved bugs efficiently through a ticketing system, ensuring system stability and smooth user experience.',
    ],
  },
  {
    title: 'Freelance Web Developer',
    company: 'Self-Employed',
    dates: '2020 — 2022',
    bullets: [
      'Developed and maintained custom web applications for diverse clients using JavaScript, React.js, PHP, and Laravel.',
      'Built responsive user interfaces from Figma and Adobe design prototypes, ensuring pixel-perfect implementation.',
    ],
  },
  {
    title: 'Web Developer / IT Support',
    company: 'Seahaven Business Solutions',
    dates: '2018 — 2020',
    bullets: [
      'Contributed to development of an inventory management system with integrations for Amazon MWS, eBay API, Newegg API, Walmart API, and other marketplace platforms.',
      'Built and maintained web applications using PHP, Laravel, JavaScript, and MySQL.',
      'Developed and customized WordPress websites for clients.',
      'Provided technical support including hardware troubleshooting, software installation, and system maintenance.',
      'Assisted the IT Head in improving internal company systems and processes.',
      'Managed client websites, emails, and system maintenance as part of senior development responsibilities.',
    ],
  },
]

// Levels are on a 0-10 scale (filled segments out of 10).
export const skills: SkillGroup[] = [
  {
    category: 'Languages',
    items: [
      { name: 'JavaScript (ES6+)', level: 8 },
      { name: 'TypeScript', level: 8 },
      { name: 'PHP', level: 7 },
      { name: 'C++ (basic)', level: 5 },
      { name: 'SQL', level: 7 },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'React.js', level: 7 },
      { name: 'Vue.js (Router, Vuex, Pinia)', level: 8 },
      { name: 'HTML5', level: 8 },
      { name: 'CSS3', level: 6 },
      { name: 'Sass', level: 6 },
      { name: 'Responsive Web Design', level: 6 },
      { name: 'UI Implementation', level: 7 },
      { name: 'Zod', level: 6 },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', level: 7 },
      { name: 'Express.js', level: 7 },
      { name: 'Laravel', level: 6 },
      { name: 'CodeIgniter', level: 6 },
      { name: 'REST API Development', level: 7 },
      { name: 'Third-Party API Integration', level: 7 },
      { name: 'MySQL', level: 7 },
      { name: 'PostgreSQL', level: 8 },
    ],
  },
  {
    category: 'Tools & Platforms',
    items: [
      { name: 'Git', level: 7 },
      { name: 'Chrome DevTools', level: 8 },
      { name: 'Linux/Bash', level: 5 },
      { name: 'Apache Server', level: 5 },
      { name: 'npm', level: 7 },
      { name: 'Postman', level: 8 },
      { name: 'Vite', level: 7 },
      { name: 'VS Code', level: 8 },
      { name: 'Slack', level: 7 },
      { name: 'Jira', level: 7 },
    ],
  },
  {
    category: 'Design',
    items: [
      { name: 'Figma', level: 8 },
      { name: 'Adobe Photoshop', level: 7 },
      { name: 'Adobe Illustrator', level: 6 },
      { name: 'UI/UX Design', level: 7 },
    ],
  },
  {
    category: 'AI Tools',
    items: [
      { name: 'Claude', level: 7 },
      { name: 'ChatGPT', level: 7 },
      { name: 'GitHub Copilot', level: 7 },
    ],
  },
  {
    category: 'Other',
    items: [
      { name: 'Microsoft Office', level: 7 },
      { name: 'WordPress', level: 7 },
    ],
  },
]

export const projects: Project[] = [
  // Facts from the project's portfolio brief (helpme/portfolio/helpme/
  // project-brief.md). Its repository is private, so the entry has no source
  // link; its demo video plays in the figure instead. The captures are stills
  // from that demo, which runs in mock mode with sample data, and the caption
  // says so; the caption bar the video burns in is cropped off. The video's
  // poster is its title card, and its chapters are the brief's YouTube ones.
  {
    title: 'helpme — Cover Letters You Can Check',
    status: 'In progress',
    description:
      'A local AI app that writes short cover letters from your own resume. Every claim cites the resume line or portfolio project it came from, and code, not the model, checks each citation before the letter is shown. A Claude-powered job-search agent searches job boards, ranks postings against the resume, and splits out sites that charge applicants to apply and postings that ask for a fee. It runs locally with a hard monthly budget and a log of every AI call.',
    tech: ['TypeScript', 'React', 'Node.js', 'Express', 'Claude API', 'Zod'],
    figure: {
      width: 1600,
      height: 790,
      caption:
        'Job results, a posting flagged for asking a fee, a letter with every claim cited, the match check pausing a weak fit, and the full demo. Desktop captures in mock mode; every name, job, letter and result is sample data.',
      video: {
        name: 'Demo video',
        description: 'Every feature of helpme in a 5 minute 58 second demo, with captions in the picture and no audio.',
        src: '/projects/helpme/helpme-demo.mp4',
        poster: '/projects/helpme/helpme-poster.jpg',
        duration: '5:58',
        chapters: [
          { time: '0:00', label: 'Intro' },
          { time: '0:25', label: 'Resumes' },
          { time: '0:54', label: 'Writing tone' },
          { time: '1:22', label: 'Portfolio' },
          { time: '1:45', label: 'Find jobs: search' },
          { time: '2:21', label: 'Find jobs: results' },
          { time: '2:53', label: 'Write a letter' },
          { time: '3:31', label: 'Check the letter' },
          { time: '4:13', label: 'Match check' },
          { time: '4:46', label: 'Applications' },
          { time: '4:59', label: 'Settings' },
          { time: '5:22', label: 'Activity and cost' },
          { time: '5:42', label: 'Wrap-up' },
        ],
      },
      screens: [
        {
          name: 'Job results',
          description:
            'helpme Find jobs results: a Senior Frontend Engineer posting highlighted with a 90% fit score, the reason it fits, and Write letter, Save, Applied and Dismiss buttons.',
          src: '/projects/helpme/01-job-results.jpg',
        },
        {
          name: 'Fee flag',
          description:
            'The “Asks applicants to pay: be careful” group, flagging a sample posting that requires a $25 registration fee.',
          src: '/projects/helpme/02-fee-flag.jpg',
        },
        {
          name: 'Cited letter',
          description: 'A sample cover letter marked “All claims cited” beside the job description it was written for.',
          src: '/projects/helpme/03-cited-letter.jpg',
        },
        {
          name: 'Match check',
          description:
            'Match check pausing a letter at 71% match against an 80% threshold, with Continue writing, Try another resume, and Stop.',
          src: '/projects/helpme/04-match-check.jpg',
        },
      ],
    },
  },
  // Costify (github.com/cjcaber09/costify, private, so no link). Facts from
  // its portfolio handoff (flutter/cost_calculator/portfolio/README.md), which
  // rules out claiming users, revenue or a store release: the app isn't on
  // any store. The captures are 1080 × 2274 Android emulator shots of its
  // debug preview build with synthetic data, light and dark, unmodified.
  {
    title: 'Costify — Food Costing and Counter App',
    status: 'In progress',
    description:
      'A Flutter app for small food businesses, built on Supabase. It turns recipes and supplier prices into an exact cost per serving, and runs the counter (orders, pre-orders, stock, purchasing, and staff) with permissions and an audit trail enforced in the database. Every change goes through one retry-safe PostgreSQL function, money uses exact decimal arithmetic, and staff receive only the cost data their permissions allow.',
    tech: ['Flutter', 'Dart', 'Riverpod', 'Supabase', 'PostgreSQL'],
    figure: {
      width: 1080,
      height: 2274,
      caption:
        'Product costs, New order, and Inventory, shown in the theme this page is using. Android emulator captures of the app’s debug preview build; every business, product, customer, and amount is synthetic.',
      screens: [
        {
          name: 'Product costs',
          description:
            'Costify product page for Chicken rice bowls: selling price ₱120.00, cost per bowl ₱80.00, estimated profit, a 33.33% margin and 50.00% markup, and the ingredient cost breakdown.',
          src: '/projects/costify/04-product-costs-light.png',
          srcDark: '/projects/costify/04-product-costs-dark.png',
        },
        {
          name: 'New order',
          description:
            'Costify New order grid with descriptions shown, a pre-order badge, one item added, and a running total of ₱120.00 with Save order and Complete now.',
          src: '/projects/costify/02-new-order-light.png',
          srcDark: '/projects/costify/02-new-order-dark.png',
        },
        {
          name: 'Inventory',
          description:
            'Costify Inventory: stock levels for each ingredient with In stock, Low stock and Out of stock labels, and chicken held for a pre-order.',
          src: '/projects/costify/05-inventory-light.png',
          srcDark: '/projects/costify/05-inventory-dark.png',
        },
      ],
    },
  },
  // Facts and captures from the project's portfolio handoff (Budget-management/
  // portfolio/README.md). The screenshots are its 2026-12-07 React Native Web
  // captures (commit 98b490e) with synthetic fixtures, and the caption says so.
  // Each is cropped from 780 to 772px wide to drop the browser's scrollbar
  // thumb; the app is untouched.
  {
    title: 'Budget Tracker',
    description:
      'A mobile budget tracker built with Expo, React Native, TypeScript, and Supabase. Receipt scanning (Gemini structured extraction with a Vision text fallback), monthly category budgets, bills, manually tracked account balances, and spending reports share one phone-focused app with light and dark themes. Money crosses the API as exact decimal strings, and row-level security keeps each owner’s records separate.',
    tech: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'TanStack Query', 'Gemini'],
    // The Android build (1.0.3, 116 MB, over GitHub's file limit) is shared
    // from Google Drive, which opens on a page with its download button. It
    // leads: a recruiter can install and try the app.
    links: [
      { url: 'https://drive.google.com/file/d/1Cfl9JodarSqV-JQuqgks2hbbNjJpFoh0/view', label: 'Android APK' },
      { url: 'https://github.com/cjcaber09/budget-app', label: 'View Source' },
    ],
    figure: {
      width: 772,
      height: 1688,
      caption:
        'Recording money (Overview, Transactions, Add transaction) and reviewing it (Reports, Category budget, Cash flow), shown in the theme this page is using. React Native Web captures at a 390 × 844 phone viewport; every name and amount is synthetic.',
      screens: [
        {
          name: 'Overview',
          description: 'Budget Tracker Overview screen: the tracked cash total, a stack of account cards, and the month in view.',
          src: '/projects/budget-tracker/01-overview-light.png',
          srcDark: '/projects/budget-tracker/01-overview-dark.png',
        },
        {
          name: 'Transactions',
          description:
            'Budget Tracker Transactions screen: search, type filters, and recorded activity, each entry showing the account balance before and after it.',
          src: '/projects/budget-tracker/02-transactions-light.png',
          srcDark: '/projects/budget-tracker/02-transactions-dark.png',
        },
        {
          name: 'Add transaction',
          description:
            'Budget Tracker Add transaction form, opened from the + action: expense, income or transfer, amount, category, payment method, and date.',
          src: '/projects/budget-tracker/04-add-transaction-light.png',
          srcDark: '/projects/budget-tracker/04-add-transaction-dark.png',
        },
        {
          name: 'Reports',
          description: 'Budget Tracker Reports screen: monthly report controls and progress against each category budget.',
          src: '/projects/budget-tracker/03-reports-light.png',
          srcDark: '/projects/budget-tracker/03-reports-dark.png',
        },
        {
          name: 'Category budget',
          description:
            'Budget Tracker Groceries budget: ₱8,000.00 of the ₱40,000.00 monthly allowance, with the category’s spending, remaining amount, and history.',
          src: '/projects/budget-tracker/07-category-budget-light.png',
          srcDark: '/projects/budget-tracker/07-category-budget-dark.png',
        },
        {
          name: 'Cash flow',
          description:
            'Budget Tracker detailed cash flow for December 2026: income, expenses, and net cash flow, above a filterable transaction history.',
          src: '/projects/budget-tracker/08-cash-flow-report-light.png',
          srcDark: '/projects/budget-tracker/08-cash-flow-report-dark.png',
        },
      ],
    },
  },
  // DesKit (github.com/cjcaber09/booking-app). Its screenshots are the app's
  // own desktop captures (booking-app/.screenshots), dark interface only,
  // signed in to a demo hotel with sample guests; the caption says so.
  {
    title: 'DesKit — Multi-Tenant Hotel Booking SaaS',
    description:
      'Building a multi-tenant hotel reservations platform with a Node.js/Express + Prisma API and a React/Vite frontend for both guest booking and hotel admin workflows. Postgres (Supabase) enforces tenant isolation via Row-Level Security and a database-level exclusion constraint that prevents double-booking a room, with Zod schemas shared between API validation and frontend forms.',
    tech: ['React', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL', 'Zod'],
    // The deployed staff app on Render leads, for trying it live: it opens on
    // the staff sign-in, with sign-up for a new hotel. The walkthroughs show
    // the app without an account.
    links: [
      {
        url: 'https://booking-app-web.onrender.com/admin/login',
        label: 'Live Admin App',
      },
      {
        url: 'https://app.supademo.com/demo/cmrmhhh940dyqqm57eawx9chv?utm_source=link',
        label: 'User-Facing Demo',
      },
      {
        url: 'https://app.supademo.com/demo/cmrmhk97e0e1qqm57nxq2oj4k',
        label: 'Admin-Facing Demo',
      },
    ],
    figure: {
      width: 800,
      height: 500,
      caption:
        'Dashboard, Reservations, Calendar, and Rooms in the staff admin app, in its dark interface. Desktop captures of a demo hotel; every guest and booking is sample data.',
      screens: [
        {
          name: 'Dashboard',
          description:
            'DesKit Dashboard: today’s arrivals, departures, and occupancy, a chart of reservations by month, and sales totals.',
          src: '/projects/deskit/02-dashboard.jpg',
        },
        {
          name: 'Reservations',
          description:
            'DesKit Reservations: a searchable, status-filtered table of guests with room, check-in and check-out dates, total, booking origin, and status.',
          src: '/projects/deskit/03-reservations.jpg',
        },
        {
          name: 'Calendar',
          description: 'DesKit Calendar: a month view of stays by room and guest, colour-coded by reservation status.',
          src: '/projects/deskit/04-calendar.jpg',
        },
        {
          name: 'Rooms',
          description:
            'DesKit Rooms: pending payments and a grid of rooms showing each one’s type and state: available, occupied, or dirty.',
          src: '/projects/deskit/05-rooms.jpg',
        },
      ],
    },
  },
  // TODO: replace with real project details, links, and screenshots
  {
    title: 'Legacy IBM i Modernization',
    description:
      'Modernized legacy IBM i applications by building a responsive front end with vanilla JavaScript and internal libraries, integrated with existing IBM i backend services, improving usability while preserving core business logic.',
    tech: ['Vanilla JavaScript', 'Internal Libraries', 'IBM i'],
  },
  // TODO: replace with real project details, links, and screenshots
  {
    title: 'Multi-Marketplace Inventory Integration',
    description:
      'Contributed to an inventory management system integrating Amazon MWS, eBay, Newegg, and Walmart marketplace APIs for unified order and stock tracking.',
    tech: ['PHP', 'Laravel', 'MySQL'],
  },
  // TODO: replace with real project details, links, and screenshots
  {
    title: 'Freelance Client Web Applications',
    description:
      'Built custom, responsive web applications for freelance clients, translating Figma and Adobe design prototypes into pixel-perfect interfaces.',
    tech: ['React', 'PHP', 'Laravel'],
  },
  {
    title: 'Team Task Management App',
    description:
      'A Trello/Jira-style project and task tracker with a Vue 3 + Pinia frontend and an Express + TypeScript API on Supabase Postgres. Supports JWT authentication, per-company project boards, task comments, notifications, and file uploads, with Zod-validated forms on both client and server.',
    tech: ['Vue.js', 'Pinia', 'Express', 'TypeScript', 'Supabase', 'Zod'],
    links: [{ url: 'https://github.com/cjcaber09/task-management', label: 'View Source' }],
  },
  {
    title: 'Messaging App',
    description:
      'A conversations-and-messaging application with a React + Redux Toolkit frontend and an Express + TypeScript REST API backed by PostgreSQL. Handles user conversations and threaded messages with JWT-based authentication and validated forms on both ends.',
    tech: ['React', 'Redux Toolkit', 'Express', 'TypeScript', 'PostgreSQL'],
    links: [{ url: 'https://github.com/cjcaber09/messaging-app', label: 'View Source' }],
  },
]

export const education: EducationEntry[] = [
  {
    level: 'College',
    school: 'Southland College',
    degree: 'Bachelor of Science in Information Technology',
    dates: '2014 — 2018',
    location: 'Kabankalan City, Negros Island, Philippines',
  },
  {
    level: 'High School',
    school: 'Southland College',
    dates: '2008 — 2012',
  },
  {
    level: 'Elementary',
    school: 'Esteban R. Abada Memorial School - EAST',
    dates: '2002 — 2008',
  },
]

export interface HomeHighlight {
  title: string
  description: string
}

// The Home page's scroll-revealed highlights: a headline plus a supporting
// line each. (The name predates the supporting lines, when each was a single
// sentence.) Each entry corresponds by index to a scroll-fade range in
// components/home/scrollTimeline.ts's ONE_LINER_RANGES — keep both arrays
// the same length when editing either one (enforced by
// components/home/scrollTimeline.test.ts).
export const homeOneLiners: HomeHighlight[] = [
  {
    title: 'Scalable Applications',
    description: 'Architected for growth without sacrificing performance.',
  },
  {
    title: 'Reliable Infrastructure',
    description: 'Building resilient systems that keep applications running.',
  },
  {
    title: 'Bringing Ideas to Life Through Code',
    description: 'Turning concepts into real, usable software.',
  },
]

// The Home page wordmark's second line. Deliberately without the middle
// initial `profile.name` carries — three characters narrower on an
// already width-constrained line, and a wordmark, unlike the resume-
// accurate Hero/Contact sections, is not the place for a legal name.
export const homeWordmarkName = 'Carl John Caber'

// The /about page's functional block diagram: Carl's stack grouped by where
// each piece sits in a web application. The diagram traces every technology
// to the roles and projects whose text names it (components/about/
// traceStack.ts), and leaves out any technology nothing on the page names, so
// adding a role or project that mentions one (Stripe, say) makes it appear.
export const stackLayers: StackLayer[] = [
  {
    id: 'frontend',
    label: 'Front end',
    technologies: [
      { name: 'React', aliases: ['React', 'React.js'] },
      { name: 'Vue.js', aliases: ['Vue', 'Vue.js'] },
      { name: 'TypeScript', aliases: ['TypeScript'] },
    ],
  },
  {
    id: 'server',
    label: 'Server',
    technologies: [
      { name: 'Node.js / Express', aliases: ['Node.js', 'Express', 'Express.js'] },
      { name: 'Laravel', aliases: ['Laravel'] },
      { name: 'PHP', aliases: ['PHP'] },
    ],
  },
  {
    id: 'data',
    label: 'Data',
    technologies: [
      { name: 'PostgreSQL', aliases: ['PostgreSQL', 'Postgres', 'Supabase'] },
      { name: 'MySQL', aliases: ['MySQL'] },
    ],
  },
  {
    id: 'integrations',
    label: 'Integrations',
    technologies: [
      { name: 'IBM i', aliases: ['IBM i'] },
      { name: 'Marketplace APIs', aliases: ['Amazon MWS', 'eBay', 'Newegg', 'Walmart'] },
      { name: 'Stripe', aliases: ['Stripe'] },
      { name: 'WordPress', aliases: ['WordPress'] },
    ],
  },
]
