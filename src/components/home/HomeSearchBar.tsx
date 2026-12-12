import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useTheme } from '@/hooks/use-theme';

export function HomeSearchBar() {
  const colors = useTheme();

  return (
    <Pressable
      onPress={() => router.push('/search')}
      accessibilityRole="button"
      accessibilityLabel="Search products and brands"
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: colors.backgroundElement,
          borderColor: colors.border,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <View style={styles.searchIcon}>
        <View style={[styles.lens, { borderColor: colors.textSecondary }]} />
        <View style={[styles.handle, { backgroundColor: colors.textSecondary }]} />
      </View>

      <View style={styles.textContainer}>
        <Text style={[styles.placeholder, { color: colors.textSecondary }]}>
          Search products, brands and more
        </Text>
      </View>

      <View style={[styles.shortcut, { backgroundColor: colors.backgroundSelected }]}>
        <Text style={[styles.arrow, { color: colors.primary }]}>⌕</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 58,
    marginTop: 16,
    marginBottom: 14,
    paddingHorizontal: 16,
    borderRadius: 15,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  searchIcon: {
    width: 22,
    height: 22,
    position: 'relative',
  },
  lens: {
    width: 15,
    height: 15,
    borderWidth: 2,
    borderRadius: 9,
    position: 'absolute',
    top: 1,
    left: 1,
  },
  handle: {
    width: 8,
    height: 2,
    borderRadius: 2,
    position: 'absolute',
    top: 16,
    left: 14,
    transform: [{ rotate: '45deg' }],
  },
  textContainer: {
    flex: 1,
  },
  placeholder: {
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.1,
  },
  shortcut: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrow: {
    fontSize: 24,
    fontWeight: '500',
    lineHeight: 28,
  },
});
