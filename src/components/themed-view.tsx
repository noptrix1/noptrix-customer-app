import { View, type ViewProps } from 'react-native';

import type { ThemeColor } from '@/constants/theme';
import { useSignatureTheme } from '@/providers/theme-provider';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
  type?: ThemeColor;
};

export function ThemedView({ style, lightColor, darkColor, type, ...otherProps }: ThemedViewProps) {
  const { colors, resolvedTheme } = useSignatureTheme();
  const overrideColor = resolvedTheme === 'light' ? lightColor : darkColor;

  return (
    <View
      style={[
        { backgroundColor: overrideColor ?? colors[type ?? 'background'] },
        style,
      ]}
      {...otherProps}
    />
  );
}
