import { useEffect, useRef } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { Colors } from '@/constants/theme';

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
    routes: Array<{ key: string; name: string }>;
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
  dark,
  onPress,
}: {
  item: TabItem;
  focused: boolean;
  dark: boolean;
  onPress: () => void;
}) {
  const progress = useRef(
    new Animated.Value(focused ? 1 : 0),
  ).current;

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

  const inactive = dark ? '#94A3B8' : '#64748B';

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
              color={focused ? '#2563EB' : inactive}
            />
            <MaterialCommunityIcons
              name="fire"
              size={17}
              color={focused ? '#F97316' : inactive}
              style={styles.salesFire}
            />
          </View>
        ) : (
          <MaterialCommunityIcons
            name={focused ? item.activeIcon : item.icon}
            size={24}
            color={focused ? '#2563EB' : inactive}
          />
        )}
      </Animated.View>

      <Text
        numberOfLines={1}
        style={[
          styles.itemLabel,
          {
            color: focused ? '#2563EB' : inactive,
            fontWeight: focused ? '800' : '600',
          },
        ]}
      >
        {item.label}
      </Text>

      <Animated.View
        style={[
          styles.indicator,
          { transform: [{ scale: dotScale }] },
        ]}
      />
    </Pressable>
  );
}


export function CustomerBottomTabBar({ state }: Props) {
  const router = useRouter();
  const scheme = useColorScheme();
  const dark = scheme === 'dark';
  const colors = Colors[dark ? 'dark' : 'light'];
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
          dark={dark}
          onPress={onPress}
        />
      );
    }

    return (
      <DockItem
        key={route.key}
        item={item}
        focused={focused}
        dark={dark}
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
            backgroundColor: colors.backgroundElement,
            borderColor: colors.border,
            shadowColor: '#000000',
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
    backgroundColor: '#2563EB',
    marginTop: 2,
  },
  salesItem: {
    flex: 1,
    minWidth: 0,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -23,
  },
  salesOuter: {
    width: 62,
    height: 62,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.22,
    shadowRadius: 11,
    elevation: 8,
  },
  salesOuterActive: {
    shadowOpacity: 0.38,
    shadowRadius: 15,
    elevation: 11,
  },
  salesHex: {
    width: 53,
    height: 53,
    borderRadius: 18,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '45deg' }],
  },
  salesCircle: {
    width: 43,
    height: 43,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-45deg' }],
  },
  salesCircleActive: {
    backgroundColor: '#1D4ED8',
  },
  salesCircleIdle: {
    backgroundColor: '#3B82F6',
  },
  salesSparkle: {
    position: 'absolute',
    right: 1,
    top: 1,
    width: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: '#F59E0B',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  salesLabel: {
    marginTop: 5,
    fontSize: 10,
    fontWeight: '600',
  },
  salesLabelActive: {
    fontWeight: '800',
  },
});
