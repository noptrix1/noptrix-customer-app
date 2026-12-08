import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#101828',
    background: '#F4F7FC',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#E9EEFF',
    textSecondary: '#667085',
    primary: '#315CFF',
    primaryDeep: '#2348D8',
    border: '#E4E9F2',

    accent: '#19C6B4',
    accentText: '#087F73',
    surfaceElevated: '#FFFFFF',
    success: '#159B72',
    warning: '#D99022',
    error: '#DC4C55',
    danger: '#DC4C55',
    information: '#2F6FCB',
    disabled: '#D0D5DD',
    disabledText: '#98A2B3',
    onPrimary: '#FFFFFF',
    primaryOverlay: 'rgba(255, 255, 255, 0.18)',
    primaryOverlayBorder: 'rgba(255, 255, 255, 0.35)',
    shadow: 'rgba(16, 24, 40, 0.14)',
    overlay: 'rgba(16, 24, 40, 0.48)',
    tabBar: '#FFFFFF',
  },
  dark: {
    text: '#F5F7FF',
    background: '#080F1D',
    backgroundElement: '#111C2E',
    backgroundSelected: '#1C2D55',
    textSecondary: '#9AA9C2',
    primary: '#6D8BFF',
    primaryDeep: '#315CFF',
    border: '#25344B',

    accent: '#38DCC8',
    accentText: '#38DCC8',
    surfaceElevated: '#17243A',
    success: '#35C99A',
    warning: '#F0B653',
    error: '#FF727C',
    danger: '#FF727C',
    information: '#83A9FF',
    disabled: '#34445E',
    disabledText: '#71819C',
    onPrimary: '#080F1D',
    primaryOverlay: 'rgba(8, 15, 29, 0.14)',
    primaryOverlayBorder: 'rgba(8, 15, 29, 0.28)',
    shadow: 'rgba(0, 0, 0, 0.42)',
    overlay: 'rgba(0, 0, 0, 0.62)',
    tabBar: '#0D1728',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light;
export type ThemeColors = (typeof Colors)[keyof typeof Colors];

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'system-ui',
    serif: 'serif',
    rounded: 'system-ui',
    mono: 'monospace',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 48,
  seven: 64,
} as const;

export const Radius = {
  small: 10,
  medium: 16,
  large: 22,
  extraLarge: 28,
  pill: 999,
} as const;

export const BottomTabInset = Platform.select({
  ios: 50,
  android: 80,
}) ?? 0;

export const MaxContentWidth = 720;
