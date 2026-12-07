/**
 * AVATAR Design System Tokens (06°S DNA)
 * Split-A 22°, Sang Saka Merah, Perak Kapur, WIB
 * Kinetic, cheeky but clean — enterprise grade.
 */

export const splitA = {
  /** 22° signature skew used across split-highlight, route slash, notched borders */
  angle: -22,
} as const;

export const colors = {
  // Sang Saka Merah — primary brand
  merah: "#CE1126",
  merahDark: "#A00E1E",
  merahLight: "#FDECEC",
  merahBorder: "#B9101C",

  // Perak Kapur — neutral surface scale
  perak: "#F5F5F0",
  perakDark: "#E8E6E0",
  perakBorder: "#D4D0C8",
  perakMuted: "#8B8680",
  perakInk: "#3D3A36",

  // Obsidian — dark mode surface
  obsidian: "#0F1012",
  obsidianSurface: "#151619",
  obsidianBorder: "#1D1E22",
  obsidianMuted: "#6E6D6C",

  // Accents
  amber: "#F59E0B",
  amberDark: "#B45309",
  emerald: "#10B981",
  emeraldDark: "#059669",
  violet: "#8B5CF6",
  violetDark: "#7C3AED",
  cyan: "#06B6D4",
  cyanDark: "#0891B2",

  // Semantic
  success: "#10B981",
  warning: "#F59E0B",
  error: "#CE1126",
  info: "#06B6D4",
} as const;

export const spacing = {
  1: "4px",
  2: "8px",
  3: "12px",
  4: "16px",
  5: "20px",
  6: "24px",
  8: "32px",
  10: "40px",
  12: "48px",
  16: "64px",
  fluidSm: "clamp(12px, 2vw, 24px)",
  fluidMd: "clamp(24px, 4vw, 48px)",
  fluidLg: "clamp(48px, 8vw, 96px)",
} as const;

export const typography = {
  fontSans: '"IBM Plex Sans", system-ui, -apple-system, sans-serif',
  fontSansCondensed:
    '"IBM Plex Sans Condensed", system-ui, -apple-system, sans-serif',
  fontMono: '"IBM Plex Mono", ui-monospace, SFMono-Regular, monospace',
  fontDisplay:
    '"IBM Plex Sans Condensed", system-ui, -apple-system, sans-serif',

  // Fluid type scale with CSS clamp()
  display: "clamp(48px, 8vw, 96px)",
  h1: "clamp(36px, 5vw, 64px)",
  h2: "clamp(28px, 4vw, 48px)",
  h3: "clamp(22px, 3vw, 36px)",
  h4: "clamp(20px, 2.5vw, 32px)",
  body: "16px",
  bodyLg: "clamp(18px, 3vw, 24px)",
  bodySm: "14px",
  bodyXs: "13px",
  mono: "13px",
  monoSm: "11px",
  label: "11px",
  labelLg: "13px",
} as const;

export const motion = {
  springShutter: [0.16, 1, 0.3, 1],
  springRoute: [0.76, 0, 0.24, 1],
  springButton: [0.16, 1, 0.3, 1],
  springCard: [0.22, 1, 0.36, 1],

  durationFast: 160,
  durationNormal: 260,
  durationSlow: 400,
  durationShutter: 540,
  durationRoute: 380,

  staggerFast: 50,
  staggerNormal: 75,
  staggerSlow: 100,
} as const;

export const borderRadius = {
  sm: "4px",
  md: "8px",
  lg: "12px",
  xl: "16px",
  full: "9999px",
} as const;

export const shadows = {
  sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
  lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
  merah: "0 0 0 1px #CE1126, 0 8px 24px -4px rgb(206 17 38 / 0.35)",
} as const;

export const zIndex = {
  hide: -1,
  base: 0,
  docked: 10,
  dropdown: 100,
  sticky: 200,
  modal: 300,
  popover: 400,
  tooltip: 500,
  toast: 600,
  overlay: 1000,
} as const;

export const transitions = {
  mechanical: `all ${spacing[6]}ms cubic-bezier(${motion.springShutter.join(", ")})`,
  smooth: `all ${spacing[6]}ms cubic-bezier(0.16, 1, 0.3, 1)`,
  route: `transform ${motion.durationRoute}ms cubic-bezier(${motion.springRoute.join(", ")})`,
  focus: "outline-offset 0.16ms ease",
} as const;

export const cssVariables = {
  "--color-background": "var(--paper)",
  "--color-foreground": "var(--ink)",
  "--color-merah": colors.merah,
  "--color-merah-dark": colors.merahDark,
  "--color-merah-light": colors.merahLight,
  "--color-perak": colors.perak,
  "--color-perak-dark": colors.perakDark,
  "--color-perak-border": colors.perakBorder,
  "--color-obsidian": colors.obsidian,
  "--color-obsidian-surface": colors.obsidianSurface,
  "--color-amber": colors.amber,
  "--color-emerald": colors.emerald,
  "--color-violet": colors.violet,
  "--color-cyan": colors.cyan,
  "--radius-sm": borderRadius.sm,
  "--radius-md": borderRadius.md,
  "--radius-lg": borderRadius.lg,
  "--radius-xl": borderRadius.xl,
  "--radius-full": borderRadius.full,
  "--shadow-merah": shadows.merah,
  "--z-toast": zIndex.toast,
  "--z-overlay": zIndex.overlay,
  "--motion-shutter": transitions.mechanical,
  "--motion-route": transitions.route,
  "--font-sans": typography.fontSans,
  "--font-sans-condensed": typography.fontSansCondensed,
  "--font-mono": typography.fontMono,
  "--font-display": typography.fontDisplay,
} as const;

export type ColorKey = keyof typeof colors;
export type SpacingKey = keyof typeof spacing;
export type MotionKey = keyof typeof motion;
export type BorderRadiusKey = keyof typeof borderRadius;
export type ShadowKey = keyof typeof shadows;
