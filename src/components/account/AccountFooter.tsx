import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

export function AccountFooter() {
  const colors = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.brand, { color: colors.text }]}>NOPTRIX</Text>
      <Text style={[styles.version, { color: colors.textSecondary }]}>
        Your shopping, simplified.
      </Text>
      <Text style={[styles.version, { color: colors.textSecondary }]}>
        Version 1.0.0
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: 20,
    gap: 5,
  },
  brand: {
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 2.5,
  },
  version: {
    fontSize: 11,
  },
});
