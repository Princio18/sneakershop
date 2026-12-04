export const TIMING = {
  CYCLE_MS: 8000,
  BG_LEAD_MS: 900,
  BG_FADE_MS: 1800,
  SHOE_EXIT_MS: 900,
  SHOE_ENTER_MS: 1100,
  TEXT_FADE_MS: 500,
  STRIPE_STAGGER_MS: 60,
} as const;

export const FX = {
  FLOAT_PERIOD_S: 4,
  FLOAT_AMP: 'clamp(6px, 0.9vh, 8px)',
  PARALLAX_TAU_S: 0.2,
  CURSOR_TAU_S: 0.08,
  GRAIN_OPACITY: 0.03,
  NAV_SCROLL_THRESHOLD_PX: 24,
  ENABLE_CUSTOM_CURSOR: true,
  ENABLE_REFLECTION: false,
} as const;

export const IMAGE_WIDTHS = [640, 960, 1280] as const;

export const IMAGE_SIZES = '(max-width: 640px) 70vw, 33vw';

export const BRAND = {
  name: 'Sneaker Shop',
  url: 'https://example.com/',
} as const;
