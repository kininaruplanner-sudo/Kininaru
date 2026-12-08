/**
 * Kininaru Planner — theme tokens.
 *
 * Single source of truth for the refreshed dark, periwinkle-accented
 * design system. Import this from Tailwind config, CSS variables
 * consumers, or any component that needs a colour token.
 *
 * Palette overview:
 *  - Deep near-black surfaces (bg, panel, card, hover) for visual depth.
 *  - Periwinkle-blue accent (#61BF F7 / 7091CD) as the primary brand hue.
 *  - Subtle accents only (glow, tinted surfaces), no busy gradients.
 *  - High-contrast near-white ink for readability.
 */

// ── Surface tokens ──────────────────────────────────────────────────────
export const surface = {
  bg:           '#000000',        // root background (dark base)
  bgElevated:   '#060a14',        // elevated panels / hero backdrop layers
  panel:        '#0a101c',         // cards, chips, input surfaces
  card:         '#0e1624',        // primary card fill
  hover:        '#162234',        // card hover / secondary fill
  active:       '#22324a',        // selected / pressed state
  border:       '#26364c',        // subtle borders
  borderStrong: '#364c66',        // strong / focused borders
}

// ── Ink tokens ───────────────────────────────────────────────────────────
export const ink = {
  primary:   '#f0f7ff',   // body / headings (near-white)
  secondary: '#b0c0d4',   // labels, captions, muted text
  tertiary:  '#7688a2',   // placeholders, hints, dividers
  disabled:  '#56667e',
  onAccent:  '#060d16',   // text on accent-coloured surfaces
}

// ── Accent tokens ────────────────────────────────────────────────────────
export const accent = {
  50:  '#f1f8ff',
  100: '#dde7ff',
  200: '#bcd9ff',
  300: '#97c0ff',
  400: '#6db4ff',
  500: '#61bff7',    // primary accent (periwinkle)
  600: '#7091cd',    // stronger accent for hover emphasis
  700: '#597ab3',
  800: '#4c699a',
  900: '#425c82',
  ink: '#060d16',     // recommended text colour on accent backgrounds
}

// ── Semantic tokens ──────────────────────────────────────────────────────
export const semantic = {
  success:   '#60eba8',
  warning:   '#ffd773',
  destructive:'#f76767',
  info:      '#87c5ff',
}

// ── Shadow tokens (CSS values, kept string for convenience) ──────────────
export const shadow = {
  sm:       '0 1px 3px rgba(0,0,0,.35), 0 1px 2px rgba(0,0,0,.30)',
  md:       '0 4px 12px rgba(0,0,0,.45), 0 1px 3px rgba(0,0,0,.30)',
  lg:       '0 12px 32px rgba(0,0,0,.55), 0 3px 8px rgba(0,0,0,.35)',
  glow:     '0 0 24px rgba(97,191,247,.25), 0 0 48px rgba(97,191,247,.10)',
  elevation:'0 12px 32px rgba(0,0,0,.55), 0 0 0 1px rgba(97,191,247,.10), var(--kt-shadow-lg)',
} as const

// ── Border radius ────────────────────────────────────────────────────────
export const radius = {
  sm: '8px',
  md: '14px',
  lg: '22px',
  xl: '32px',
  pill: '9999px',
}

export type ThemeTokens = typeof surface & typeof ink & typeof accent & typeof semantic & typeof shadow & typeof radius
