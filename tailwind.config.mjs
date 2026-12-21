/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--color-canvas)',
        surface: 'var(--color-surface)',
        ink: 'var(--color-ink)',
        'ink-muted': 'var(--color-ink-muted)',
        border: 'var(--color-border)',
        accent: 'var(--color-accent)',
        'accent-hover': 'var(--color-accent-hover)',
        'accent-soft': 'var(--color-accent-soft)',
      },
      fontFamily: {
        heading: ['var(--font-heading)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
      fontSize: {
        h1: ['var(--text-h1)', { lineHeight: 'var(--heading-lh)', letterSpacing: 'var(--heading-tracking)' }],
        h2: ['var(--text-h2)', { lineHeight: 'var(--heading-lh)', letterSpacing: 'var(--heading-tracking)' }],
        h3: ['var(--text-h3)', { lineHeight: '1.2', letterSpacing: '-0.015em' }],
        body: ['var(--text-body)', { lineHeight: 'var(--body-lh)' }],
        small: ['var(--text-small)', { lineHeight: '1.5' }],
        mono: ['var(--text-mono)', { lineHeight: '1.4', letterSpacing: '0.05em' }],
      },
      maxWidth: {
        measure: 'var(--body-measure)',
      },
    },
  },
  plugins: [],
};
