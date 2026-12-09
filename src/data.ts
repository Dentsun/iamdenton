// All of the site's words live here. Edit this file to change the page.

export type InkIcon = 'golf' | 'cooking' | 'tennis' | 'cat';

export interface Link {
  label: string;
  href: string;
}

export interface Stage {
  dates: string;
  role: string;
  description: string;
  current?: boolean;
  /** Label on the timeline where this stage began, e.g. a promotion. */
  marker?: string;
}

export interface Role {
  company: string;
  subtitle: string;
  stages: Stage[]; // newest first: the timeline reads right to left
  wide?: boolean;
}

export interface Project {
  title: string;
  url?: string;
  /** Bold first sentence: what it is, in a few words. */
  summary: string;
  detail: string;
  stack: string[];
  /** File name in public/images/, e.g. "drizzle.png". Leave out until you have one. */
  image?: string;
  imageAlt?: string;
}

export interface Stamp {
  cn: string;
  en: string;
  value: string;
  ink: InkIcon;
  /** File name in public/images/. Leave out until you have one. */
  photo?: string;
  photoAlt?: string;
  /** Where the round ink stamp sits; defaults to the top-right corner. */
  inkAt?: { top: number; left: number };
  postmark?: boolean;
  tilt: number;
}

export const profile = {
  name: 'Denton Sun',
  location: 'VANCOUVER, BC',
  blurb:
    "Software engineer working where money meets code. I've built on-chain settlement and smart contracts, payment systems, double-entry ledgers and reconciliation, from offline digital-currency payments to stablecoin FX. Lately I've been playing with agentic payments: a card issuer processor that settles in USDC, a spending gateway that keeps AI agents inside their limits, and a storefront built for agents to shop. I build agent-first with Claude Code and MCP, and I'm always down to chat about tech, projects, or honestly whatever.",
  links: [
    { label: 'dentonjdsun@gmail.com', href: 'mailto:dentonjdsun@gmail.com' },
    { label: 'LinkedIn ↗', href: 'https://linkedin.com/in/dentonjdsun/' },
    { label: 'GitHub ↗', href: 'https://github.com/Dentsun' },
    { label: 'Résumé (PDF)', href: 'Denton_Sun_Resume.pdf' },
  ] as Link[],
};

export const work: Role[] = [
  {
    company: 'Movmint',
    subtitle: 'Vancouver fintech building digital-currency payment infrastructure · 2024 — now',
    wide: true,
    stages: [
      {
        dates: '2026.05 — NOW',
        role: 'Founding Engineer',
        current: true,
        marker: '← 晋升 · PROMOTED 2026.05',
        description:
          "Promoted when Movmint launched stablecoin FX on the platform I'd helped build. Built it from zero: locked quotes, on-chain settlement, a double-entry ledger and reconciliation, shipped agent-first on Claude Code.",
      },
      {
        dates: '2024.01 — 2026.05',
        role: 'Software Engineer',
        description:
          'Led the offline CBDC payment system: a Flutter wallet, Node.js services on Kubernetes, and JavaCard applets that sign payments with ECDSA, no network needed. Paused for my final year at UBC, then came back full time.',
      },
    ],
  },
  {
    company: 'UBC',
    subtitle: 'Faculty of Science',
    stages: [
      {
        dates: '2022.09 — 2022.12',
        role: 'Teaching Assistant',
        description:
          'Led tutorials for 15 students and ran weekly office hours in algorithms, logic and software development.',
      },
    ],
  },
  {
    company: 'Whatifi',
    subtitle: 'Financial modelling platform',
    stages: [
      {
        dates: '2022.01 — 2022.09',
        role: 'Software Developer Co-op',
        description: 'Cut model calculation time 5× by parallelizing calls to the decision engines.',
      },
    ],
  },
];

export const projects: Project[] = [
  {
    title: 'Drizzle and Pour',
    url: 'https://github.com/Dentsun/drizzle-and-pour',
    summary: 'A card issuer processor that settles in USDC.',
    detail: 'Approves each tap in real time on a double-entry ledger, then clears and settles the day on-chain.',
    stack: ['GO', 'gRPC', 'KAFKA', 'TEMPORAL', 'ISO 8583'],
  },
  {
    title: 'Allowance',
    url: 'https://github.com/Dentsun/allowance',
    summary: 'A spending gateway for AI agents.',
    detail: "Each agent gets a USDC wallet and an optional card, under owner limits the model can't talk its way past.",
    stack: ['GO', 'POSTGRES', 'MCP', 'x402', 'SOLIDITY'],
  },
  {
    title: 'Shop3',
    url: 'https://github.com/Dentsun/shop3',
    summary: 'A storefront built for AI agents.',
    detail: 'Clothing by card through one-time tokens, NFTs in USDC over x402, and every order made exactly once.',
    stack: ['GO', 'POSTGRES', 'MCP', 'x402', 'SOLIDITY'],
  },
  {
    title: 'VALORANT Performance Analyzer',
    summary: 'A performance tracker for VALORANT players.',
    detail: 'Pulls live matches from the Riot API and charts the stats that decide who wins.',
    stack: ['PYTHON', 'FLASK', 'PANDAS', 'MATPLOTLIB'],
  },
  {
    title: 'Kaggle Competitions',
    summary: 'Machine learning competitions on real-world data.',
    detail: 'Ensembled XGBoost, LightGBM and scikit-learn models for forecasting and disease prediction; top 25%.',
    stack: ['PYTHON', 'XGBOOST', 'LIGHTGBM', 'PANDAS'],
  },
  {
    title: 'ThoughtSlothAI',
    summary: 'A mood-detecting journal app for Android.',
    detail: 'Built at Hack the North; a TensorFlow Lite text classifier reads the mood of each entry.',
    stack: ['ANDROID', 'TENSORFLOW LITE', 'NLP'],
  },
];

export const stamps: Record<string, Stamp> = {
  clark: { cn: 'Clark', en: '2 YRS', value: '20', ink: 'cat', tilt: 3, photo: 'stamp-life.jpg', photoAlt: 'Clark, an orange cat, looking into the camera' },
  cooking: { cn: '烹饪', en: 'COOKING', value: '80', ink: 'cooking', tilt: 2, inkAt: { top: -18, left: -13 }, photo: 'stamp-cooking.jpg', photoAlt: 'A plate of Taiwanese popcorn chicken with fried basil' },
  tennis: { cn: '网球', en: 'TENNIS', value: '60', ink: 'tennis', tilt: -2, photo: 'stamp-tennis.jpg', photoAlt: 'A racket leaning on the net of a sunny tennis court' },
  golf: { cn: '高尔夫', en: 'GOLF', value: '50', ink: 'golf', tilt: -3, postmark: true, photo: 'stamp-golf.jpg', photoAlt: 'A golf course pond under a blue autumn sky' },
  bindi: { cn: 'Bindi', en: '1 YR', value: '90', ink: 'cat', tilt: -1.5, inkAt: { top: 41, left: -12 }, photo: 'stamp-cat.jpg', photoAlt: 'Bindi, a tortoiseshell cat, in a wizard robe mid-wink' },
};

/**
 * Where each project and stamp sits on the three-week calendar.
 * row 1-3 = week; col 1-7 = Monday-Sunday. Projects span two days.
 */
export type Placement =
  | { kind: 'project'; index: number; row: number; col: number }
  | { kind: 'stamp'; key: keyof typeof stamps; row: number; col: number };

export const calendarLayout: Placement[] = [
  { kind: 'project', index: 0, row: 1, col: 1 },
  { kind: 'stamp', key: 'clark', row: 1, col: 3 },
  { kind: 'project', index: 1, row: 1, col: 4 },
  { kind: 'stamp', key: 'cooking', row: 1, col: 6 },
  { kind: 'project', index: 2, row: 2, col: 2 },
  { kind: 'stamp', key: 'tennis', row: 2, col: 4 },
  { kind: 'project', index: 3, row: 2, col: 5 },
  { kind: 'stamp', key: 'golf', row: 2, col: 7 },
  { kind: 'project', index: 4, row: 3, col: 1 },
  { kind: 'stamp', key: 'bindi', row: 3, col: 4 },
  { kind: 'project', index: 5, row: 3, col: 5 },
];

export const education = {
  school: 'University of British Columbia',
  degree: 'BSc, Computer Science · May 2025',
  details:
    'Exchange term at Nanyang Technological University, Singapore (Winter 2023). Coursework in algorithm design, software engineering, relational databases, AI and machine learning.',
  stamp: ['毕业', '2025'],
};

export const interests: { cn: string; en: string; icon: InkIcon }[] = [
  { cn: '网球', en: 'Tennis', icon: 'tennis' },
  { cn: '高尔夫', en: 'Golf', icon: 'golf' },
  { cn: '烹饪', en: 'Cooking', icon: 'cooking' },
];
