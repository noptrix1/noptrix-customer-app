import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';

type Props = {
  title: string;
  subtitle?: string;
  icon: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
  onPress: () => void;
  danger?: boolean;
};

export function AccountMenuItem({
  title,
  subtitle,
  icon,
  onPress,
  danger = false,
}: Props) {
  const colors = useTheme();
  const itemColor = danger ? colors.error : colors.text;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.container,
        { opacity: pressed ? 0.65 : 1 },
      ]}
    >
      <View
        style={[
          styles.iconBox,
          {
            backgroundColor: danger
              ? colors.backgroundSelected
              : colors.background,
          },
        ]}
      >
        <MaterialCommunityIcons
          name={icon}
          size={21}
          color={danger ? colors.error : colors.textSecondary}
        />
      </View>

      <View style={styles.content}>
        <Text style={[styles.title, { color: itemColor }]}>{title}</Text>
        {subtitle ? (
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {subtitle}
          </Text>
        ) : null}
      </View>

      <MaterialCommunityIcons
        name="chevron-right"
        size={21}
        color={colors.textSecondary}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 67,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    paddingVertical: 10,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 11,
  },
});
