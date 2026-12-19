export const COLORS = {
  primary: '#16203B',
  primaryLight: '#23325B',
  primaryDark: '#0D1426',
  background: '#F6F3EC',
  surface: '#FFFFFF',
  surfaceElevated: '#FAF8F4',
  accent: '#D2B475',
  accentLight: '#E5D1A3',
  accentDark: '#B39352',
  white: '#FFFFFF',
  text: '#252B38',
  textSecondary: '#64748B',
  textMuted: '#94A3B8',
  border: '#E6E0D4',
  success: '#16A34A',
  successBg: '#DCFCE7',
  warning: '#D97706',
  warningBg: '#FEF3C7',
  error: '#DC2626',
  errorBg: '#FEE2E2',
  info: '#2563EB',
  infoBg: '#DBEAFE',
} as const;

export const DARK_COLORS = {
  primary: '#16203B',
  primaryLight: '#263661',
  primaryDark: '#0A0F1D',
  background: '#0B1120',
  surface: '#131C31',
  surfaceElevated: '#1A2642',
  accent: '#D2B475',
  accentLight: '#E5D1A3',
  accentDark: '#B39352',
  white: '#FFFFFF',
  text: '#F6F3EC',
  textSecondary: '#CBD5E1',
  textMuted: '#64748B',
  border: '#253354',
  success: '#22C55E',
  successBg: '#14532D',
  warning: '#F59E0B',
  warningBg: '#78350F',
  error: '#EF4444',
  errorBg: '#7F1D1D',
  info: '#3B82F6',
  infoBg: '#1E3A8A',
} as const;

export type ThemeColors = {
  [K in keyof typeof COLORS]: string;
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  full: 9999,
} as const;

export const SHADOWS = {
  sm: {
    shadowColor: '#16203B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  md: {
    shadowColor: '#16203B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  lg: {
    shadowColor: '#16203B',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 18,
    elevation: 8,
  },
} as const;
