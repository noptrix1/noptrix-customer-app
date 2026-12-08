import { useRef, useState } from 'react';
import { router } from 'expo-router';
import {
  ActivityIndicator,
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { StoreModeHeader } from '@/components/navigation/StoreModeHeader';
import { ProductSection } from '@/components/products/ProductSection';
import { useTheme } from '@/hooks/use-theme';

export default function HomeScreen() {
  const colors = useTheme();
  const [scrollY] = useState(() => new Animated.Value(0));
  const [activeMode, setActiveMode] = useState<'NOPTRIX' | 'MINUTES'>('NOPTRIX');
  const [switchingTo, setSwitchingTo] = useState<'NOPTRIX' | 'MINUTES' | null>(null);
  const [transitionOpacity] = useState(() => new Animated.Value(0));
  const [transitionScale] = useState(() => new Animated.Value(0.92));
  const transitionLock = useRef(false);

  const switchMode = (nextMode: 'NOPTRIX' | 'MINUTES') => {
    if (nextMode === activeMode || transitionLock.current) return;

    transitionLock.current = true;
    setSwitchingTo(nextMode);
    transitionOpacity.setValue(0);
    transitionScale.setValue(0.92);

    Animated.parallel([
      Animated.timing(transitionOpacity, {
        toValue: 1,
        duration: 260,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.spring(transitionScale, {
        toValue: 1,
        speed: 16,
        bounciness: 4,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setActiveMode(nextMode);
      setTimeout(() => {
        Animated.timing(transitionOpacity, {
          toValue: 0,
          duration: 320,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }).start(() => {
          setSwitchingTo(null);
          transitionLock.current = false;
        });
      }, 550);
    });
  };


  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={["top"]}>
      <Animated.ScrollView
        stickyHeaderIndices={[0]}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
      >
        <StoreModeHeader
          scrollY={scrollY}
          active={activeMode}
          onChange={switchMode}
        />
        {activeMode === 'MINUTES' ? (
          <View style={styles.minuteScreen}>
            <View style={[styles.minuteHero, { backgroundColor: colors.primary }]}>
              <Text style={[styles.minuteEyebrow, { color: colors.onPrimary }]}>A DIFFERENT WAY TO SHOP</Text>
              <Text style={[styles.minuteHeroTitle, { color: colors.onPrimary }]}>NOPTRIX MINUTE</Text>
              <Text style={[styles.minuteHeroDescription, { color: colors.onPrimary }]}>
                Your dedicated Minute shopping experience starts here.
              </Text>
              <View style={[styles.minutePill, { backgroundColor: colors.primaryOverlay }]}>
                <Text style={[styles.minutePillText, { color: colors.onPrimary }]}>MINUTE MODE SELECTED</Text>
              </View>
            </View>

            <View style={styles.minuteSection}>
              <Text style={[styles.minuteSectionTitle, { color: colors.text }]}>
                Explore Minute
              </Text>
              <Text style={[styles.minuteSectionCaption, { color: colors.textSecondary }]}>
                Start browsing with the existing NOPTRIX catalogue.
              </Text>
            </View>

            <ProductSection channel="MINUTES" />

            <Pressable
              onPress={() => router.push('/(tabs)/categories')}
              style={[styles.minuteAction, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}
            >
              <Text style={[styles.minuteActionIcon, { color: colors.primary }]}>◇</Text>
              <View style={styles.minuteActionCopy}>
                <Text style={[styles.minuteActionTitle, { color: colors.text }]}>Browse categories</Text>
                <Text style={[styles.minuteActionDescription, { color: colors.textSecondary }]}>
                  Explore available categories
                </Text>
              </View>
              <Text style={[styles.minuteActionArrow, { color: colors.primary }]}>→</Text>
            </Pressable>

            <Pressable
              onPress={() => router.push('/(tabs)/search')}
              style={[styles.minuteAction, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}
            >
              <Text style={[styles.minuteActionIcon, { color: colors.primary }]}>⌕</Text>
              <View style={styles.minuteActionCopy}>
                <Text style={[styles.minuteActionTitle, { color: colors.text }]}>Search products</Text>
                <Text style={[styles.minuteActionDescription, { color: colors.textSecondary }]}>
                  Find something you are looking for
                </Text>
              </View>
              <Text style={[styles.minuteActionArrow, { color: colors.primary }]}>→</Text>
            </Pressable>

            <Pressable
              onPress={() => router.push('/(tabs)/cart')}
              style={[styles.minuteAction, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}
            >
              <Text style={[styles.minuteActionIcon, { color: colors.primary }]}>▢</Text>
              <View style={styles.minuteActionCopy}>
                <Text style={[styles.minuteActionTitle, { color: colors.text }]}>Your cart</Text>
                <Text style={[styles.minuteActionDescription, { color: colors.textSecondary }]}>
                  Review your selected items
                </Text>
              </View>
              <Text style={[styles.minuteActionArrow, { color: colors.primary }]}>→</Text>
            </Pressable>

            <Text style={[styles.minuteNote, { color: colors.textSecondary }]}>
              Minute-specific products and services will appear when their backend integration is available.
            </Text>
          </View>
        ) : (
          <>
        <View style={styles.header}>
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
          <Text style={[styles.heroEyebrow, { color: colors.onPrimary }]}>WELCOME TO NOPTRIX</Text>
          <Text style={[styles.heroTitle, { color: colors.onPrimary }]}>A better way to shop.</Text>
          <Text style={[styles.heroDescription, { color: colors.onPrimary }]}>
            Discover your next favorite find in one place.
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/(tabs)/categories')}
            style={[styles.heroButton, { backgroundColor: colors.backgroundElement }]}
          >
            <Text style={[styles.heroButtonText, { color: colors.primary }]}>Explore categories  →</Text>
          </Pressable>
        </View>

        <ProductSection channel="NOPTRIX" />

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

        <View style={styles.extraSection}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Shop by interest</Text>
            <Text style={[styles.sectionCaption, { color: colors.textSecondary }]}>
              Find your next discovery
            </Text>
          </View>

          <View style={styles.interestGrid}>
            {[
              { icon: '✦', title: 'Everyday essentials', subtitle: 'The things you need' },
              { icon: '◇', title: 'Lifestyle', subtitle: 'Make life more enjoyable' },
              { icon: '⌂', title: 'Home & living', subtitle: 'Feel at home' },
              { icon: '♡', title: 'Personal picks', subtitle: 'Explore your interests' },
            ].map((item, index) => (
              <Pressable
                key={item.title}
                onPress={() => router.push('/(tabs)/categories')}
                style={[
                  styles.interestCard,
                  { backgroundColor: colors.backgroundElement, borderColor: colors.border },
                ]}
              >
                <View style={[styles.interestIcon, { backgroundColor: colors.backgroundSelected }]}>
                  <Text style={[styles.interestSymbol, { color: colors.primary }]}>{item.icon}</Text>
                </View>
                <Text style={[styles.interestTitle, { color: colors.text }]}>{item.title}</Text>
                <Text style={[styles.interestSubtitle, { color: colors.textSecondary }]}>{item.subtitle}</Text>
                <Text style={[styles.interestArrow, { color: colors.primary }]}>↗</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={[styles.minuteBanner, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}>
          <View style={styles.minuteBannerTop}>
            <Text style={[styles.bannerEyebrow, { color: colors.primary }]}>THE QUICK WAY</Text>
            <Text style={[styles.bannerMark, { color: colors.primary }]}>◷</Text>
          </View>
          <Text style={[styles.bannerTitle, { color: colors.text }]}>Meet NOPTRIX Minute.</Text>
          <Text style={[styles.bannerDescription, { color: colors.textSecondary }]}>
            A dedicated shopping experience designed around speed and convenience.
          </Text>
          <Pressable
            onPress={() => setActiveMode('MINUTES')}
            style={[styles.bannerButton, { backgroundColor: colors.primary }]}
          >
            <Text style={[styles.bannerButtonText, { color: colors.onPrimary }]}>Explore Minute mode  →</Text>
          </Pressable>
        </View>

        <View style={styles.extraSection}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>The NOPTRIX difference</Text>
            <Text style={[styles.sectionCaption, { color: colors.textSecondary }]}>
              A thoughtful shopping experience
            </Text>
          </View>

          {[
            { icon: '⌕', title: 'Easy discovery', description: 'Find products and explore categories in one place.' },
            { icon: '◈', title: 'One connected experience', description: 'Move between shopping, cart and your account easily.' },
            { icon: '♡', title: 'Made around you', description: 'A clean experience that keeps your shopping simple.' },
          ].map((item) => (
            <View
              key={item.title}
              style={[styles.benefitCard, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}
            >
              <View style={[styles.benefitIcon, { backgroundColor: colors.backgroundSelected }]}>
                <Text style={[styles.benefitSymbol, { color: colors.primary }]}>{item.icon}</Text>
              </View>
              <View style={styles.benefitCopy}>
                <Text style={[styles.benefitTitle, { color: colors.text }]}>{item.title}</Text>
                <Text style={[styles.benefitDescription, { color: colors.textSecondary }]}>{item.description}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={[styles.stepsPanel, { backgroundColor: colors.primary }]}>
          <Text style={[styles.stepsEyebrow, { color: colors.onPrimary }]}>SIMPLE BY DESIGN</Text>
          <Text style={[styles.stepsTitle, { color: colors.onPrimary }]}>Your journey starts here.</Text>
          {[
            { number: '01', title: 'Discover', description: 'Explore categories and find what interests you.' },
            { number: '02', title: 'Choose', description: 'Review your selections in your cart.' },
            { number: '03', title: 'Continue', description: 'Manage your shopping from your account.' },
          ].map((item) => (
            <View key={item.number} style={[styles.stepRow, { borderTopColor: colors.primaryOverlayBorder }]}>
              <Text style={[styles.stepNumber, { color: colors.onPrimary }]}>{item.number}</Text>
              <View style={styles.stepCopy}>
                <Text style={[styles.stepTitle, { color: colors.onPrimary }]}>{item.title}</Text>
                <Text style={[styles.stepDescription, { color: colors.onPrimary }]}>{item.description}</Text>
              </View>
            </View>
          ))}
        </View>

        <Text style={[styles.footer, { color: colors.textSecondary }]}>
          Products and offers will appear here when connected to the NOPTRIX backend.
        </Text>
          </>
        )}
      </Animated.ScrollView>


      {switchingTo !== null && (
        <Animated.View
          pointerEvents="auto"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 999,
            elevation: 999,
            backgroundColor: colors.primary,
            alignItems: 'center',
            justifyContent: 'center',
            opacity: transitionOpacity,
          }}
        >
          <Animated.View
            style={{
              alignItems: 'center',
              transform: [{ scale: transitionScale }],
            }}
          >
            <View
              style={{
                width: 76,
                height: 76,
                borderRadius: 24,
                backgroundColor: colors.primaryOverlay,
                borderWidth: 1,
                borderColor: colors.primaryOverlayBorder,
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 25,
              }}
            >
              <Text style={{ color: colors.onPrimary, fontSize: 30, fontWeight: '900' }}>N</Text>
            </View>
            <Text style={{ color: colors.onPrimary, fontSize: 23, fontWeight: '900', letterSpacing: 1 }}>
              {switchingTo === 'MINUTES' ? 'NOPTRIX MINUTE' : 'NOPTRIX'}
            </Text>
            <Text style={{ color: colors.onPrimary, fontSize: 13, marginTop: 12 }}>
              Switching to {switchingTo === 'MINUTES' ? 'NOPTRIX MINUTE' : 'NOPTRIX'}...
            </Text>
            <ActivityIndicator color={colors.onPrimary} size="small" style={{ marginTop: 25 }} />
          </Animated.View>
        </Animated.View>
      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 36 },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginBottom: 16,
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
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.8,
    marginBottom: 14,
  },
  heroTitle: {
    fontSize: 31,
    lineHeight: 38,
    fontWeight: '800',
    maxWidth: 260,
  },
  heroDescription: {
    fontSize: 14,
    lineHeight: 22,
    marginTop: 10,
    maxWidth: 270,
  },
  heroButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 22,
  },
  heroButtonText: { fontSize: 13, fontWeight: '800' },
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
  extraSection: { marginTop: 32 },
  interestGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  interestCard: {
    width: '47%',
    flexGrow: 1,
    minHeight: 148,
    padding: 15,
    borderRadius: 18,
    borderWidth: 1,
  },
  interestIcon: {
    width: 39,
    height: 39,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 13,
  },
  interestSymbol: { fontSize: 23, fontWeight: '800' },
  interestTitle: { fontSize: 14, fontWeight: '800' },
  interestSubtitle: { fontSize: 11, lineHeight: 16, marginTop: 5 },
  interestArrow: { fontSize: 18, fontWeight: '800', marginTop: 8, alignSelf: 'flex-end' },
  minuteBanner: {
    marginTop: 30,
    padding: 21,
    borderRadius: 21,
    borderWidth: 1,
  },
  minuteBannerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  bannerEyebrow: { fontSize: 10, fontWeight: '900', letterSpacing: 1.8 },
  bannerMark: { fontSize: 28, fontWeight: '700' },
  bannerTitle: { fontSize: 23, fontWeight: '900', marginTop: 14 },
  bannerDescription: { fontSize: 13, lineHeight: 20, marginTop: 8 },
  bannerButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 18,
  },
  bannerButtonText: { fontSize: 12, fontWeight: '800' },
  benefitCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 17,
    borderWidth: 1,
    marginBottom: 11,
    gap: 13,
  },
  benefitIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  benefitSymbol: { fontSize: 23, fontWeight: '800' },
  benefitCopy: { flex: 1 },
  benefitTitle: { fontSize: 14, fontWeight: '800' },
  benefitDescription: { fontSize: 12, lineHeight: 18, marginTop: 4 },
  stepsPanel: { marginTop: 30, padding: 22, borderRadius: 22 },
  stepsEyebrow: { fontSize: 10, fontWeight: '900', letterSpacing: 1.8 },
  stepsTitle: { fontSize: 24, lineHeight: 30, fontWeight: '900', marginTop: 10, marginBottom: 14 },
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 13, borderTopWidth: StyleSheet.hairlineWidth, gap: 15 },
  stepCopy: { flex: 1 },
  stepTitle: { fontSize: 14, fontWeight: '800' },
  stepDescription: { fontSize: 12, lineHeight: 18, marginTop: 4 },
  stepNumber: { fontSize: 13, fontWeight: '900', paddingTop: 2 },
  minuteScreen: { paddingBottom: 20 },
  minuteHero: { borderRadius: 22, padding: 23, minHeight: 225, justifyContent: 'center' },
  minuteEyebrow: { fontSize: 10, fontWeight: '900', letterSpacing: 1.7 },
  minuteHeroTitle: { fontSize: 29, fontWeight: '900', marginTop: 15 },
  minuteHeroDescription: { fontSize: 14, lineHeight: 21, marginTop: 9 },
  minutePill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 20,
  },
  minutePillText: { fontSize: 9, fontWeight: '900', letterSpacing: 1 },
  minuteSection: { marginTop: 29, marginBottom: 16 },
  minuteSectionTitle: { fontSize: 21, fontWeight: '900' },
  minuteSectionCaption: { fontSize: 13, lineHeight: 19, marginTop: 5 },
  minuteAction: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 17,
    borderWidth: 1,
    marginBottom: 11,
    gap: 13,
    minHeight: 78,
  },
  minuteActionIcon: { fontSize: 27, fontWeight: '700', width: 34, textAlign: 'center' },
  minuteActionCopy: { flex: 1 },
  minuteActionTitle: { fontSize: 14, fontWeight: '800' },
  minuteActionDescription: { fontSize: 11, lineHeight: 17, marginTop: 4 },
  minuteActionArrow: { fontSize: 21, fontWeight: '800' },
  minuteNote: { fontSize: 12, lineHeight: 19, marginTop: 13 },
  footer: { fontSize: 12, lineHeight: 19, marginTop: 24 },
});
