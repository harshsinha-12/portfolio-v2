export const bookingLink = "https://cal.com/harsh-sinha-hgmcxd";

export const resumeLink =
  "https://drive.google.com/file/d/1Iq1ZV_sMimkoGrNui8gR6_VP04-el2TD/view?usp=sharing";

const roleAvailability = "Jan 2027";
const targetRoles = "generalist and engineering roles";

/** GitHub contribution graph — tweak months, labels, and sizing here. */
export const githubGraphConfig = {
  /** Rolling window for the current-year view. Other years use the calendar year. */
  months: 12,
  cellSize: 11,
  cellGap: 3,
  showLegend: true,
  showWeekdayLabels: true,
  showMonthLabels: true,
} as const;

/**
 * Fallback when GitHub search is unavailable.
 * The homepage replaces this with public pull requests and issues authored
 * outside this GitHub account. A repository needs ossMinimumStars, and anything
 * in ossExcluded stays off. Rows are labels, not links.
 */
export const ossMinimumStars = 100;

/** GitHub usernames, organizations, or owner/repo names that never appear. */
export const ossExcluded = ["itsmosin"] as const;

export const ossContributions = [
  {
    repository: "OrchestratorInc/agent-orchestrator",
    count: 3,
    kind: "PR",
    technologies: ["TypeScript"],
  },
  {
    repository: "pingdotgg/t3code",
    count: 1,
    kind: "PR",
    technologies: ["TypeScript"],
  },
  {
    repository: "superplanehq/superplane",
    count: 1,
    kind: "PR",
    technologies: ["Go"],
  },
  {
    repository: "openbq-org/OpenBB",
    count: 1,
    kind: "issue",
    technologies: ["Python"],
  },
  {
    repository: "codebasics/langchain",
    count: 1,
    kind: "issue",
    technologies: ["Python"],
  },
] as const;

export type SocialLink = {
  id: string;
  platform: "linkedin" | "github" | "mail" | "twitter" | "instagram";
  link: string;
  label: string;
};

export const socialMedia: SocialLink[] = [
  {
    id: "social-media-4",
    platform: "twitter",
    link: "https://x.com/sinhaharsh12",
    label: "Twitter",
  },
  {
    id: "social-media-1",
    platform: "linkedin",
    link: "https://www.linkedin.com/in/harshsinha12/",
    label: "LinkedIn",
  },
  {
    id: "social-media-2",
    platform: "github",
    link: "https://www.github.com/harshsinha-12",
    label: "GitHub",
  },
  {
    id: "social-media-5",
    platform: "instagram",
    link: "https://www.instagram.com/harshsinha.12/",
    label: "Instagram",
  },
  {
    id: "social-media-3",
    platform: "mail",
    link: "mailto:sinha.harshsep@gmail.com",
    label: "Email",
  },
];

export const connectLink =
  socialMedia.find((s) => s.platform === "linkedin")?.link ??
  "https://www.linkedin.com/in/harshsinha12/";

export type IntroSegment =
  | { type: "text"; value: string }
  | { type: "hand"; value: string }
  | {
      type: "link";
      label: string;
      href: string;
      image?: string;
      previewTitle?: string;
      previewDescription?: string;
    };

export type IntroBullet = {
  id: string;
  segments: IntroSegment[];
};

const openRolesSegment: IntroSegment = {
  type: "hand",
  value: targetRoles,
};

const scalioSegment: IntroSegment = {
  type: "link",
  label: "Scalio",
  href: "https://scalio.app/",
  previewTitle: "Scalio",
  previewDescription:
    "AI marketing tools for businesses, including Reels, posts, and product photoshoots.",
};

const multibaggSegment: IntroSegment = {
  type: "link",
  label: "Multibagg AI",
  href: "https://www.multibagg.ai",
  previewTitle: "Multibagg AI",
  previewDescription:
    "AI-powered stock research and market intelligence platform.",
};

/** Two short hero lines — event names live on the clothesline, not here. */
export const profileTaglineLines: IntroSegment[][] = [
  [
    { type: "text", value: "Open to " },
    openRolesSegment,
  ],
  [
    { type: "text", value: "Prev @ " },
    scalioSegment,
    { type: "text", value: " & " },
    multibaggSegment,
    { type: "text", value: " · 2x\u00A0National\u00A0Finalist · IIT\u00A0Patna\u00A0'27" },
  ],
];

export const profileTaglineSegments: IntroSegment[] = profileTaglineLines.flatMap(
  (line, index) => (index === 0 ? [...line, { type: "text", value: " · " }] : line),
);

export const siteConfig = {
  name: "Harsh Sinha",
  title: "Harsh Sinha | AI Engineer",
  description:
    `Harsh Sinha, AI engineer, IIT Patna '27. Ex-Scalio & Multibagg AI. National finalist: Build for Bharat (Wispr Flow × Scaler) & IFF FinTech Olympiad '24. Open from ${roleAvailability}.`,
  url: "https://www.harshsinha.dev",
  githubUsername: "harshsinha-12",
  role: "AI Engineer",
  seeking: `${targetRoles} from ${roleAvailability}`,
  tagline: profileTaglineSegments
    .map((segment) => (segment.type === "link" ? segment.label : segment.value))
    .join(""),
  // Update only when the public profile content changes, not on every build.
  updatedAt: "2027-01-01",
};

export const introBullets: IntroBullet[] = [
  {
    id: "intro-1",
    segments: [
      { type: "text", value: "I'm open to " },
      openRolesSegment,
      { type: "text", value: ". Previously, I was a " },
      { type: "hand", value: "Developer" },
      { type: "text", value: " at " },
      { ...scalioSegment, image: "/assets/scalio.webp" },
      { type: "text", value: " and " },
      { type: "hand", value: "Founder's Office & AI Engineer" },
      { type: "text", value: " at " },
      {
        type: "link",
        label: "Multibagg AI",
        href: "https://www.multibagg.ai",
        previewTitle: "Multibagg AI",
        previewDescription:
          "AI-powered stock research and market intelligence platform.",
      },
      { type: "text", value: "." },
    ],
  },
  {
    id: "intro-2",
    segments: [
      { type: "text", value: "I'm in my " },
      { type: "hand", value: "final year of undergrad" },
      { type: "text", value: " at " },
      {
        type: "link",
        label: "IIT Patna",
        href: "https://www.iitp.ac.in/",
        previewTitle: "Indian Institute of Technology Patna",
        previewDescription: "IIT Patna — undergraduate program.",
      },
      { type: "text", value: ". Was also a " },
      { type: "hand", value: "2x national finalist" },
      { type: "text", value: " at the " },
      {
        type: "link",
        label: "Scaler Hackathon (Build for Bharat)",
        href: "https://scout-cloud.vercel.app",
        previewTitle: "Scout — Build for Bharat · Scaler × Wispr Flow",
        previewDescription:
          "National finalist out of 1 lakh+ entries nationwide. A voice teammate for the shop down the road.",
      },
      { type: "text", value: " and " },
      {
        type: "link",
        label: "IFF–FinTech Olympiad '24",
        href: "https://www.linkedin.com/posts/harshsinha12_fintecholympiad2024-fintech-nationalfinalist-activity-7259242419387314176-kO12",
        previewTitle: "National Finalist — Fintech Olympiad 2024",
        previewDescription:
          "Top 30 among 1 lakh+ applicants; national finals at IFTA 2024, Mumbai — India FinTech Forum.",
      },
      { type: "text", value: " (top 30 of " },
      { type: "hand", value: ">1 lakh" },
      { type: "text", value: ")." },
    ],
  },
  {
    id: "intro-3",
    segments: [
      { type: "text", value: "I love building " },
      { type: "hand", value: "AI agents" },
      {
        type: "text",
        value:
          " — for finance, payments, data pipelines, news, Instagram analysis, and most workflows I can automate.",
      },
    ],
  },
  {
    id: "intro-4",
    segments: [
      { type: "text", value: "I've mainly worked on " },
      {
        type: "link",
        label: "Ask Iris",
        href: "https://www.multibagg.ai/ask-iris",
        previewTitle: "Ask Iris",
        previewDescription:
          "Multibagg AI's AI flagship Multi Agent Chatbot for Indian stock market research.",
      },
      { type: "text", value: " and " },
      {
        type: "link",
        label: "Multibagg AI",
        href: "https://www.multibagg.ai",
        previewTitle: "Multibagg AI",
        previewDescription:
          "AI-powered stock research and market intelligence platform.",
      },
      { type: "text", value: ", which has answered over " },
      { type: "hand", value: "500K+ user queries" },
      {
        type: "text",
        value: " and helps investors daily. It's loved by users and the sharks on ",
      },
      {
        type: "link",
        label: "Shark Tank India Season 5",
        href: "https://www.linkedin.com/posts/shark-tank-india_namitathapar-sharktankindia-sharktankindiaseason5-ugcPost-7418286077645312000-fXBB",
        previewTitle: "Shark Tank India Season 5 — Multibagg AI",
        previewDescription:
          "Shark Tank India's Match-Off featuring Multibagg AI on Sony LIV.",
      },
      { type: "text", value: "." },
    ],
  },
  {
    id: "intro-5",
    segments: [
      { type: "text", value: "Fun fact: got into " },
      { type: "hand", value: "finance" },
      {
        type: "text",
        value:
          " pre-COVID, watching Dad invest in the stock market. Investing since 2019 — ",
      },
      { type: "hand", value: "was not 18 yet, lol 😅" },
      {
        type: "text",
        value:
          " — generally profitable, with a few ",
      },
      { type: "hand", value: "F&O losses" },
      { type: "text", value: " too. " },
      {
        type: "link",
        label: "Nine out of ten people lose in F&O",
        href: "https://www.sebi.gov.in/reports-and-statistics/research/jan-2023/study-analysis-of-profit-and-loss-of-individual-traders-dealing-in-equity-fando-segment_67525.html",
        previewTitle: "SEBI — F&O trader P&L study",
        previewDescription:
          "SEBI research on profit and loss of individual traders in the equity F&O segment.",
      },
      {
        type: "text",
        value: " — stay away unless you actually know what you're doing.",
      },
    ],
  },
];

export type StickerPlacement = {
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  displayWidth?: string;
  rotate?: number;
};

export type CutoutSticker = {
  id: string;
  src: string;
  width: number;
  height: number;
  tooltip: string;
  rotate: number;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  displayWidth: string;
  zIndex: number;
  outline?: "default" | "thin" | "plain";
  emit?: "notes";
  musicVideoId?: string;
  mobile?: StickerPlacement;
};

export const experienceStickers: CutoutSticker[] = [
  {
    id: "sticker-headphones",
    src: "/assets/sticker-headphones.webp",
    width: 303,
    height: 412,
    tooltip: "I run on music",
    rotate: 11,
    top: "-1rem",
    right: "max(-10.2rem, calc(-50vw + 50% + 10rem))",
    displayWidth: "4.8rem",
    zIndex: 4,
    emit: "notes",
    musicVideoId: "wtJWkeE-nRE",
    mobile: {
      top: "-0.25rem",
      right: "0.25rem",
      displayWidth: "3rem",
    },
  },
];

/** Flank the GitHub activity card in the About section. */
export const profileStickers: CutoutSticker[] = [
  {
    id: "sticker-marvel",
    src: "/assets/sticker-marvel.webp",
    width: 632,
    height: 332,
    tooltip: "I am a big Marvel fan — probably bigger than Hulk 💪",
    outline: "plain",
    rotate: -7,
    top: "1.5rem",
    left: "-7.5rem",
    displayWidth: "5.4rem",
    zIndex: 6,
    mobile: {
      top: "-1.25rem",
      left: "3.75rem",
      displayWidth: "2.75rem",
    },
  },
  {
    id: "sticker-macbook",
    src: "/assets/sticker-macbook.webp",
    width: 404,
    height: 285,
    tooltip: "this is where the work happens",
    rotate: 8,
    top: "-0.75rem",
    right: "-5rem",
    displayWidth: "5.8rem",
    zIndex: 5,
    mobile: {
      top: "2rem",
      right: "-1.25rem",
      displayWidth: "3rem",
    },
  },
];

export const projectStickers: CutoutSticker[] = [
  {
    id: "sticker-coffee",
    src: "/assets/sticker-coffee.webp",
    width: 768,
    height: 768,
    tooltip: "coffee is what keeps me awake",
    rotate: -9,
    top: "-2.25rem",
    // Sits just after the section title at every width.
    left: "18rem",
    displayWidth: "6rem",
    zIndex: 2,
    mobile: {
      top: "-0.5rem",
      left: "15rem",
      displayWidth: "3rem",
    },
  },
  // {
  //   id: "sticker-rcb",
  //   src: "/assets/sticker-rcb.webp",
  //   width: 500,
  //   height: 265,
  //   tooltip: "loyal to RCB since 2010",
  //   outline: "plain",
  //   rotate: -8,
  //   bottom: "70.5rem",
  //   right: "70.25rem",
  //   displayWidth: "5.6rem",
  //   zIndex: 5,
  //   mobile: {
  //     bottom: "-45.5rem",
  //     right: "1.15rem",
  //     displayWidth: "2.9rem",
  //   },
  // },
  {
    id: "sticker-kohli",
    src: "/assets/sticker-kohli.webp",
    width: 398,
    height: 564,
    tooltip: "For 60 overs, they should feel hell out there.",
    outline: "plain",
    rotate: 10,
    bottom: "-11.25rem",
    right: "-7.75rem",
    displayWidth: "4.4rem",
    zIndex: 6,
    mobile: {
      bottom: "-5.35rem",
      right: "3rem",
      displayWidth: "2.4rem",
    },
  },
  {
    id: "sticker-clash",
    src: "/assets/sticker-clash.webp",
    width: 500,
    height: 377,
    tooltip:
      "I love Clash of Clans a lot. On and off since 2014 — picked up some real strategy.",
    rotate: 7,
    top: "-2.15rem",
    right: "6.5rem",
    displayWidth: "6.15rem",
    zIndex: 5,
    mobile: {
      top: "-0.2rem",
      right: "0.35rem",
      displayWidth: "2.7rem",
    },
  },
  // {
  //   id: "sticker-gym",
  //   src: "/assets/sticker-gym.webp",
  //   width: 500,
  //   height: 665,
  //   tooltip: "viking rows?",
  //   outline: "plain",
  //   rotate: -12,
  //   bottom: "-0.35rem",
  //   right: "72.5rem",
  //   displayWidth: "4.2rem",
  //   zIndex: 1,
  //   mobile: {
  //     bottom: "-95.75rem",
  //     left: "0.2rem",
  //     displayWidth: "2.4rem",
  //   },
  // },
  // {
  //   id: "sticker-food",
  //   src: "/assets/sticker-food.webp",
  //   width: 500,
  //   height: 625,
  //   tooltip: "I'm a big foodie — butter chicken & butter naan 😋",
  //   outline: "plain",
  //   rotate: 8,
  //   top: "85.5rem",
  //   left: "25.5rem",
  //   displayWidth: "4.2rem",
  //   zIndex: 3,
  //   mobile: {
  //     top: "3.25rem",
  //     left: "0.15rem",
  //     displayWidth: "2.4rem",
  //   },
  // },
];

export type ContentBlock = {
  segments: IntroSegment[];
};

export type ProjectStackItem = { name: string; icon?: string };

/** A concise, evidence-backed overview drawn from the work and projects below. */
export const techStack: ProjectStackItem[] = [
  { name: "TypeScript" },
  { name: "JavaScript" },
  { name: "Python" },
  { name: "Swift" },
  { name: "React" },
  { name: "Next.js" },
  { name: "Expo" },
  { name: "Node.js" },
  { name: "Fastify" },
  { name: "Tailwind CSS" },
  { name: "OpenAI" },
  { name: "Mastra" },
  { name: "LangChain" },
  { name: "LangGraph" },
  { name: "LangSmith" },
  { name: "Agentic Systems" },
  { name: "Reinforcement learning" },
  { name: "PostgreSQL" },
  { name: "Drizzle" },
  { name: "Prisma" },
  { name: "Inngest" },
  { name: "Redis" },
  { name: "BullMQ" },
  { name: "Pinecone" },
  { name: "Qdrant" },
  { name: "Docker" },
  { name: "Azure" },
  { name: "Grafana" },
  { name: "Git" },
  { name: "GitHub" },
  { name: "Razorpay" },
  { name: "FFmpeg" },
  { name: "Vitest" },
  { name: "Zod" },
];

/** "Tech I build with": the four-step agent pipeline, left to right. */
export type TechStepItem = {
  name: string;
  /** A technique rather than a product, drawn with a dot instead of a logo. */
  technique?: boolean;
};

export type TechStep = {
  title: string;
  items: TechStepItem[];
  note: string;
};

export const techPipeline: TechStep[] = [
  {
    title: "Orchestrate",
    items: [{ name: "OpenAI" }, { name: "Mastra" }, { name: "LangGraph" }, { name: "LangChain" }],
    note: "Multi-agent research on Ask Iris, 500K+ queries.",
  },
  {
    title: "Retrieve",
    items: [
      { name: "Qdrant" },
      { name: "Pinecone" },
      { name: "Hybrid search", technique: true },
      { name: "Re-ranking", technique: true },
    ],
    note: "100K+ documents, with page-level citations.",
  },
  {
    title: "Evaluate",
    items: [
      { name: "LangSmith" },
      { name: "LLM as judge", technique: true },
      { name: "Citation checks", technique: true },
      { name: "Latency tracking", technique: true },
    ],
    note: "Test sets and failure analysis before trust.",
  },
  {
    title: "Run",
    items: [
      { name: "Inngest" },
      { name: "BullMQ" },
      { name: "Redis" },
      { name: "Resumable jobs", technique: true },
    ],
    note: "Jobs that resume without redoing finished work.",
  },
];

export const techShelves = [
  {
    title: "Ship the product",
    items: ["TypeScript", "Python", "React", "Next.js", "Expo", "Node.js", "Fastify", "Tailwind CSS"],
  },
  {
    title: "Keep it running",
    items: ["PostgreSQL", "Drizzle", "Prisma", "Docker", "Azure", "Grafana", "Zod", "Vitest"],
  },
];

export const techDrawer = [
  "Swift", "JavaScript", "Vue.js", "Express", "MongoDB", "C++", "PyTorch", "TensorFlow",
  "scikit-learn", "Keras", "Pandas", "NumPy", "Reinforcement learning", "FFmpeg", "Razorpay",
  "AWS SES", "WhatsApp API", "Jest", "Git",
];

/**
 * Vouch's release state. To go live, change "preview" to "live" on the
 * `vouch` line below. Only do that once real AI is actually running.
 * Add store URLs to `vouchApps` when the apps are published.
 */
const vouchStages = {
  preview: {
    badge: "early preview",
    note: undefined as string | undefined,
    cta: "Open the preview",
    status: "Early preview",
    tileTag: "early preview",
    tileLink: "Preview",
    highlight: "Early preview",
    about: " It is an early preview.",
  },
  live: {
    badge: undefined,
    note: undefined,
    cta: "Open Vouch",
    status: undefined,
    tileTag: undefined,
    tileLink: "Live",
    highlight: "Job referrals built on proof",
    about: "",
  },
};

export const vouch = vouchStages["preview"];

const vouchUrl = "https://www.usevouch.io/";

export const vouchApps: ShopApps = {
  coming: "iOS and Android apps coming",
  appStore: undefined,
  googlePlay: undefined,
};

export const vouchAppsLine =
  vouchApps.appStore || vouchApps.googlePlay ? "" : ` ${vouchApps.coming}.`;

/**
 * Things Harsh makes to sell. The first one is the flagship. Two show as equal
 * windows; with three or four the flagship keeps the full window and the rest
 * sit on a shelf under it.
 */
export type ShopScreen = { src: string; alt: string };

/** Store links render only once they have a URL. Until one does, `coming` shows. */
export type ShopApps = { coming: string; appStore?: string; googlePlay?: string };

export type ShopProduct = {
  id: string;
  name: string;
  badge?: string;
  tagline: [string, string?];
  pitch: string[];
  link: { label: string; href: string };
  apps?: ShopApps;
  /** Optional small print under the button. */
  note?: string;
  cover: ShopScreen & { width: number; height: number };
  /** Phone screens for the flagship window. Without them it shows the cover. */
  phones?: { wide: [ShopScreen, ShopScreen]; narrow: [ShopScreen, ShopScreen] };
};

export const shopProducts: ShopProduct[] = [
  {
    id: "vouch",
    name: "Vouch",
    badge: vouch.badge,
    tagline: ["Job referrals", "built on proof."],
    pitch: [
      "Paste a job link.",
      "See who could refer you, and why.",
      "You edit the ask, then send it.",
    ],
    link: { label: vouch.cta, href: vouchUrl },
    apps: vouchApps,
    note: vouch.note,
    cover: {
      src: "/assets/vouch-landing.webp",
      alt: "Vouch landing page: Get referred by someone who means it",
      width: 1600,
      height: 956,
    },
    phones: {
      wide: [
        { src: "/assets/vouch-phone-matches.webp", alt: "Vouch screen listing who to ask for a referral" },
        { src: "/assets/vouch-phone-vouch.webp", alt: "Vouch screen where a referrer puts their name to someone's work" },
      ],
      narrow: [
        { src: "/assets/vouch-phone-landing.webp", alt: "Vouch landing page on a phone" },
        { src: "/assets/vouch-phone-vouch.webp", alt: "Vouch screen where a referrer puts their name to someone's work" },
      ],
    },
  },
];

export type Position = {
  title: string;
  duration: string;
  content: ContentBlock[];
  stack?: ProjectStackItem[];
};

export type Experience = {
  id: string;
  organisation: string;
  location?: string;
  logo: string;
  link: string;
  positions: Position[];
};

export const experiences: Experience[] = [
  {
    id: "exp-scalio",
    organisation: "Scalio",
    location: "Bengaluru, India",
    logo: "/assets/scalio.webp",
    link: "https://scalio.app/",
    positions: [
      {
        title: "Developer",
        duration: "Oct 2026 - Dec 2026",
        stack: [
          { name: "TypeScript" },
          { name: "React" },
          { name: "Next.js" },
          { name: "Expo" },
          { name: "Node.js" },
          { name: "PostgreSQL" },
          { name: "Drizzle" },
          { name: "Inngest" },
        ],
        content: [
          {
            segments: [
              {
                type: "text",
                value:
                  "I fucked up the first AI Content Calendar pretty badly. It was a pile of one-shot jobs, and I had not thought about scaling. Rebuilt it into strategies that can run up to 35 days, with copy and static media prepared on a rolling 7-day window across the backend, web, and the iOS and Android apps. Scalio served 1.1M users, 35K of them paying.",
              },
            ],
          },
          {
            segments: [
              {
                type: "text",
                value:
                  "Calendar and Autopilot prepared the next seven days on Inngest, with job priority in the scheduler and the plan stored in PostgreSQL through Drizzle. Deferred work, including Generate Now, could be picked back up without regenerating assets that already finished.",
              },
            ],
          },
          {
            segments: [
              {
                type: "text",
                value:
                  "Stopped a fresh class of 12-hour AI scheduling errors by treating AM/PM and 24-hour times as one input: Zod validation, timezone-aware parsing, and the same saved time in Calendar, List, and previews.",
              },
            ],
          },
          {
            segments: [
              {
                type: "text",
                value:
                  "Hardened image generation around Azure and Znap failures with bounded retries, Retry-After, deadline-aware fallbacks, and terminal-error classification. Fixed 4:5 edits that could crop logos and footers, and added regression coverage for provider validation failures.",
              },
            ],
          },
          {
            segments: [
              {
                type: "text",
                value:
                  "Fixed Facebook and Instagram OAuth races on web, Android, and iOS with duplicate-exchange protection, stale-callback rejection, a check that the connection actually persisted, and reconnects that don't clobber a session that already worked. Also shipped WhatsApp Embedded Signup, OTP request deduplication, and a Kotlin Expo module for Android Auth Tabs.",
              },
            ],
          },
          {
            segments: [
              {
                type: "text",
                value:
                  "Implemented renewal-aware Calendar billing and recovery UX across Next.js and React Native/Expo, distinguishing expired plans from insufficient credits without bypassing subscription entitlements.",
              },
            ],
          },
          {
            segments: [
              {
                type: "text",
                value:
                  "On Maya, tested provider fallbacks across Google, Kie, and fal.ai, checked that an interrupted job can resume without a second charge, and started multilingual evaluation fixtures. Mastra was going in on the agent side. Checks ran through Vitest, physical iOS and Android builds, ngrok, Grafana/Loki, and read-only SQL.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "exp-multibagg",
    organisation: "Multibagg AI",
    logo: "/assets/multibagg-ai.webp",
    link: "https://www.multibagg.ai",
    positions: [
      {
        title: "Founder's Office & AI Engineer",
        duration: "Jan 2025 - Jun 2026",
        stack: [
          { name: "Next.js" },
          { name: "Node.js" },
          { name: "Python" },
          { name: "OpenAI" },
          { name: "Prisma" },
          { name: "PostgreSQL" },
          { name: "Pinecone" },
          { name: "Qdrant" },
          { name: "Redis" },
          { name: "BullMQ" },
          { name: "Grafana" },
          { name: "Azure" },
          { name: "Docker" },
        ],
        content: [
          {
            segments: [
              {
                type: "text",
                value:
                  "Worked directly with the founder to build and scale production AI systems across agent orchestration, retrieval, evaluation, financial data and user-facing product workflows.",
              },
            ],
          },
          {
            segments: [
              {
                type: "text",
                value: "Built core workflows for ",
              },
              {
                type: "link",
                label: "Ask Iris",
                href: "https://www.multibagg.ai/ask-iris",
                previewTitle: "Ask Iris",
                previewDescription:
                  "Multibagg AI's multi-agent investment research assistant.",
              },
              {
                type: "text",
                value:
                  ", a multi-agent investment research assistant that answered 500K+ user queries (",
              },
              {
                type: "link",
                label: "Iris launch",
                href: "https://www.linkedin.com/posts/biased-human_today-we-are-launching-the-most-powerful-ugcPost-7398653952919101440-vvJ_",
                previewTitle: "Ask Iris launch — Multibagg AI",
                previewDescription:
                  "Launch announcement for Iris, Multibagg AI's AI analyst for Indian markets.",
              },
              {
                type: "text",
                value:
                  "). Orchestrated specialized agents and tools for SQL, RAG, web search, citations and streaming across 100K+ documents and 20M+ records.",
              },
            ],
          },
          {
            segments: [
              {
                type: "text",
                value:
                  "Created evaluation harnesses across stock, portfolio, screener, ETF, index and industry agents using custom test sets, LLM-as-a-judge scoring, tool-call and citation validation, latency tracking and failure analysis.",
              },
            ],
          },
          {
            segments: [
              {
                type: "text",
                value:
                  "Built production document-intelligence pipelines for IPO RHPs, ETF factsheets, annual reports, investor presentations and earnings-call transcripts using Docling/OCR, typed schemas, queue workers and structured extraction. Optimized retrieval across ",
              },
              {
                type: "link",
                label: "Pinecone",
                href: "https://www.pinecone.io",
                previewTitle: "Pinecone",
                previewDescription: "Vector database for AI applications.",
              },
              { type: "text", value: " and " },
              {
                type: "link",
                label: "Qdrant",
                href: "https://qdrant.tech",
                previewTitle: "Qdrant",
                previewDescription: "Vector similarity search engine.",
              },
              {
                type: "text",
                value:
                  " with hybrid search, re-ranking, metadata filters and page-level citations, reducing vector infrastructure costs by up to 80%.",
              },
            ],
          },
          {
            segments: [
              {
                type: "text",
                value:
                  "Developed an AI Screener Agent that translates natural-language investing queries into SQL and filter operations, improving reliability through schema mapping, evaluations, logging, guardrails and prompt optimization.",
              },
            ],
          },
          {
            segments: [
              {
                type: "text",
                value:
                  "Built financial and real-time market automation across 300+ ratios and indicators and 6K+ companies, covering news, exchange announcements, transcripts, sentiment, market breadth and sector rotation. The resulting ",
              },
              {
                type: "link",
                label: "automated X posts",
                href: "https://x.com/sinhaharsh12/status/1975865353705320477",
                previewTitle: "Twitter market-news automation",
                previewDescription:
                  "Architecture thread on Multibagg AI's AI-native, high-frequency market updates on X.",
              },
              {
                type: "text",
                value: " reached 3.2M+ impressions in six months.",
              },
            ],
          },
          {
            segments: [
              {
                type: "text",
                value:
                  "Designed and tested Redis Cluster deployments across Docker and Azure VMs, validating primary-replica failover, key-access patterns, deployment behaviour and migration strategy.",
              },
            ],
          },
        ],
      },
    ],
  },
];

export type Education = {
  id: string;
  icon: string;
  title: string;
  degree: string;
  duration: string;
  content: string[];
  link?: string;
};

export const educationList: Education[] = [
  {
    id: "education-1",
    icon: "/assets/iitp-logo.webp",
    title: "Indian Institute of Technology, Patna",
    degree: "Bachelor of Science",
    duration: "Aug 2023 - May 2027",
    content: [
      "Major: Computer Science and Engineering",
      "Minor: Data Science and Artificial Intelligence",
    ],
    link: "https://www.iitp.ac.in/",
  },
];

export type PersonCredit = {
  name: string;
  github?: string;
  twitter?: string;
};

/** Harsh and Charan (pasandida aura, @huesofbanter) on Kaam Ki Baat. */
export const kaamKiBaatPeople: PersonCredit[] = [
  {
    name: "Harsh",
    github: "https://github.com/harshsinha-12",
    twitter: "https://x.com/sinhaharsh12",
  },
  {
    name: "Charan",
    github: "https://github.com/charan-rathore",
    twitter: "https://x.com/huesofbanter",
  },
];

/** Team Scout at Scaler × Wispr Flow: Build for Bharat. */
export const scoutPeople: PersonCredit[] = [
  ...kaamKiBaatPeople,
  { name: "Dhruv" },
];

export type Achievement = {
  id: string;
  icon: string;
  companyIcon?: string;
  photo?: string;
  event: string;
  position: string;
  highlight: string;
  article?: string;
  project?: string;
  youtube?: string;
  github?: string;
  people?: PersonCredit[];
  rotation?: number;
};

// Competitions, awards & certifications — ordered by portfolio weight.
export const achievements: Achievement[] = [
  {
    id: "a-build-for-bharat",
    icon: "/assets/scout-build-for-bharat.webp",
    photo: "/assets/scout-build-for-bharat.webp",
    companyIcon: "/assets/wispr-flow.png",
    event: "Build for Bharat · Scaler × Wispr Flow",
    position: "National Finalist",
    highlight:
      "National finalist out of 1 lakh+ entries nationwide. Built Scout with Charan and Dhruv.",
    project: "https://scout-cloud.vercel.app",
    youtube: "https://youtu.be/_VJEoN7XD5c",
    github: "https://github.com/harshsinha-12/scout",
    people: scoutPeople,
    rotation: 1.1,
  },
  {
    id: "a-build-out-loud",
    icon: "/assets/build-out-loud.webp",
    photo: "/assets/build-out-loud.webp",
    event: "Build Out Loud · Wispr × Bolna",
    position: "Built",
    highlight:
      "Voice-only hackathon in Bengaluru. Built Kaam Ki Baat with Charan.",
    project: "https://kaam-ki-baat-xi.vercel.app",
    github: "https://github.com/harshsinha-12/kaam-ki-baat",
    article: "https://x.com/huesofbanter/status/2122036775095013728",
    people: kaamKiBaatPeople,
    rotation: -1.4,
  },
  {
    id: "a-fintech-olympiad-24",
    icon: "/assets/fintech-olympiad-finale.webp",
    photo: "/assets/fintech-olympiad-finale.webp",
    event: "IFF–FinTech Olympiad '24",
    position: "National Finalist",
    highlight:
      "Top 30 of >1 lakh candidates at the India FinTech Forum olympiad (with IFTA).",
    article:
      "https://www.linkedin.com/posts/harshsinha12_fintecholympiad2024-fintech-nationalfinalist-activity-7259242419387314176-kO12",
    rotation: -2.2,
  },
  {
    id: "a-mine-the-model",
    icon: "/assets/mine-the-model-cert.webp",
    companyIcon: "/assets/iitp-logo.webp",
    photo: "/assets/mine-the-model-cert.webp",
    event: "Mine The Model · Celesta IIT Patna",
    position: "2nd Place",
    highlight:
      "Stock-price ML contest by NJack ML IIT Patna & Cynaptics IIT Indore — beat the benchmark.",
    rotation: 1.8,
  },
  {
    id: "a-summer-of-quant",
    icon: "/assets/cert-summer-of-quant.webp",
    photo: "/assets/cert-summer-of-quant.webp",
    event: "Summer of Quant 2024",
    position: "Certificate of Merit",
    highlight:
      "6-week Elementary & Advanced quant finance programme by Quant Club, IIT Kharagpur.",
    rotation: -1.5,
  },
  {
    id: "a-udemy-ds-bootcamp",
    icon: "/assets/cert-udemy-ds-bootcamp.webp",
    photo: "/assets/cert-udemy-ds-bootcamp.webp",
    event: "Complete DS, ML, DL & NLP Bootcamp",
    position: "Certificate of Completion",
    highlight:
      "101.5-hour Krish Naik bootcamp covering data science, ML, deep learning and NLP.",
    article: "https://ude.my/UC-e70c868b-2859-46b3-92ab-a73e1aa25ade",
    rotation: -1.8,
  },
  {
    id: "a-100xdevs",
    icon: "/assets/cert-100xdevs.webp",
    photo: "/assets/cert-100xdevs.webp",
    event: "100xdevs · 0-100 Full Stack",
    position: "Certificate of Achievement",
    highlight:
      "Completed Harkirat Singh's 0-100 Full Stack Web Development course (Jul 2024).",
    project: "https://100xdevs.com",
    rotation: 2.1,
  },
  {
    id: "a-udemy-math-genai",
    icon: "/assets/cert-udemy-math-genai.webp",
    photo: "/assets/cert-udemy-math-genai.webp",
    event: "Mathematics for Data Science & GenAI",
    position: "Certificate of Completion",
    highlight:
      "23-hour Krish Naik course — maths from basics to advanced for data science and GenAI.",
    article: "https://ude.my/UC-72be0351-7746-4035-a500-aa11a65fb1f6",
    rotation: 1.4,
  },
  {
    id: "a-jpmorgan-forage",
    icon: "/assets/cert-jpmorgan-forage.webp",
    photo: "/assets/cert-jpmorgan-forage.webp",
    event: "JPMorgan Chase · Software Engineering",
    position: "Job Simulation",
    highlight:
      "Forage sim: stock data feed, JPMorgan tools, trader visuals, and an open-source bonus.",
    project: "https://www.theforage.com",
    rotation: 2.4,
  },
  {
    id: "a-coursera-python",
    icon: "/assets/cert-coursera-python.webp",
    photo: "/assets/cert-coursera-python.webp",
    event: "Python Data Structures · UMich",
    position: "Course Certificate",
    highlight:
      "University of Michigan on Coursera — Python data structures (Feb 2024).",
    article: "https://coursera.org/verify/ZLMC62M7TF3D",
    rotation: -2,
  },
  {
    id: "a-coursera-python-intro",
    icon: "/assets/cert-coursera-python-intro.webp",
    photo: "/assets/cert-coursera-python-intro.webp",
    event: "Programming for Everybody · UMich",
    position: "Course Certificate",
    highlight:
      "University of Michigan intro to Python on Coursera (Aug 2023).",
    article: "https://www.coursera.org/account/accomplishments/verify/S55PZXYVJJWM",
    rotation: 1.6,
  },
  {
    id: "a-coursera-dataviz",
    icon: "/assets/cert-coursera-dataviz.webp",
    photo: "/assets/cert-coursera-dataviz.webp",
    event: "Overview of Data Visualization",
    position: "Project Certificate",
    highlight:
      "Coursera guided project on data visualization fundamentals (Aug 2023).",
    article: "https://coursera.org/verify/DP73QZUJ39Z9",
    rotation: -1.2,
  },
];

/** Awards featured in the profile's agent and search-engine representations. */
export const nationalFinalistAchievements = achievements.filter(
  (achievement) => achievement.position === "National Finalist",
);

export type Project = {
  id: string;
  title: string;
  github?: string;
  readme?: string;
  link?: string;
  youtube?: string;
  image?: string;
  status?: string;
  statusSide?: "left" | "right";
  video?: string;
  content: string;
  stack: ProjectStackItem[];
  highlight?: string;
  people?: PersonCredit[];
  /** Short copy for the pinned board. `content` stays the full description. */
  card: ProjectCard;
};

export type ProjectCard = {
  title?: string;
  blurb: string;
  mobileBlurb?: string;
  /** Handwritten line under a pinned tile. */
  tag?: string;
  mobileTag?: string;
  /** Right-hand column of a board row. */
  meta?: string;
  liveLabel?: string;
  /** CSS object-position, for screenshots that need a particular crop. */
  imagePosition?: string;
  /** Proof lines for the featured project, and their one-line small-screen form. */
  facts?: string[];
  mobileFact?: string;
  /** A second repo that shares this row (its own project entry keeps its ID). */
  companion?: { id: string; linkLabel: string };
};

export const projects: Project[] = [
  {
    id: "scout",
    title: "Scout",
    github: "https://github.com/harshsinha-12/scout",
    readme: "https://github.com/harshsinha-12/scout#readme",
    link: "https://scout-cloud.vercel.app",
    youtube: "https://youtu.be/_VJEoN7XD5c",
    image: "/assets/scout.webp",
    status: "National Finalist",
    statusSide: "right",
    card: {
      blurb: "A voice teammate for the shop down the road. Say what you noticed, get a reel where every claim has a source.",
      tag: "National finalist",
      facts: ["1 lakh+ entries nationwide", "Build for Bharat · Scaler × Wispr Flow"],
      mobileFact: "1 lakh+ entries · Build for Bharat",
      meta: "Gemini · Fastify · FFmpeg",
    },
    content:
      "A voice teammate for the shop down the road, built with Charan and Dhruv for Scaler × Wispr Flow: Build for Bharat. National finalist out of 1 lakh+ entries nationwide. The owner says what they noticed, in Hindi, English, or both. Scout learns the shop, studies the ads and the comments, and hands back a reel where every claim has a source. Say it again and only that part runs.",
    highlight: "Build for Bharat · Scaler × Wispr Flow · every claim has a source",
    people: scoutPeople,
    stack: [
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "React" },
      { name: "Fastify" },
      { name: "Supabase" },
      { name: "Gemini" },
      { name: "FFmpeg" },
      { name: "Vercel" },
      { name: "Docker" },
      { name: "Wispr Flow" },
    ],
  },
  {
    id: "vouch",
    title: "Vouch",
    link: vouchUrl,
    image: "/assets/vouch-landing.webp",
    status: vouch.status,
    card: {
      blurb: "Job referrals built on proof. Show the work, then ask.",
      tag: vouch.tileTag,
      liveLabel: vouch.tileLink,
    },
    content:
      "Job referrals built on proof. Build a profile from your work, paste a job link, see who could refer you and why, edit the ask, and send it yourself." +
      vouch.about +
      vouchAppsLine,
    highlight: vouch.highlight,
    stack: [
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Prisma" },
      { name: "PostgreSQL" },
      { name: "Inngest" },
      { name: "Expo" },
    ],
  },
  {
    id: "kaam-ki-baat",
    title: "Kaam Ki Baat",
    github: "https://github.com/harshsinha-12/kaam-ki-baat",
    readme: "https://github.com/harshsinha-12/kaam-ki-baat#readme",
    link: "https://kaam-ki-baat-xi.vercel.app",
    image: "/assets/kaam-ki-baat.webp",
    card: {
      blurb: "Ask what the meeting decided. It answers with the exact line.",
      tag: "Build Out Loud, with Charan",
      mobileTag: "Build Out Loud",
    },
    content:
      "A voice teammate for engineering teams, built with Charan at Build Out Loud in Bengaluru. Glance left for what the meeting decided, face forward to ask the lead, glance right for the exact line. Answers cite their source, and nothing is saved until it is read back.",
    highlight: "Build Out Loud · Wispr × Bolna · proposed is not decided",
    people: kaamKiBaatPeople,
    stack: [
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "React" },
      { name: "GitHub" },
      { name: "Vercel" },
    ],
  },
  {
    id: "tourist",
    title: "Tourist",
    github: "https://github.com/harshsinha-12/tourist",
    readme: "https://github.com/harshsinha-12/tourist#readme",
    link: "https://web-sigma-orpin-64.vercel.app",
    image: "/assets/tourist.webp",
    status: "Work in progress",
    card: {
      blurb: "Your codebase as a village you can watch. Cloud agent in progress.",
      tag: "work in progress",
      mobileTag: "in progress",
    },
    content:
      "Imagine Clash of Clans for your codebase: every file is a village building, and you can watch builders work on it. I'm building a cloud agent to fix issues and open PRs, with six layers of memory and a reinforcement learning loop planned to make its decisions more accurate and cost-efficient.",
    highlight:
      "Runnable city foundation · cloud agent, memory, and learning in progress",
    stack: [
      { name: "TypeScript" },
      { name: "Next.js" },
      { name: "React" },
      { name: "GitHub" },
      { name: "Vitest" },
      { name: "Python" },
      { name: "OpenAI" },
      { name: "Agentic Systems" },
      { name: "LangChain" },
      { name: "LangGraph" },
      { name: "LangSmith" },
      { name: "PostgreSQL" },
      { name: "Redis" },
      { name: "Pinecone" },
      { name: "Qdrant" },
      { name: "Reinforcement learning" },
    ],
  },
  {
    id: "devsweep",
    title: "DevSweep",
    github: "https://github.com/harshsinha-12/dev-sweep",
    readme: "https://github.com/harshsinha-12/dev-sweep#readme",
    image: "/assets/devsweep.webp",
    card: {
      blurb: "Clears rebuildable dev junk on macOS. Trash only.",
      mobileBlurb: "Clears dev junk on macOS",
      meta: "SwiftUI",
    },
    content:
      "A native macOS utility that finds regeneratable developer files: node_modules, build caches, DerivedData, explains why each folder was detected, and moves only the items you approve to Trash.",
    highlight: "Native SwiftUI · Trash-only cleanup, never rm -rf",
    stack: [
      { name: "Swift" },
      { name: "SwiftUI" },
      { name: "macOS" },
    ],
  },
  {
    id: "lidar-room-capture",
    title: "Room FloorPlan",
    github: "https://github.com/harshsinha-12/roomplan",
    readme: "https://github.com/harshsinha-12/roomplan#readme",
    image: "/assets/room-floorplan.webp",
    card: {
      blurb: "iPhone LiDAR floor plans with damage evidence.",
      mobileBlurb: "Floor plans with damage proof",
      tag: "Room AI take-home",
      imagePosition: "50% 24%",
    },
    content:
      "Imagine assessing a house for an insurance claim: every wall and patch of damage needs measuring. This local pipeline uses iPhone LiDAR to map the floor area and room geometry, then computer vision and LLMs to find and classify damage, producing a measured floor plan with evidence for an estimate.",
    highlight:
      "Room AI take-home · geometry owns centimetres, the LLM cannot write wall lengths",
    stack: [
      { name: "Python" },
      { name: "Swift" },
      { name: "OpenAI" },
      { name: "OpenCV" },
      { name: "NumPy" },
      { name: "LiDAR" },
      { name: "Reinforcement learning" },
    ],
  },
  {
    id: "library-survey",
    title: "Library Survey",
    github: "https://github.com/harshsinha-12/library-estimate",
    readme: "https://github.com/harshsinha-12/library-estimate#readme",
    image: "/assets/library-survey.webp",
    card: {
      blurb: "LiDAR walk-through to a replacement-cost report.",
      mobileBlurb: "LiDAR walk to a cost report",
      tag: "replacement-cost survey",
      mobileTag: "cost survey",
    },
    content:
      "An iPhone LiDAR app uses a live AI guide to walk a surveyor through the library's floor plan, damage, shelves, and other objects. Computer vision counts books from their spines; ISBN, barcode, and title evidence help identify editions; web searches draft local prices. After sealing, two models independently review the same evidence, and Jev suggests recapture or human review under fixed rules. An offline reinforcement-learning loop is designed to improve that routing, while a signed report estimates the whole library's replacement cost.",
    highlight:
      "Replacement-cost survey · models propose, they don't write count or money",
    stack: [
      { name: "Swift" },
      { name: "FastAPI" },
      { name: "Redis" },
      { name: "OpenAI" },
      { name: "Cloudflare" },
      { name: "OpenCV" },
      { name: "YOLO" },
      { name: "LiDAR" },
      { name: "Reinforcement learning" },
    ],
  },
  {
    id: "llm-trading-arena-frontend",
    title: "LLM Trading Arena",
    github: "https://github.com/harshsinha-12/-the-llm-trading-arena-frontend",
    readme:
      "https://github.com/harshsinha-12/-the-llm-trading-arena-frontend#readme",
    link: "https://the-llm-trading-arena-frontend.vercel.app",
    image: "/assets/llm-trading-arena.webp",
    card: {
      blurb: "LLMs paper-trade the Nifty 50, with replay.",
      mobileBlurb: "LLMs paper-trade the Nifty 50",
      meta: "app + engine",
      companion: { id: "llm-trading-arena-engine", linkLabel: "Engine" },
    },
    content:
      "An experiment where LLMs paper-trade Nifty 50 stocks using market news, including each story's sentiment and importance, custom technical indicators, quantitative analysis, and portfolio strategies. The read-only dashboard lets you follow their trades, rankings, and portfolio performance, with reproducible Redis-backed replay.",
    highlight: "Frontend · Nifty 50 paper-trading arena",
    stack: [
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Redis" },
      { name: "OpenAI" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    id: "instagram-creative-intelligence",
    title: "Instagram Creative Intelligence",
    github: "https://github.com/harshsinha-12/instagram-analysis",
    readme: "https://github.com/harshsinha-12/instagram-analysis#readme",
    link: "https://instagram-analysis-red.vercel.app",
    image: "/assets/instagram-analysis.webp",
    card: {
      title: "Creative Intelligence",
      blurb: "Public Instagram posts into a strategy report.",
      mobileBlurb: "Instagram posts to strategy",
      meta: "OpenAI · FFmpeg",
    },
    content:
      "A multi-agent analysis pipeline that ranks public Instagram posts, extracts video and audio evidence, and turns measurable creative patterns into an adaptable strategy report.",
    highlight: "Evidence-first analysis · reports, transcripts and frame sampling",
    stack: [
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "OpenAI" },
      { name: "FFmpeg" },
      { name: "Zod" },
    ],
  },
  {
    id: "llm-trading-arena-engine",
    title: "LLM Trading Arena Engine",
    github: "https://github.com/harshsinha-12/the-llm-trading-arena-backend",
    readme:
      "https://github.com/harshsinha-12/the-llm-trading-arena-backend#readme",
    image: "/assets/llm-trading-arena-engine.webp",
    card: {
      blurb: "The engine behind the LLM Trading Arena.",
    },
    content:
      "A TypeScript paper-trading engine for LLMs on the Nifty 50, with technical features, portfolio-aware risk context, Redis state and reproducible execution rules.",
    highlight: "Backend · quantitative features and auditable simulation",
    stack: [
      { name: "TypeScript" },
      { name: "Node.js" },
      { name: "Redis" },
      { name: "BullMQ" },
      { name: "Quant Finance" },
    ],
  },
  {
    id: "go-rabbit",
    title: "Go Rabbit",
    github: "https://github.com/harshsinha-12/go-rabbit",
    readme: "https://github.com/harshsinha-12/go-rabbit#readme",
    link: "https://go-rabbit-sable.vercel.app",
    image: "/assets/go-rabbit.webp",
    card: {
      blurb: "Go issue to validated patch to draft PR.",
      mobileBlurb: "Go issue to draft PR",
      meta: "OpenAI · GitHub",
    },
    content:
      "An agentic contributor assistant that scopes Go issues, scans repositories, generates and validates focused patches, and prepares draft pull requests behind explicit safety gates.",
    highlight: "Issue → validated patch → draft PR",
    stack: [
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "OpenAI" },
      { name: "GitHub" },
      { name: "Zod" },
    ],
  },
];

/** Which project goes where on the pinned board. */
export const projectBoard = {
  featured: "scout",
  /** Three across on wide screens. */
  pinned: ["vouch", "tourist", "kaam-ki-baat"],
  /** Two wider tiles under them. */
  large: ["library-survey", "lidar-room-capture"],
  listed: [
    "llm-trading-arena-frontend",
    "go-rabbit",
    "instagram-creative-intelligence",
    "devsweep",
  ],
};

export const navSections = [
  { id: "profile", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "tech-stack", label: "Tech" },
  { id: "hackathons", label: "Hackathons & Certs" },
  { id: "articles", label: "Writing" },
];
