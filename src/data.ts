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
  /** A short muted demo loop in public/assets/ (16:9). Shown instead of the image. */
  video?: { src: string; poster: string; label: string };
}

export interface Stamp {
  cn: string;
  en: string;
  /** Optional small number after the caption, like a postage value. */
  value?: string;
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
    "Software engineer working where money meets code. I've built on-chain settlement and smart contracts, payment systems, double-entry ledgers and reconciliation, from offline digital-currency payments to stablecoin FX. Lately I've been playing with agentic payments: a card issuer processor that settles in USDC, a spending gateway that keeps AI shoppers contained, and a storefront built with agent shoppers in mind.",
  links: [
    { label: 'dentonjdsun@gmail.com', href: 'mailto:dentonjdsun@gmail.com' },
    { label: 'LinkedIn ↗', href: 'https://linkedin.com/in/dentonjdsun/' },
    { label: 'GitHub ↗', href: 'https://github.com/Dentsun' },
    { label: 'Resume (PDF)', href: 'Denton_Sun_Resume.pdf' },
  ] as Link[],
};

export const work: Role[] = [
  {
    company: 'Movmint',
    subtitle: 'Vancouver fintech building digital-currency payment infrastructure · 2024 — 2026',
    wide: true,
    stages: [
      {
        dates: '2026.01 — 2026.12',
        role: 'Founding Engineer',
        marker: '← 晋升 · PROMOTED 2026.01',
        description:
          'Promoted when Movmint started a digital asset to fiat FX. Built it from zero: locked quotes, on-chain settlement, a double-entry ledger, reconciliation and even a pilot stablecoin program.',
      },
      {
        dates: '2024.01 — 2026.01',
        role: 'Software Engineer',
        description:
          'Led the offline CBDC payment system: a Flutter wallet, Node.js services on Kubernetes, CBDC integration and JavaCard applets that sign payments with ECDSA, no network needed. Three pilot demos to central banks in one year.',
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
        description:
          'Built out new features to support more complex scenarios for clients.\nOptimized calculation time 5× by parallelizing calls to the decision engines.',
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
    video: { src: 'drizzle-tour.webm', poster: 'drizzle-tour-poster.jpg', label: 'Drizzle and Pour demo: balances, sub-accounts, transactions and the ops timeline' },
  },
  {
    title: 'Allowance',
    url: 'https://github.com/Dentsun/allowance',
    summary: 'A spending gateway for AI agents.',
    detail: "Each agent gets a USDC wallet and an optional card, under owner limits the model can't talk its way past.",
    stack: ['GO', 'POSTGRES', 'MCP', 'x402', 'SOLIDITY'],
    video: { src: 'allowance-tour.webm', poster: 'allowance-tour-poster.jpg', label: 'Allowance demo: an agent with its spending limits, USDC wallet, card and checkout profile' },
  },
  {
    title: 'Shop3',
    url: 'https://github.com/Dentsun/shop3',
    summary: 'A storefront built for AI agents.',
    detail: 'Clothing by card through one-time tokens, NFTs in USDC over x402, and every order made exactly once.',
    stack: ['GO', 'POSTGRES', 'MCP', 'x402', 'SOLIDITY'],
    video: { src: 'shop3-tour.webm', poster: 'shop3-tour-poster.jpg', label: 'Shop3 demo: cat NFTs, goods, the Bag and a paid-out order' },
  },
];

export const stamps: Record<string, Stamp> = {
  clark: { cn: 'Clark', en: '2 YRS OLD', ink: 'cat', tilt: 3, photo: 'stamp-life.jpg', photoAlt: 'Clark, an orange cat, looking into the camera' },
  cooking: { cn: '烹饪', en: 'POPCORN CHICKEN', ink: 'cooking', tilt: 2, inkAt: { top: -18, left: -13 }, photo: 'stamp-cooking.jpg', photoAlt: 'A plate of Taiwanese popcorn chicken with fried basil' },
  tennis: { cn: '网球', en: 'Tennis, sunburnt', ink: 'tennis', tilt: -2, photo: 'stamp-tennis.jpg', photoAlt: 'A racket leaning on the net of a sunny tennis court' },
  golf: { cn: '高尔夫', en: 'shot 50 on 9', ink: 'golf', tilt: -3, postmark: true, photo: 'stamp-golf.jpg', photoAlt: 'A golf course pond under a blue autumn sky' },
  bindi: { cn: 'Bindi', en: '1 YR OLD', ink: 'cat', tilt: -1.5, inkAt: { top: 41, left: -12 }, photo: 'stamp-cat.jpg', photoAlt: 'Bindi, a tortoiseshell cat, in a wizard robe mid-wink' },
};

/**
 * Where each project and stamp sits on the calendar.
 * row 1-2 = week (see WEEKS in calendar.ts); col 1-7 = Monday-Sunday. Projects span two days.
 */
export type Placement =
  | { kind: 'project'; index: number; row: number; col: number }
  | { kind: 'stamp'; key: keyof typeof stamps; row: number; col: number };

export const calendarLayout: Placement[] = [
  { kind: 'project', index: 0, row: 1, col: 1 },
  { kind: 'stamp', key: 'clark', row: 1, col: 3 },
  { kind: 'project', index: 1, row: 1, col: 4 },
  { kind: 'stamp', key: 'cooking', row: 1, col: 6 },
  { kind: 'stamp', key: 'tennis', row: 2, col: 2 },
  { kind: 'project', index: 2, row: 2, col: 3 },
  { kind: 'stamp', key: 'bindi', row: 2, col: 5 },
  { kind: 'stamp', key: 'golf', row: 2, col: 7 },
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
