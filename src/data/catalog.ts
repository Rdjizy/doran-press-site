import { PAYHIP_KEYS } from '../config/store';

export type CatalogCategory = 'Business & Ops' | 'Study & Focus' | 'Free Guides';

export interface PreviewSpread {
  id: string;
  src: string;
  alt: string;
  label: string;
  caption: string;
  spec: string;
  orientation: 'portrait' | 'landscape';
}

export interface ChapterItem {
  num: string;
  title: string;
  page: string;
  summary: string;
}

export interface ChapterPart {
  id: string;
  label: string;
  pageStart: string;
  chapters: ChapterItem[];
}

export interface WorkbookTabSpec {
  tabName: string;
  purpose: string;
  highlights: string[];
}

export interface VaultItemSpec {
  code: string;
  title: string;
  channel: string;
  summary: string;
}

export interface KitBreakdown {
  guideSummary: string;
  guideHighlights: string[];
  workbookTitle?: string;
  workbookIntro?: string;
  workbookTabs?: WorkbookTabSpec[];
  workbookPreviewSrcs?: string[];
  vaultTitle?: string;
  vaultIntro?: string;
  vaultItems?: VaultItemSpec[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Product {
  slug: string;
  seriesCode: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string[];
  categories: CatalogCategory[];
  price: number;
  compareAtPrice?: number;
  badge?: string;
  formatLabel: string;
  formatItems: string[];
  pageCountLabel: string;
  licenseType: 'Single-Business License' | 'Personal Use License';
  licenseSummary: string;
  payhipKey?: string;
  comingSoon?: boolean;
  releaseEta?: string;
  coverVariant: 'forest-field-guide' | 'amber-script-pack' | 'study-planner' | 'study-starter' | 'coming-soon-guide';
  coverSrc?: string;
  coverOrientation?: 'portrait' | 'landscape';
  previews: PreviewSpread[];
  highlights: string[];
  whoIsItFor: string[];
  chapters?: ChapterPart[];
  kitBreakdown?: KitBreakdown;
  productFaqs?: FaqItem[];
}

export const QUIET_ADVANTAGE_SPREADS: PreviewSpread[] = [
  {
    id: 'qa-cover',
    src: '/assets/previews/quiet-advantage/01-cover.png',
    alt: 'The Quiet Advantage front cover — Field Guide Series No. 01',
    label: 'Cover',
    caption:
      'Clothbound-inspired digital edition set in Playfair Display, Inter, and JetBrains Mono for crisp screen reading and US Letter printing.',
    spec: 'PAGE 01 · COVER',
    orientation: 'portrait',
  },
  {
    id: 'qa-toc',
    src: '/assets/previews/quiet-advantage/02-table-of-contents.png',
    alt: 'The Quiet Advantage Table of Contents covering Parts I through IV and Appendices',
    label: 'Table of Contents',
    caption:
      'Ten focused chapters across four operational parts—plus a Copy-Paste Prompt Vault and Plain-English Glossary in the back matter.',
    spec: 'PAGE 03 · NAVIGATION',
    orientation: 'portrait',
  },
  {
    id: 'qa-chart',
    src: '/assets/previews/quiet-advantage/03-ch1-data-chart.png',
    alt: 'Chapter 1 data chart showing 2026 small business AI adoption figures',
    label: '2026 Data Chart',
    caption:
      'Grounded 2026 adoption figures sourced from publicly published U.S. Census Bureau, U.S. Chamber of Commerce, and SBE Council reports.',
    spec: 'CH 01 · DATA VISUAL',
    orientation: 'portrait',
  },
  {
    id: 'qa-blueprints',
    src: '/assets/previews/quiet-advantage/04-ch7-workflow-blueprints.png',
    alt: 'Chapter 7 no-code workflow blueprints with node diagrams',
    label: 'Workflow Blueprints',
    caption:
      'Step-by-step no-code workflow diagrams showing triggers, filters, drafts, and human QA checkpoints using low-cost tools ($0–$65/mo).',
    spec: 'CH 07 · BLUEPRINTS',
    orientation: 'portrait',
  },
  {
    id: 'qa-worksheet',
    src: '/assets/previews/quiet-advantage/05-ch10-printable-worksheet.png',
    alt: 'Chapter 10 printable Time-Leak Audit and rollout worksheet',
    label: 'Audit Worksheet',
    caption:
      'US Letter printable planning sheet designed for clean black-and-white or color office printing during your 14-day rollout.',
    spec: 'CH 10 · WORKSHEET',
    orientation: 'portrait',
  },
  {
    id: 'qa-wb-timeleak',
    src: '/assets/previews/quiet-advantage/workbook-preview-time-leak.png',
    alt: '5-Tab Ops Workbook screenshot showing the Time-Leak Audit tab',
    label: 'Time-Leak Workbook',
    caption:
      'Live Excel and Google Sheets calculator that surfaces weekly hours lost to manual follow-ups, quote chasing, and content drafting.',
    spec: 'XLSX TAB 01 · AUDIT',
    orientation: 'landscape',
  },
  {
    id: 'qa-wb-roi',
    src: '/assets/previews/quiet-advantage/workbook-preview-roi-scorecard.png',
    alt: '5-Tab Ops Workbook screenshot showing the Monthly ROI Scorecard tab',
    label: 'ROI Scorecard',
    caption:
      'Monthly tracking sheet to log hours reclaimed, quote recovery counts, software spend, and net operational return over 12 months.',
    spec: 'XLSX TAB 04 · SCORECARD',
    orientation: 'landscape',
  },
];

export const PRODUCTS: Product[] = [
  {
    slug: 'the-quiet-advantage',
    seriesCode: 'FIELD GUIDE NO. 01',
    title: 'The Quiet Advantage',
    subtitle: 'The Small Business Playbook for AI & Automation',
    shortDescription:
      'A calm, no-hype field guide plus working Excel/Sheets ops workbook and copy-paste scripts for 1–10 person businesses reclaiming 10+ hours a week.',
    fullDescription: [
      'Most small businesses do not suffer from a shortage of software ideas. They suffer from ten-minute interruptions that shred a workday: missed calls during client work, quotes sitting quietly in the inbox, and staring at a blank caption box every Tuesday night.',
      'The Quiet Advantage is built as an antidote to AI hype and tool hoarding. Across 34 tightly formatted pages, a 5-tab Excel/Google Sheets workbook, and a ready-to-paste DOCX/TXT Prompt & Script Vault, you get two or three quiet workflows wired directly into the places where time and leads leak—without coding, agency retainers, or stiff robot messages.',
      'Every diagram, worksheet, and script is engineered for immediate internal use: pick one workflow from Chapter 3 or Chapter 6, run it for 14 days, and measure the hours reclaimed inside the workbook before touching a second tool.',
    ],
    categories: ['Business & Ops'],
    price: 49,
    compareAtPrice: 79,
    badge: 'Launch Edition',
    formatLabel: '34-Page PDF + 5-Tab Excel/Sheets Workbook + DOCX/TXT Prompt Vault',
    formatItems: [
      'The-Quiet-Advantage-SMB-AI-Playbook.pdf (34 pages, US Letter)',
      'The-Quiet-Advantage-Ops-Workbook.xlsx (5 tabs, Excel & Google Sheets)',
      'The-Quiet-Advantage-Prompt-and-Script-Vault.docx (formatted Word doc)',
      'The-Quiet-Advantage-Prompt-and-Script-Vault.txt (instant plain-text copy)',
      'README-START-HERE.txt (quick-start orientation card)',
    ],
    pageCountLabel: '34p · 5 Tabs · Vault',
    licenseType: 'Single-Business License',
    licenseSummary:
      'Read, print worksheets and SOP cards for internal team use, and adapt all prompts, scripts, and email templates inside one business. Reselling, redistributing, or republishing is not permitted.',
    payhipKey: PAYHIP_KEYS['the-quiet-advantage'],
    coverVariant: 'forest-field-guide',
    coverSrc: '/assets/previews/quiet-advantage/01-cover.png',
    coverOrientation: 'portrait',
    previews: QUIET_ADVANTAGE_SPREADS,
    highlights: [
      '10 plain-English chapters organized around real operational bottlenecks',
      '4 complete no-code workflow blueprints with node diagrams ($0–$65/mo stack)',
      '5-tab Excel/Google Sheets workbook with Time-Leak Audit & ROI Scorecard',
      'DOCX & plain-text Prompt & Script Vault ready for ChatGPT, Claude, or Gemini',
      'Printable US Letter worksheets, 60-second QA check, and 1-page VA SOP card',
      'No hype, zero coding required, and honest privacy/compliance guardrails',
    ],
    whoIsItFor: [
      'Solo operators and 1–10 person service, retail, or studio businesses',
      'Owners tired of losing quotes to slow follow-ups or missed calls',
      'Teams wanting a repeatable 1-hour weekly content system without hiring an agency',
      'Practical readers who prefer printable checklists and working spreadsheets over vague theory',
    ],
    chapters: [
      {
        id: 'front',
        label: 'Front Matter — Read This First',
        pageStart: '04',
        chapters: [
          {
            num: 'INTRO',
            title: 'Foreword: Read This Before You Buy Another Tool',
            page: '04',
            summary:
              'Why overwhelm is normal, how to skip directly to your biggest bottleneck, and the single-workflow 14-day rule.',
          },
        ],
      },
      {
        id: 'part1',
        label: 'Part I — The Quiet Shift: How AI Entered the Market',
        pageStart: '05',
        chapters: [
          {
            num: 'CH 01',
            title: 'How AI Quietly Entered Everyday Business',
            page: '05',
            summary:
              'Rule-based tools vs. ML vs. generative AI vs. connected workflows, 2010s–2026 timeline, and real 2026 adoption data.',
          },
          {
            num: 'CH 02',
            title: 'The Hidden Leverage Gap',
            page: '08',
            summary:
              'Three levels of AI use, four side-by-side before/after scenarios, and the weekly time-leak map.',
          },
        ],
      },
      {
        id: 'part2',
        label: 'Part II — Social Media & Audience Reach on Autopilot',
        pageStart: '11',
        chapters: [
          {
            num: 'CH 03',
            title: 'The 1-Hour Weekly Content Engine',
            page: '11',
            summary:
              'The 1-to-5 repurposing pipeline, anti-AI-slop writing rules, and three worked prompt frameworks.',
          },
          {
            num: 'CH 04',
            title: 'Reaching Strangers Without Living on Your Phone',
            page: '14',
            summary:
              'Five-platform organic field guide, 3-second hook formulas, Mon–Sat rhythm, and printable batching grid.',
          },
          {
            num: 'CH 05',
            title: 'Turning Views Into Leads (Freebies & Welcome Emails)',
            page: '17',
            summary:
              '1-page lead magnet ideas, link placement strategy, funnel map, and the complete 4-day email sequence.',
          },
        ],
      },
      {
        id: 'part3',
        label: 'Part III — Sales, Operations & Daily Admin Automation',
        pageStart: '19',
        chapters: [
          {
            num: 'CH 06',
            title: 'Plugging the Revenue Leaks',
            page: '19',
            summary:
              'Missed-call text-back, 3-touch open-quote follow-up, and post-job review/referral automation.',
          },
          {
            num: 'CH 07',
            title: 'Building Your Lean, Low-Cost Automation Stack',
            page: '21',
            summary:
              'The 5-layer stack ($0–$65/mo) and four complete no-code workflow blueprints with node diagrams.',
          },
          {
            num: 'CH 08',
            title: 'AI vs. Virtual Assistant vs. Owner',
            page: '24',
            summary:
              'Three-zone delegation quadrant, handoff boundaries, and a ready-to-copy 1-page SOP card template.',
          },
        ],
      },
      {
        id: 'part4',
        label: 'Part IV — Guardrails, Quality & Your 14-Day Launch',
        pageStart: '26',
        chapters: [
          {
            num: 'CH 09',
            title: 'The No-Disaster Rulebook (Privacy, Accuracy & Trust)',
            page: '26',
            summary:
              'Red-line privacy rules, the 60-second human QA check, honest disclosure, and human escalation rules.',
          },
          {
            num: 'CH 10',
            title: 'Your 14-Day Rollout Plan & Action Worksheets',
            page: '28',
            summary:
              '30-minutes-a-day launch calendar plus printable Time-Leak Audit and Monthly ROI Scorecard.',
          },
        ],
      },
      {
        id: 'appendix',
        label: 'Back Matter & Printable Reference Vault',
        pageStart: '31',
        chapters: [
          {
            num: 'APP A',
            title: 'The Copy-Paste Prompt & Script Vault',
            page: '31',
            summary:
              'Five ready-to-paste prompt cards: Voice, FAQ-to-Post, Quote Follow-Up, Review Replies, and SOPs.',
          },
          {
            num: 'APP B',
            title: 'Plain-English AI & Automation Glossary',
            page: '33',
            summary:
              'Twelve core terms translated into plain owner language with concrete small-business examples.',
          },
        ],
      },
    ],
    kitBreakdown: {
      guideSummary:
        'A print-ready 34-page US Letter PDF written specifically for small business owners—zero jargon walls, generous margins, 12 bespoke diagrams, and 3 printable worksheets.',
      guideHighlights: [
        'Part I: Plain-English market shifts & 2026 small-business adoption data',
        'Part II: 1-hour weekly content engine, organic field guide & 4-day welcome emails',
        'Part III: Missed-call recovery, quote follow-up, $0–$65/mo stack & VA delegation',
        'Part IV: Privacy red-lines, 60-second human QA check & 14-day rollout calendar',
        'Appendix A & B: Copy-paste prompt cards + 12-term owner glossary',
      ],
      workbookTitle: 'The Quiet Advantage — 5-Tab Ops Workbook (.xlsx)',
      workbookIntro:
        'Built cleanly for Microsoft Excel and 1-click import into Google Sheets (File → Import → Upload). Color-coded input cells, automated totals, and zero fragile macros.',
      workbookTabs: [
        {
          tabName: '0_Start_Here',
          purpose: 'Quick orientation, color-coding legend, and 14-day launch rules.',
          highlights: ['Setup checklist', 'Input vs. formula cell key', 'Workflow priority note'],
        },
        {
          tabName: '1_Time_Leak_Audit',
          purpose: 'Quantify weekly hours and estimated cost lost to repetitive admin.',
          highlights: ['Auto-summed weekly & monthly hours', 'Category breakdown', 'Top-3 bottleneck ranking'],
        },
        {
          tabName: '2_Master_Leads_Quotes_CRM',
          purpose: 'Simple spreadsheet CRM to track inquiries, missed calls, and open quotes.',
          highlights: ['Follow-up status tags', 'Touch 1 / 2 / 3 tracking', 'Quote value pipeline sum'],
        },
        {
          tabName: '3_Content_Approval_Queue',
          purpose: 'Batch and review a full week of social posts before anything publishes.',
          highlights: ['1-to-5 repurposing slots', 'Human QA sign-off box', 'Platform & hook tracker'],
        },
        {
          tabName: '4_Monthly_ROI_Scorecard',
          purpose: 'Track hours saved, quotes recovered, tool spend, and net monthly gain.',
          highlights: ['12-month trend table', 'Software spend log', 'Realistic ROI calculation'],
        },
      ],
      workbookPreviewSrcs: [
        '/assets/previews/quiet-advantage/workbook-preview-time-leak.png',
        '/assets/previews/quiet-advantage/workbook-preview-roi-scorecard.png',
      ],
      vaultTitle: 'Copy-Paste Prompt & Script Vault (.docx + .txt)',
      vaultIntro:
        'Delivered in both formatted Word (.docx) and frictionless plain-text (.txt) so you can paste directly into ChatGPT, Claude, Gemini, your email platform, or your business texting app.',
      vaultItems: [
        {
          code: 'SCRIPT 01',
          title: '60-Second Missed-Call SMS Text-Back',
          channel: 'SMS / Voicemail Recovery',
          summary: 'Warm, human-sounding instant replies that book a callback or quote request without sounding robotic.',
        },
        {
          code: 'SCRIPT 02',
          title: '3-Touch Open-Quote Follow-Up Sequence',
          channel: 'Email & SMS',
          summary: 'Polite Day 2, Day 5, and Day 10 check-ins designed to recover stalled estimates without pushy discounts.',
        },
        {
          code: 'SCRIPT 03',
          title: 'Complete 4-Day Welcome Email Sequence',
          channel: 'Email / Lead Nurture',
          summary: 'Fill-in-the-blank nurture sequence turning a 1-page freebie download into a trust-building consultation ask.',
        },
        {
          code: 'PROMPT 04',
          title: 'Anti-Slop Brand Voice & FAQ-to-Post Cards',
          channel: 'ChatGPT / Claude / Gemini',
          summary: 'Structured prompts that extract your real customer stories and keep AI drafts sounding like you.',
        },
        {
          code: 'SOP 05',
          title: '1-Page Virtual Assistant Handoff Card',
          channel: 'Team Delegation',
          summary: 'Clear boundaries defining what AI drafts, what a VA prepares, and what only the owner approves.',
        },
      ],
    },
    productFaqs: [
      {
        question: 'Do I need coding skills or expensive monthly subscriptions?',
        answer:
          'No. Every workflow in Chapter 7 is mapped out using no-code tools that start at $0–$65/month total. You can run the workbook in free Google Sheets or existing Excel, and paste the prompts into any standard AI chat tool.',
      },
      {
        question: 'What exact files are inside the instant ZIP download?',
        answer:
          'You receive the 34-page US Letter PDF playbook, the 5-tab .xlsx Ops Workbook (Excel & Google Sheets compatible), the Prompt & Script Vault in both .docx and plain .txt formats, plus a README quick-start guide.',
      },
      {
        question: 'Is this legal, tax, or compliance advice for automated texting?',
        answer:
          'No. This is an independent operational playbook. Rules covering automated SMS/email outreach (such as TCPA, CAN-SPAM, or GDPR) vary by location and industry, so always verify local requirements before enabling automated messaging.',
      },
    ],
  },
  {
    slug: 'missed-call-quote-script-pack',
    seriesCode: 'FREE OPERATOR PACK',
    title: '60-Second Missed-Call & Quote Recovery Script Pack',
    subtitle: 'Instant SMS & Email Templates to Plug Common Revenue Leaks',
    shortDescription:
      'A crisp 2-page print-ready PDF packed with natural, non-pushy missed-call text-back replies and 3-touch open-quote follow-up scripts you can deploy today.',
    fullDescription: [
      'When a potential customer calls while you are on a job or in a meeting, most hang up without leaving a voicemail and dial the next business on Google. A calm, human 60-second text-back keeps the conversation alive without sounding automated.',
      'This free 2-page print-ready PDF lifts the core recovery templates straight from our flagship Field Guide Series so you can pin them beside your desk, save them in your phone shortcuts, or drop them into your CRM today.',
    ],
    categories: ['Free Guides', 'Business & Ops'],
    price: 0,
    badge: 'Free Download',
    formatLabel: '2-Page Print-Ready PDF',
    formatItems: [
      'FREE-Missed-Call-and-Quote-Recovery-Scripts.pdf (2 pages, US Letter)',
      'Instant copy-ready SMS & email wording',
      'Clean print layout for desk pinning or team sharing',
    ],
    pageCountLabel: '2 Printable Pages',
    licenseType: 'Single-Business License',
    licenseSummary:
      'Free to download, print, and customize inside your own business. Do not resell or redistribute as a standalone commercial template.',
    payhipKey: PAYHIP_KEYS['missed-call-quote-script-pack'],
    coverVariant: 'amber-script-pack',
    coverSrc: '/assets/previews/quiet-advantage/freebie-preview-1.png',
    coverOrientation: 'portrait',
    previews: [
      {
        id: 'free-script-1',
        src: '/assets/previews/quiet-advantage/freebie-preview-1.png',
        alt: '60-Second Missed-Call and Quote Recovery Script Pack preview page',
        label: 'Page 1 Preview',
        caption:
          '2-page operator sheet featuring missed-call SMS text-back scripts, open-quote check-ins, and quick customization prompts.',
        spec: 'FREE PACK · PAGE 01',
        orientation: 'portrait',
      },
    ],
    highlights: [
      '3 natural missed-call SMS replies (during jobs, after hours, busy line)',
      '3-touch open-quote follow-up wording that avoids awkward discounting',
      'Plain-English timing guide so follow-ups feel helpful rather than spammy',
      'Formatted cleanly for US Letter printing or quick phone copy-paste',
    ],
    whoIsItFor: [
      'Home service pros, trades, clinics, consultants, and appointment-based shops',
      'Solo owners who miss calls while actively serving clients',
      'Anyone who wants a fast win before picking up The Quiet Advantage complete kit',
    ],
  },
  {
    slug: 'course-catch-up-sprint-planner',
    seriesCode: 'STUDY SYSTEM NO. 01',
    title: 'Course Catch-Up Sprint Planner',
    subtitle: '5-Day & 21-Day Phone-Free Study Plan (Printable PDF + GoodNotes)',
    shortDescription:
      'A focused 6-page printable planner built around 45-minute phone-free blocks and notes-closed recall—so you catch up on real exam material without all-nighters.',
    fullDescription: [
      'Behind on lectures, buried in browser tabs, and staring at your syllabus at 11:47 PM? Starting from Week 1 and rewatching 90-minute recordings at 1× speed is the fastest way to stay behind.',
      'The Course Catch-Up Sprint Planner replaces guilt and guesswork with a calm, concrete system: sort every missed lecture into P1 (On the Exam) through P4 (Skip), run realistic 45-minute phone-free blocks, and track what sticks with built-in notes-closed quizzes and a Day 1 / Day 3 / Day 7 exam review tracker.',
    ],
    categories: ['Study & Focus'],
    price: 2,
    badge: 'Study Edition',
    formatLabel: '6-Page Printable PDF + GoodNotes Ready',
    formatItems: [
      'Course-Catch-Up-Sprint-Planner.pdf (6 US Letter pages)',
      'Easy-on-ink teal & amber print design',
      'Works on paper or imported into GoodNotes / Notability',
    ],
    pageCountLabel: '6 Printable Pages',
    licenseType: 'Personal Use License',
    licenseSummary:
      'Licensed for personal study and printing as many extra copies as you need for your own classes. Not for classroom redistribution or commercial resale.',
    payhipKey: PAYHIP_KEYS['course-catch-up-sprint-planner'],
    coverVariant: 'study-planner',
    coverSrc: '/assets/previews/course-catch-up/preview-1.png',
    coverOrientation: 'landscape',
    previews: [
      {
        id: 'ccu-p1',
        src: '/assets/previews/course-catch-up/preview-1.png',
        alt: 'Course Catch-Up Sprint Planner pages 1 and 2 preview',
        label: 'Pages 1–2 Spread',
        caption:
          'Cover & Class Overview table paired with the 16-row Priority Catch-Up List (P1–P4) and Daily Block Math calculator.',
        spec: 'PAGES 01–02 · TRIAGE',
        orientation: 'landscape',
      },
      {
        id: 'ccu-p2',
        src: '/assets/previews/course-catch-up/preview-2.png',
        alt: 'Course Catch-Up Sprint Planner interior plans and study sheet preview',
        label: 'Plans & Study Sheets',
        caption:
          '5-Day Quick Catch-Up Plan, 21-Day Steady Catch-Up Grid, reusable 45-Min Phone-Free Study Sheet, and Exam Review Tracker.',
        spec: 'PAGES 03–06 · SPRINTS',
        orientation: 'landscape',
      },
    ],
    highlights: [
      '16-row Catch-Up List with P1/P2/P3/P4 exam priority sorting & daily math check',
      '5-Day Quick Catch-Up Plan (20 focused blocks + color-in progress bar)',
      '21-Day Steady Catch-Up Plan with built-in rest days & no-guilt reset rule',
      'Reusable 45-Minute Phone-Free Study Sheet with notes-closed recall box',
      '14-topic Exam Review Tracker (Day 1 / Day 3 / Day 7 / Before Test)',
    ],
    whoIsItFor: [
      'University and high-school students catching up after illness, work shifts, or burnout',
      'Online course learners trying to finish backlogged modules steadily',
      'Paper-and-pen or iPad (GoodNotes / Notability) planners who hate fluff layouts',
    ],
    chapters: [
      {
        id: 'ccu-pages',
        label: 'Complete 6-Page Kit Contents',
        pageStart: '01',
        chapters: [
          {
            num: 'PG 01',
            title: 'Cover & What You’re Behind On',
            page: '01',
            summary: '4-step catch-up overview, 6-class summary table, and printable Phone-Free Rules you can sign.',
          },
          {
            num: 'PG 02',
            title: 'Catch-Up List (16 Items + Daily Math)',
            page: '02',
            summary: 'Sort missed lectures and readings into P1–P4 with Watch, Notes, Quiz, and Done checkboxes.',
          },
          {
            num: 'PG 03',
            title: '5-Day Quick Catch-Up Plan',
            page: '03',
            summary: '20 focused study blocks (4 × 45 min/day) with a 25-box progress bar and focus ratings.',
          },
          {
            num: 'PG 04',
            title: '21-Day Steady Catch-Up Plan',
            page: '04',
            summary: 'Full 3-week grid with weekly goals, 30-block tracker, and "Missed a Day?" no-guilt reset rule.',
          },
          {
            num: 'PG 05',
            title: '45-Min Phone-Free Study Sheet',
            page: '05',
            summary: 'Print a stack of these: 0–45 min timeline, Before You Start checklist, recall box, and Later List.',
          },
          {
            num: 'PG 06',
            title: 'Exam Review Tracker',
            page: '06',
            summary: '14-topic spaced review schedule (Day 1 / 3 / 7 / Test), readiness dots, and Last 48 Hours checklist.',
          },
        ],
      },
    ],
  },
  {
    slug: 'course-catch-up-starter-sheet',
    seriesCode: 'FREE STARTER SHEET',
    title: '1-Page Course Catch-Up Starter Sheet',
    subtitle: 'Your First 45-Minute Phone-Free Catch-Up Block on One Printable Page',
    shortDescription:
      'A fast, distraction-free 1-page printable starter sheet to triage your biggest exam priority and knock out your first focused block tonight.',
    fullDescription: [
      'Not sure if you need a full 6-page sprint system yet? Start with one clean page tonight.',
      'This free 1-page starter sheet distills our priority sorting method (P1 On the Exam through P4 Skip) and includes a single 45-minute phone-free block guide so you can go from overwhelmed to one concrete checkmark before bed.',
    ],
    categories: ['Free Guides', 'Study & Focus'],
    price: 0,
    badge: 'Live Free Download',
    formatLabel: '1-Page Printable PDF',
    formatItems: [
      'FREE-Course-Catch-Up-Quick-Start-Sheet.pdf (1 page, US Letter)',
      'Instant digital download via Payhip overlay (no credit card required)',
      'Print at 100% scale or import into GoodNotes',
    ],
    pageCountLabel: '1 Printable Page',
    licenseType: 'Personal Use License',
    licenseSummary:
      'Free for personal use and printing. Share the link with a friend who needs a calm way to catch up before exams.',
    payhipKey: PAYHIP_KEYS['course-catch-up-starter-sheet'],
    coverVariant: 'study-starter',
    coverSrc: '/assets/previews/course-catch-up/preview-1.png',
    coverOrientation: 'landscape',
    previews: [
      {
        id: 'ccu-free-1',
        src: '/assets/previews/course-catch-up/preview-1.png',
        alt: 'Preview showing the priority sorting layout from the Course Catch-Up system',
        label: 'System Layout Preview',
        caption:
          'Built on the same P1–P4 triage grid and 45-minute phone-free rhythm as the full 6-page Course Catch-Up Sprint Planner.',
        spec: 'FREE STARTER · 1 PAGE',
        orientation: 'landscape',
      },
    ],
    highlights: [
      'Live instant Payhip download ($0 — zero payment details required)',
      'P1–P4 priority legend so you stop wasting hours on low-value slides',
      'Quick 45-minute block breakdown: 25 min study + 10 min notes-closed recall',
      'Easy-on-ink printable design sized for US Letter paper',
    ],
    whoIsItFor: [
      'Students facing an upcoming test who need one clean sheet right now',
      'Anyone testing the Course Catch-Up Sprint method before upgrading to the 6-page kit',
    ],
  },
  {
    slug: 'solo-client-ops-manual',
    seriesCode: 'FIELD GUIDE NO. 02',
    title: 'The Solo Client Ops Manual',
    subtitle: 'Onboarding, Scope Boundaries & Calm Delivery for Independent Studios',
    shortDescription:
      'Our next independent operational edition: practical intake checklists, scope-change scripts, and handoff trackers for 1–5 person client businesses.',
    fullDescription: [
      'Currently in editorial production at Doran Press. Expect the same clothbound-inspired print formatting, working spreadsheet trackers, and plain-English operator scripts introduced in Field Guide No. 01.',
    ],
    categories: ['Business & Ops'],
    price: 0,
    badge: 'Coming Soon',
    formatLabel: 'PDF Field Guide + Client Portal Tracker (In Production)',
    formatItems: ['Release target: Q2 2026', 'Includes printable intake & scope-change cards'],
    pageCountLabel: 'In Editorial Production',
    licenseType: 'Single-Business License',
    licenseSummary: 'License terms will match Field Guide No. 01 upon release.',
    comingSoon: true,
    releaseEta: 'Q2 2026',
    coverVariant: 'coming-soon-guide',
    previews: [],
    highlights: [],
    whoIsItFor: [],
  },
];

export const STORE_FAQS: FaqItem[] = [
  {
    question: 'How are Doran Press digital kits delivered?',
    answer:
      'Every purchase and free download is delivered immediately after checkout through our Payhip checkout overlay—no waiting for shipping and no subscription portal to manage. Paid kits arrive as a clean, organized ZIP archive with PDF, spreadsheet, and script files ready to open locally.',
  },
  {
    question: 'Do the Excel workbooks work in Google Sheets?',
    answer:
      'Yes. All `.xlsx` workbooks are built without fragile macros so they open smoothly in Microsoft Excel, Apple Numbers, or free Google Sheets (via File → Import → Upload).',
  },
  {
    question: 'Can I buy more than one guide in a single checkout?',
    answer:
      'Yes. Use "Add to Bag" on any edition, open the Bag drawer in the top navigation bar, and proceed to checkout. Single-item orders open our fast on-site Payhip overlay; multi-item bags route cleanly to Payhip’s combined multi-item checkout.',
  },
  {
    question: 'What is the difference between a Single-Business and Personal license?',
    answer:
      'Business & Ops kits carry a Single-Business License: you may read, print worksheets/SOPs for internal team use, and adapt scripts directly inside one business. Study & Focus editions carry a Personal Use License for your own study and printing. Neither license allows reselling or redistributing the templates.',
  },
  {
    question: 'Do you make guaranteed revenue or grade promises?',
    answer:
      'Never. Every Doran Press edition is an independent practical guide and template system—not legal, tax, medical, or financial advice, and not a guarantee of specific revenue or academic outcomes. Check local regulations before enabling automated SMS or email outreach.',
  },
];

export const getProductBySlug = (slug: string): Product | undefined =>
  PRODUCTS.find((p) => p.slug === slug);

export const getProductsByCategory = (category: 'All Editions' | CatalogCategory): Product[] => {
  if (category === 'All Editions') return PRODUCTS;
  return PRODUCTS.filter((p) => p.categories.includes(category));
};

export const getFreeProducts = (): Product[] =>
  PRODUCTS.filter((p) => !p.comingSoon && p.price === 0);
