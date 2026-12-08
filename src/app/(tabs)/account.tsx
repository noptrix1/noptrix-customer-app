import { router } from 'expo-router';

import { CustomerTabScreen } from '@/components/layout/CustomerTabScreen';

export default function AccountScreen() {
  return (
    <CustomerTabScreen
      eyebrow="YOUR ACCOUNT"
      title="Welcome to NOPTRIX"
      description="Sign in to manage your profile, addresses and orders."
      actionLabel="Account settings"
      onAction={() => router.push('/account/preferences')}
    />
  );
}
