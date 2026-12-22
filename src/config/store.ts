export const STORE_CONFIG = {
  brandName: 'Doran Press',
  tagline:
    'Practical Field Guides, Playbooks & Operational Toolkits — Built to Be Used, Not Just Read.',
  supportEmail: 'hello@doranpress.com',
  publisherYear: 2026,
  /**
   * Optional Meta Pixel ID for Facebook/Instagram Ads conversion tracking.
   * Set VITE_META_PIXEL_ID in your .env or Cloudflare Pages environment variables.
   * When empty, all analytics calls safely no-op.
   */
  metaPixelId: (import.meta.env.VITE_META_PIXEL_ID || '').trim(),
} as const;

/**
 * CENTRAL PAYHIP PRODUCT KEYS (ALL LIVE & VERIFIED IN PAYHIP DASHBOARD)
 * Products with live keys invoke Payhip's on-site checkout overlay directly.
 * Any future product using a `REPLACE_WITH_...` placeholder automatically opens
 * the Demo Checkout Preview modal so local testing never hits a 404.
 */
export const PAYHIP_KEYS = {
  /** Flagship Paid Kit — $10 Limited Offer (Reg. $49) (https://payhip.com/b/b2fqv) */
  'the-quiet-advantage': 'b2fqv',

  /** Free Lead Magnet — $0 2-Page PDF (https://payhip.com/b/dzcla) */
  'missed-call-quote-script-pack': 'dzcla',

  /** Study & Focus Paid Kit — $2 Printable PDF (https://payhip.com/b/mUuO3) */
  'course-catch-up-sprint-planner': 'mUuO3',

  /** Free Study Starter Sheet — $0 1-Page PDF (https://payhip.com/b/1ZbQ2) */
  'course-catch-up-starter-sheet': '1ZbQ2',
} as const;

export type PayhipProductSlug = keyof typeof PAYHIP_KEYS;
