import { ActivityIndicator, Alert, ScrollView, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '@/hooks/use-theme';
import { useAuth } from '@/providers/auth-provider';
import { AccountHeader } from '@/components/account/AccountHeader';
import { AccountMenuSection } from '@/components/account/AccountMenuSection';
import { AccountFooter } from '@/components/account/AccountFooter';
import LoginScreen from '@/components/auth/LoginScreen';

export default function AccountScreen() {
  const colors = useTheme();
  const { isLoading, isAuthenticated, signOut, user } = useAuth();

  if (isLoading) {
    return (
      <View style={[styles.loading, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <AccountHeader
          userName={user?.name || user?.email || "My Account"}
          onProfilePress={() => router.push('/account/profile')}
        />

        <AccountMenuSection
          title="My Shopping"
          items={[
            {
              title: 'My Orders',
              subtitle: 'Track, manage and view your orders',
              icon: 'package-variant-closed',
              onPress: () => router.push('/orders'),
            },
            {
              title: 'Wishlist',
              subtitle: 'Your saved products',
              icon: 'heart-outline',
              onPress: () => router.push('/account/wishlist'),
            },
            {
              title: 'Recently Viewed',
              subtitle: 'Products you viewed recently',
              icon: 'history',
              onPress: () => router.push('/account/recently-viewed'),
            },
            {
              title: 'My Reviews',
              subtitle: 'Your product reviews',
              icon: 'star-outline',
              onPress: () => router.push('/account/reviews'),
            },
          ]}
        />

        <AccountMenuSection
          title="Account"
          items={[
            {
              title: 'Personal Information',
              subtitle: 'Manage your personal details',
              icon: 'account-outline',
              onPress: () => router.push('/account/personal-information'),
            },
            {
              title: 'My Addresses',
              subtitle: 'Manage delivery addresses',
              icon: 'map-marker-outline',
              onPress: () => router.push('/account/addresses'),
            },
            {
              title: 'Payment Methods',
              subtitle: 'Manage your payment options',
              icon: 'credit-card-outline',
              onPress: () => router.push('/account/payments'),
            },

            {
              title: 'Returns',
              subtitle: 'Request or track a product return',
              icon: 'package-variant',
              onPress: () => router.push('/account/returns'),
            },
            {
              title: 'Refunds',
              subtitle: 'Track your refund status',
              icon: 'cash-refund',
              onPress: () => router.push('/account/refunds'),
            },

            {
              title: 'Coupons & Offers',
              subtitle: 'View your available discounts',
              icon: 'ticket-percent-outline',
              onPress: () => router.push('/account/coupons'),
            },
            {
              title: 'Loyalty & Rewards',
              subtitle: 'Your points and rewards',
              icon: 'gift-outline',
              onPress: () => router.push('/account/loyalty'),
            },
          ]}
        />

        <AccountMenuSection
          title="Preferences & Support"
          items={[
            {
              title: 'Notifications',
              subtitle: 'Manage alerts and updates',
              icon: 'bell-outline',
              onPress: () => router.push('/notifications'),
            },
            {
              title: 'Language',
              subtitle: 'Choose your preferred language',
              icon: 'translate',
              onPress: () => router.push('/account/language'),
            },
            {
              title: 'Settings',
              subtitle: 'Theme and app preferences',
              icon: 'cog-outline',
              onPress: () => router.push('/account/preferences'),
            },
            {
              title: 'Security',
              subtitle: 'Password and active sessions',
              icon: 'shield-lock-outline',
              onPress: () => router.push('/account/security'),
            },
            {
              title: 'Help & Support',
              subtitle: 'Get help with your shopping',
              icon: 'headset',
              onPress: () => router.push('/account/support'),
            },
            {
              title: 'About NOPTRIX',
              subtitle: 'Learn more about our app',
              icon: 'information-outline',
              onPress: () => router.push('/account/about'),
            },
          ]}
        />

        <AccountMenuSection
          title="Session"
          items={[
            {
              title: 'Sign Out',
              subtitle: 'Sign out from your NOPTRIX account',
              icon: 'logout',
              danger: true,
              onPress: () => {
                Alert.alert(
                  'Sign Out',
                  'Are you sure you want to sign out?',
                  [
                    { text: 'Cancel', style: 'cancel' },
                    {
                      text: 'Sign Out',
                      style: 'destructive',
                      onPress: () => {
                        void signOut().catch((error: unknown) => {
                          Alert.alert(
                            'Sign Out Failed',
                            error instanceof Error
                              ? error.message
                              : 'Please try again.',
                          );
                        });
                      },
                    },
                  ],
                );
              },
            },
          ]}
        />

        <AccountFooter />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 30,
  },
});
