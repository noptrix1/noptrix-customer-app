import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { AccountMenuItem } from './AccountMenuItem';

type MenuItem = {
  title: string;
  subtitle?: string;
  icon: React.ComponentProps<
    typeof import('@expo/vector-icons').MaterialCommunityIcons
  >['name'];
  onPress: () => void;
  danger?: boolean;
};

type Props = {
  title: string;
  items: MenuItem[];
};

export function AccountMenuSection({ title, items }: Props) {
  const colors = useTheme();

  return (
    <View style={styles.section}>
      <Text style={[styles.heading, { color: colors.text }]}>{title}</Text>

      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.backgroundElement,
            borderColor: colors.border,
          },
        ]}
      >
        {items.map((item, index) => (
          <View key={item.title}>
            {index > 0 ? (
              <View
                style={[styles.divider, { backgroundColor: colors.border }]}
              />
            ) : null}

            <AccountMenuItem {...item} />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 25,
  },
  heading: {
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 12,
    letterSpacing: -0.2,
  },
  card: {
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 14,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 55,
  },
});
