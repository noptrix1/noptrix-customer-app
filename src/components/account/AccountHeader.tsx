import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';

type Props = {
  onProfilePress: () => void;
  userName: string;
};

export function AccountHeader({ onProfilePress, userName }: Props) {
  const colors = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <View style={styles.copy}>
          <Text style={[styles.eyebrow, { color: colors.primary }]}>
            YOUR ACCOUNT
          </Text>
          <Text style={[styles.title, { color: colors.text }]}>
            {userName}
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Manage your profile and preferences.
          </Text>
        </View>

        <Pressable
          onPress={onProfilePress}
          accessibilityRole="button"
          accessibilityLabel="Open profile"
          style={[
            styles.profileButton,
            {
              backgroundColor: colors.backgroundElement,
              borderColor: colors.border,
            },
          ]}
        >
          <MaterialCommunityIcons
            name="account-circle-outline"
            size={29}
            color={colors.text}
          />
        </Pressable>
      </View>

      <Pressable
        onPress={onProfilePress}
        style={[
          styles.profileCard,
          {
            backgroundColor: colors.backgroundElement,
            borderColor: colors.border,
          },
        ]}
      >
        <View
          style={[
            styles.avatar,
            { backgroundColor: colors.backgroundSelected },
          ]}
        >
          <MaterialCommunityIcons
            name="account-outline"
            size={29}
            color={colors.primary}
          />
        </View>

        <View style={styles.profileInfo}>
          <Text style={[styles.profileTitle, { color: colors.text }]}>
            {userName}
          </Text>
          <Text style={[styles.profileSubtitle, { color: colors.textSecondary }]}>
            View and manage your personal information
          </Text>
        </View>

        <MaterialCommunityIcons
          name="chevron-right"
          size={23}
          color={colors.textSecondary}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 28,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 23,
  },
  copy: {
    flex: 1,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  title: {
    fontSize: 29,
    fontWeight: '800',
    letterSpacing: -0.7,
  },
  subtitle: {
    fontSize: 13,
    marginTop: 6,
  },
  profileButton: {
    width: 45,
    height: 45,
    borderRadius: 15,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  profileCard: {
    minHeight: 88,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 18,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
    gap: 5,
  },
  profileTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  profileSubtitle: {
    fontSize: 11,
    lineHeight: 16,
  },
});
