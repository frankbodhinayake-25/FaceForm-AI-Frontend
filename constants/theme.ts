/**
 * FaceForm-AI Design Tokens
 * Matches Section 2 of FRONTEND_MASTER_PLAN.md exactly.
 * Consumed via NativeWind config — never hardcode hex in components.
 */

export const colors = {
  background: '#FFFFFF',
  surface: '#FFFFFF',
  'surface-muted': '#F3F4F6',
  'text-primary': '#1A1A1A',
  'text-secondary': '#6B7280',
  accent: '#5C3AC2',
  'accent-soft': '#EFEAFF',
  success: '#367E50',
  warning: '#D97706',
  danger: '#DC2626',
  border: '#E5E7EB',
  'dark-background': '#121212',
  'dark-surface': '#1C1C1E',
} as const;

export const gradients = {
  primary: ['#5C3AC2', '#4A2B9F'], // Subtle gradient inferred for buttons
} as const;

export const typography = {
  fontFamily: 'Manrope',
  weights: {
    regular: '400',
    medium: '500',
    semibold: '600',
  },
  scale: {
    display: 28,
    title: 22,
    body: 17,
    caption: 15,
    micro: 13,
  },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
} as const;
