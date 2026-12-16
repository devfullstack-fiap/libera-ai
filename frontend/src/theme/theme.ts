export const theme = {
  colors: {
    primary: '#0b5fff',
    primaryDark: '#0847c2',
    secondary: '#00a884',
    background: '#f5f7fb',
    surface: '#ffffff',
    text: '#1c2433',
    textMuted: '#5b6678',
    border: '#d8deea',
    success: '#1e9e5a',
    warning: '#e5a100',
    danger: '#d93c3c',
  },
  fonts: {
    body: "'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    sizes: { sm: '0.875rem', md: '1rem', lg: '1.25rem', xl: '1.75rem', xxl: '2.5rem' },
    weights: { regular: 400, medium: 500, bold: 700 },
  },
  spacing: { xs: '4px', sm: '8px', md: '16px', lg: '24px', xl: '32px', xxl: '48px' },
  radii: { sm: '4px', md: '8px', lg: '16px' },
  breakpoints: { mobile: '480px', tablet: '768px', desktop: '1024px' },
} as const;

export type AppTheme = typeof theme;
