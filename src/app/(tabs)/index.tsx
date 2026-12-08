import { router } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors } from '@/constants/theme';

export default function HomeScreen() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={[styles.brand, { color: colors.text }]}>NOPTRIX</Text>
            <Text style={[styles.tagline, { color: colors.textSecondary }]}>
              YOUR WORLD. YOUR CHOICE.
            </Text>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Open your account"
            onPress={() => router.push('/(tabs)/account')}
            style={[styles.accountButton, { backgroundColor: colors.backgroundElement }]}
          >
            <Text style={[styles.accountIcon, { color: colors.text }]}>◎</Text>
          </Pressable>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/(tabs)/search')}
          style={[
            styles.searchBox,
            { backgroundColor: colors.backgroundElement, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.searchIcon, { color: colors.textSecondary }]}>⌕</Text>
          <Text style={[styles.searchPlaceholder, { color: colors.textSecondary }]}>
            Search products and brands
          </Text>
        </Pressable>

        <View style={[styles.hero, { backgroundColor: colors.primary }]}>
          <Text style={styles.heroEyebrow}>WELCOME TO NOPTRIX</Text>
          <Text style={styles.heroTitle}>A better way to shop.</Text>
          <Text style={styles.heroDescription}>
            Discover your next favorite find in one place.
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/(tabs)/categories')}
            style={styles.heroButton}
          >
            <Text style={styles.heroButtonText}>Explore categories  →</Text>
          </Pressable>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Explore NOPTRIX</Text>
          <Text style={[styles.sectionCaption, { color: colors.textSecondary }]}>
            Your shopping, all in one place
          </Text>
        </View>

        <View style={styles.quickGrid}>
          {[
            { title: 'Categories', subtitle: 'Browse collections', route: '/(tabs)/categories' as const },
            { title: 'Search', subtitle: 'Find what you need', route: '/(tabs)/search' as const },
            { title: 'Your cart', subtitle: 'Review your items', route: '/(tabs)/cart' as const },
            { title: 'Your account', subtitle: 'Manage your profile', route: '/(tabs)/account' as const },
          ].map((item) => (
            <Pressable
              key={item.title}
              onPress={() => router.push(item.route)}
              style={[
                styles.quickCard,
                { backgroundColor: colors.backgroundElement, borderColor: colors.border },
              ]}
            >
              <Text style={[styles.quickTitle, { color: colors.text }]}>{item.title}</Text>
              <Text style={[styles.quickSubtitle, { color: colors.textSecondary }]}>
                {item.subtitle}
              </Text>
              <Text style={[styles.quickArrow, { color: colors.primary }]}>→</Text>
            </Pressable>
          ))}
        </View>

        <Text style={[styles.footer, { color: colors.textSecondary }]}>
          Products and offers will appear here when connected to the NOPTRIX backend.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 36 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  brand: { fontSize: 25, fontWeight: '900', letterSpacing: 2 },
  tagline: { fontSize: 9, fontWeight: '700', letterSpacing: 1.6, marginTop: 4 },
  accountButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  accountIcon: { fontSize: 26, fontWeight: '500' },
  searchBox: {
    height: 54,
    borderRadius: 15,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 22,
  },
  searchIcon: { fontSize: 25, marginRight: 12 },
  searchPlaceholder: { fontSize: 14 },
  hero: { borderRadius: 22, padding: 24, marginBottom: 30 },
  heroEyebrow: {
    color: '#DBEAFE',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.8,
    marginBottom: 14,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 31,
    lineHeight: 38,
    fontWeight: '800',
    maxWidth: 260,
  },
  heroDescription: {
    color: '#EFF6FF',
    fontSize: 14,
    lineHeight: 22,
    marginTop: 10,
    maxWidth: 270,
  },
  heroButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 22,
  },
  heroButtonText: { color: '#1D4ED8', fontSize: 13, fontWeight: '800' },
  sectionHeader: { marginBottom: 16 },
  sectionTitle: { fontSize: 21, fontWeight: '800' },
  sectionCaption: { fontSize: 13, marginTop: 5 },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  quickCard: {
    width: '48%',
    flexGrow: 1,
    minHeight: 118,
    padding: 16,
    borderRadius: 17,
    borderWidth: 1,
  },
  quickTitle: { fontSize: 15, fontWeight: '800' },
  quickSubtitle: { fontSize: 12, marginTop: 7 },
  quickArrow: { fontSize: 20, fontWeight: '700', marginTop: 12 },
  footer: { fontSize: 12, lineHeight: 19, marginTop: 24 },
});
