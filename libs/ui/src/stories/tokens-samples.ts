/**
 * Tailwind only emits the CSS variable of a theme token that some utility
 * uses. The "Tokens" page draws its samples with `var(--token)`, so each token
 * that can be sampled lists one utility here (written as a complete string, so
 * Tailwind reads it) to guarantee that its variable exists in the stylesheet.
 * A test fails when a token of `tokens.css` is missing from this map.
 */
export const SAMPLE_CLASSES: Readonly<Record<string, string>> = {
  '--color-primary': 'bg-primary',
  '--color-primary-foreground': 'bg-primary-foreground',
  '--color-surface': 'bg-surface',
  '--color-surface-raised': 'bg-surface-raised',
  '--color-content': 'bg-content',
  '--color-content-muted': 'bg-content-muted',
  '--color-border': 'bg-border',
  '--color-danger': 'bg-danger',
  '--color-success': 'bg-success',
  '--radius-none': 'rounded-none',
  '--radius-sm': 'rounded-sm',
  '--radius-md': 'rounded-md',
  '--shadow-card': 'shadow-card',
  '--font-sans': 'font-sans',
  '--font-display': 'font-display',
  '--text-xs': 'text-xs',
  '--text-xs--line-height': 'text-xs',
  '--text-sm': 'text-sm',
  '--text-sm--line-height': 'text-sm',
  '--text-base': 'text-base',
  '--text-base--line-height': 'text-base',
  '--text-lg': 'text-lg',
  '--text-lg--line-height': 'text-lg',
  '--text-xl': 'text-xl',
  '--text-xl--line-height': 'text-xl',
  '--text-2xl': 'text-2xl',
  '--text-2xl--line-height': 'text-2xl',
  '--text-3xl': 'text-3xl',
  '--text-3xl--line-height': 'text-3xl',
  '--text-4xl': 'text-4xl',
  '--text-4xl--line-height': 'text-4xl',
  '--text-5xl': 'text-5xl',
  '--text-5xl--line-height': 'text-5xl',
  '--text-6xl': 'text-6xl',
  '--text-6xl--line-height': 'text-6xl',
};
