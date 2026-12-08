import { useEffect, useState } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import type { ThemeColors } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];

type TabItem = {
  label: string;
  icon: IconName;
  activeIcon: IconName;
  path: string;
};

type Props = {
  state: {
    index: number;
    routes: { key: string; name: string }[];
  };
};

const ITEMS: Record<string, TabItem> = {
  index: {
    label: 'Home',
    icon: 'home-variant-outline',
    activeIcon: 'home-variant',
    path: '/(tabs)',
  },
  categories: {
    label: 'Categories',
    icon: 'view-grid-outline',
    activeIcon: 'view-grid',
    path: '/(tabs)/categories',
  },
  sales: {
    label: 'Sales',
    icon: 'tag-outline',
    activeIcon: 'tag',
    path: '/(tabs)/sales',
  },
  cart: {
    label: 'Cart',
    icon: 'shopping-outline',
    activeIcon: 'shopping',
    path: '/(tabs)/cart',
  },
  account: {
    label: 'Account',
    icon: 'account-outline',
    activeIcon: 'account',
    path: '/(tabs)/account',
  },
};

function DockItem({
  item,
  focused,
  colors,
  onPress,
}: {
  item: TabItem;
  focused: boolean;
  colors: ThemeColors;
  onPress: () => void;
}) {
  const [progress] = useState(() => new Animated.Value(focused ? 1 : 0));

  useEffect(() => {
    Animated.spring(progress, {
      toValue: focused ? 1 : 0,
      damping: 12,
      stiffness: 190,
      mass: 0.65,
      useNativeDriver: true,
    }).start();
  }, [focused, progress]);

  const scale = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0.88, 1.13],
  });

  const lift = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -4],
  });

  const dotScale = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const inactive = colors.textSecondary;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityLabel={item.label}
      accessibilityState={{ selected: focused }}
      style={styles.item}
    >
      <Animated.View
        style={[
          styles.itemIcon,
          {
            transform: [
              { translateY: lift },
              { scale },
            ],
          },
        ]}
      >
        {item.label === 'Sales' ? (
          <View style={styles.salesIcons}>
            <MaterialCommunityIcons
              name={focused ? item.activeIcon : item.icon}
              size={21}
              color={focused ? colors.primary : inactive}
            />
            <MaterialCommunityIcons
              name="fire"
              size={17}
              color={focused ? colors.accent : inactive}
              style={styles.salesFire}
            />
          </View>
        ) : (
          <MaterialCommunityIcons
            name={focused ? item.activeIcon : item.icon}
            size={24}
            color={focused ? colors.primary : inactive}
          />
        )}
      </Animated.View>

      <Text
        numberOfLines={1}
        style={[
          styles.itemLabel,
          {
            color: focused ? colors.primary : inactive,
            fontWeight: focused ? '800' : '600',
          },
        ]}
      >
        {item.label}
      </Text>

      <Animated.View
        style={[
          styles.indicator,
          { backgroundColor: colors.primary, transform: [{ scale: dotScale }] },
        ]}
      />
    </Pressable>
  );
}


export function CustomerBottomTabBar({ state }: Props) {
  const router = useRouter();
  const colors = useTheme();
  const insets = useSafeAreaInsets();

  const visibleRoutes = state.routes.filter(
    (route) => ITEMS[route.name],
  );

  const renderItem = (route: Props['state']['routes'][number]) => {
    const item = ITEMS[route.name];
    if (!item) return null;

    const focused = state.routes[state.index]?.name === route.name;
    const onPress = () => {
      if (!focused) router.navigate(item.path as never);
    };

    if (route.name === 'sales') {
      return (
        <DockItem
          key={route.key}
          item={item}
          focused={focused}
          colors={colors}
          onPress={onPress}
        />
      );
    }

    return (
      <DockItem
        key={route.key}
        item={item}
        focused={focused}
        colors={colors}
        onPress={onPress}
      />
    );
  };

  return (
    <View
      style={[
        styles.wrapper,
        { paddingBottom: Math.max(insets.bottom, 10) },
      ]}
    >
      <View
        style={[
          styles.dock,
          {
            backgroundColor: colors.tabBar,
            borderColor: colors.border,
            shadowColor: colors.shadow,
          },
        ]}
      >
        {visibleRoutes.map(renderItem)}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  salesIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  salesFire: {
    marginLeft: -3,
    marginTop: -9,
  },
  wrapper: {
    paddingHorizontal: 15,
    paddingTop: 17,
    backgroundColor: 'transparent',
  },
  dock: {
    minHeight: 73,
    borderRadius: 25,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 5,
    paddingTop: 8,
    paddingBottom: 5,
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.12,
    shadowRadius: 17,
    elevation: 9,
  },
  item: {
    flex: 1,
    minWidth: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  itemIcon: {
    width: 39,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemLabel: {
    fontSize: 10,
    letterSpacing: 0.05,
  },
  indicator: {
    width: 5,
    height: 5,
    borderRadius: 3,
    marginTop: 2,
  },
});
