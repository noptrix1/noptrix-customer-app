import { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Easing,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import { StoreModeHeader } from '@/components/home/StoreModeHeader';
import { HomeSearchBar } from '@/components/home/HomeSearchBar';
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
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
      edges={['top']}
    >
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
        <HomeSearchBar />

        <View style={styles.emptyContent} />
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
              <Text style={{ color: colors.onPrimary, fontSize: 30, fontWeight: '900' }}>
                N
              </Text>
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
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 36,
  },
  emptyContent: {
    flex: 1,
    minHeight: 1,
  },
});
