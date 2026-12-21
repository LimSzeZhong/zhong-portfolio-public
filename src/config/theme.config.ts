/**
 * Single source of truth for typography, fluid mobile->desktop sizing, and colors.
 * Edit values here and every page, layout, and Tailwind utility updates automatically.
 */

export interface FontRoleConfig {
  family: string;
  fallback: string;
  weights: readonly number[];
  letterSpacing?: string;
  lineHeight?: number;
  maxMeasure?: string;
  tabularNums?: boolean;
}

export interface ThemeConfig {
  mode: 'light-only';
  fonts: {
    heading: FontRoleConfig;
    body: FontRoleConfig;
    mono: FontRoleConfig;
  };
  typeScale: {
    h1: string;
    h2: string;
    h3: string;
    body: string;
    small: string;
    monoMeta: string;
  };
  colors: {
    canvas: string;
    surface: string;
    ink: string;
    inkMuted: string;
    border: string;
    grid: string;
    accent: string;
    accentHover: string;
    accentSoft: string;
  };
}

export const themeConfig: ThemeConfig = {
  mode: 'light-only',
  fonts: {
    heading: {
      family: 'Plus Jakarta Sans',
      fallback: 'system-ui, -apple-system, sans-serif',
      weights: [500, 600, 700],
      letterSpacing: '-0.025em',
      lineHeight: 1.12,
    },
    body: {
      family: 'IBM Plex Sans',
      fallback: 'system-ui, -apple-system, sans-serif',
      weights: [400, 500, 600],
      lineHeight: 1.65,
      maxMeasure: '65ch',
    },
    mono: {
      family: 'IBM Plex Mono',
      fallback: 'ui-monospace, SFMono-Regular, Menlo, monospace',
      weights: [400, 500, 600],
      tabularNums: true,
    },
  },
  // Fluid scale: smoothly interpolates between 375px mobile and 1280px desktop
  typeScale: {
    h1: 'clamp(2.125rem, 1.4rem + 3.1vw, 3.375rem)',   // 34px -> 54px
    h2: 'clamp(1.5rem, 1.15rem + 1.5vw, 2.25rem)',     // 24px -> 36px
    h3: 'clamp(1.1875rem, 1.05rem + 0.6vw, 1.5rem)',   // 19px -> 24px
    body: 'clamp(0.96875rem, 0.94rem + 0.15vw, 1.03125rem)', // 15.5px -> 16.5px
    small: '0.875rem',                                  // 14px
    monoMeta: 'clamp(0.72rem, 0.7rem + 0.1vw, 0.78rem)', // 11.5px -> 12.5px
  },
  colors: {
    canvas: '#F4F3EF',
    surface: '#FFFFFF',
    ink: '#111315',
    inkMuted: '#525860',
    border: '#D9D6CE',
    grid: 'rgba(17, 19, 21, 0.055)',
    accent: '#1D4ED8',       // Survey Cobalt
    accentHover: '#1E40AF',
    accentSoft: 'rgba(29, 78, 216, 0.08)',
  },
};

export function getThemeCssVariables(config: ThemeConfig = themeConfig): Record<string, string> {
  return {
    '--font-heading': `'${config.fonts.heading.family}', ${config.fonts.heading.fallback}`,
    '--font-body': `'${config.fonts.body.family}', ${config.fonts.body.fallback}`,
    '--font-mono': `'${config.fonts.mono.family}', ${config.fonts.mono.fallback}`,
    '--heading-tracking': config.fonts.heading.letterSpacing ?? '-0.025em',
    '--heading-lh': String(config.fonts.heading.lineHeight ?? 1.12),
    '--body-lh': String(config.fonts.body.lineHeight ?? 1.65),
    '--body-measure': config.fonts.body.maxMeasure ?? '65ch',
    '--text-h1': config.typeScale.h1,
    '--text-h2': config.typeScale.h2,
    '--text-h3': config.typeScale.h3,
    '--text-body': config.typeScale.body,
    '--text-small': config.typeScale.small,
    '--text-mono': config.typeScale.monoMeta,
    '--color-canvas': config.colors.canvas,
    '--color-surface': config.colors.surface,
    '--color-ink': config.colors.ink,
    '--color-ink-muted': config.colors.inkMuted,
    '--color-border': config.colors.border,
    '--color-grid': config.colors.grid,
    '--color-accent': config.colors.accent,
    '--color-accent-hover': config.colors.accentHover,
    '--color-accent-soft': config.colors.accentSoft,
  };
}
