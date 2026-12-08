import { useEffect, useState } from 'react';
import {
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useTheme } from '@/hooks/use-theme';

type StoreMode = 'NOPTRIX' | 'MINUTES';

type Props = {
  scrollY: Animated.Value;
  active: StoreMode;
  onChange: (mode: StoreMode) => void;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function StoreModeHeader({ scrollY, active, onChange }: Props) {
  const colors = useTheme();
  const [minutePosition] = useState(() => new Animated.Value(0));

  const progress = scrollY.interpolate({
    inputRange: [0, 85],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const headerHeight = scrollY.interpolate({
    inputRange: [0, 85],
    outputRange: [112, 58],
    extrapolate: 'clamp',
  });

  const cardHeight = scrollY.interpolate({
    inputRange: [0, 85],
    outputRange: [78, 40],
    extrapolate: 'clamp',
  });

  const cardRadius = scrollY.interpolate({
    inputRange: [0, 85],
    outputRange: [19, 15],
    extrapolate: 'clamp',
  });

  const cardPadding = scrollY.interpolate({
    inputRange: [0, 85],
    outputRange: [6, 9],
    extrapolate: 'clamp',
  });

  const brandSize = scrollY.interpolate({
    inputRange: [0, 85],
    outputRange: [18, 11],
    extrapolate: 'clamp',
  });

  const largeContentOpacity = progress.interpolate({
    inputRange: [0, 0.65, 1],
    outputRange: [1, 0.2, 0],
    extrapolate: 'clamp',
  });

  const compactContentOpacity = progress.interpolate({
    inputRange: [0, 0.65, 1],
    outputRange: [0, 0.8, 1],
    extrapolate: 'clamp',
  });

  const taglineHeight = scrollY.interpolate({
    inputRange: [0, 85],
    outputRange: [30, 0],
    extrapolate: 'clamp',
  });

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.delay(1500),
        Animated.timing(minutePosition, {
          toValue: -35,
          duration: 650,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.delay(1500),
        Animated.timing(minutePosition, {
          toValue: -70,
          duration: 650,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.delay(1500),
        Animated.timing(minutePosition, {
          toValue: -105,
          duration: 650,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(minutePosition, {
          toValue: 0,
          duration: 1,
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();
    return () => animation.stop();
  }, [minutePosition]);

  const cardStyle = (mode: StoreMode) => ({
    backgroundColor: active === mode ? colors.primary : colors.backgroundElement,
    borderColor: active === mode ? colors.primary : colors.border,
    shadowColor: colors.shadow,
  });

  const renderCard = (mode: StoreMode) => {
    const selected = active === mode;

    return (
      <AnimatedPressable
        key={mode}
        accessibilityRole="button"
        accessibilityState={{ selected }}
        onPress={() => onChange(mode)}
        style={[
          styles.card,
          cardStyle(mode),
          {
            height: cardHeight,
            borderRadius: cardRadius,
            paddingHorizontal: cardPadding,
          },
        ]}
      >
        <Animated.Text
          numberOfLines={1}
          style={[
            styles.brand,
            {
              color: selected ? colors.onPrimary : colors.text,
              fontSize: brandSize,
              opacity: mode === 'MINUTES' ? largeContentOpacity : 1,
            },
          ]}
        >
          NOPTRIX
        </Animated.Text>

        {mode === 'NOPTRIX' ? (
          <Animated.Text
            numberOfLines={1}
            style={[
              styles.caption,
              {
                color: selected ? colors.onPrimary : colors.textSecondary,
                opacity: largeContentOpacity,
                height: taglineHeight,
              },
            ]}
          >
            Everyday Shopping
          </Animated.Text>
        ) : (
          <View style={styles.minuteArea}>
            <Animated.View
              style={[
                styles.minuteDisplay,
                { opacity: largeContentOpacity },
              ]}
            >
              <View
                style={[
                  styles.numberWindow,
                  {
                    borderColor: colors.accent,
                    backgroundColor: colors.backgroundSelected,
                  },
                ]}
              >
                <Animated.View
                  style={{ transform: [{ translateY: minutePosition }] }}
                >
                  <Text style={[styles.number, { color: colors.accentText }]}>45</Text>
                  <Text style={[styles.number, { color: colors.accentText }]}>55</Text>
                  <Text style={[styles.number, { color: colors.accentText }]}>60</Text>
                  <Text style={[styles.number, { color: colors.accentText }]}>45</Text>
                </Animated.View>
              </View>
              <Text style={[styles.minuteLabel, { color: colors.accentText }]}>
                MINUTE
              </Text>
            </Animated.View>

          </View>
        )}

        {mode === 'MINUTES' && (
          <Animated.Text
            numberOfLines={1}
            style={[
              styles.compactMinuteText,
              { opacity: compactContentOpacity, color: colors.onPrimary },
            ]}
          >
            NOPTRIX MINUTE
          </Animated.Text>
        )}
      </AnimatedPressable>
    );
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          height: headerHeight,
          backgroundColor: colors.background,
        },
      ]}
    >
      <View style={styles.cards}>
        {renderCard('NOPTRIX')}
        {renderCard('MINUTES')}
      </View>


    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 4,
    paddingBottom: 3,
    overflow: 'hidden',
    justifyContent: 'flex-start',
    zIndex: 20,
  },
  cards: {
    flexDirection: 'row',
    gap: 9,
  },
  card: {
    flex: 1,
    minWidth: 0,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.09,
    shadowRadius: 12,
    elevation: 4,
  },
  brand: {
    fontWeight: '900',
    letterSpacing: 1.2,
  },
  caption: {
    fontSize: 10,
    fontWeight: '700',
    overflow: 'hidden',
  },
  minuteArea: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  minuteDisplay: {
    alignItems: 'center',
    gap: 2,
  },
  numberWindow: {
    height: 35,
    minWidth: 88,
    overflow: 'hidden',
    alignItems: 'center',
    borderRadius: 9,
    borderWidth: 1,
  },
  number: {
    height: 35,
    lineHeight: 35,
    fontSize: 27,
    fontWeight: '900',
    letterSpacing: 3,
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
  minuteLabel: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 3,
  },
  compactMinuteText: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    textAlign: 'center',
    textAlignVertical: 'center',
    includeFontPadding: false,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.3,
  },
});
