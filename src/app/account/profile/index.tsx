import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '@/hooks/use-theme';
import { useAuth } from '@/providers/auth-provider';
import {
  getCustomerProfile,
  uploadCustomerAvatar,
  type CustomerProfile,
} from '@/services/api/customer-profile';

export default function ProfileScreen() {
  const colors = useTheme();
  const { user, accessToken } = useAuth();

  const [profile, setProfile] = useState<CustomerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const loadProfile = useCallback(async (refresh = false) => {
    if (!accessToken) return;

    if (refresh) setRefreshing(true);
    else setLoading(true);

    try {
      setError('');
      const result = await getCustomerProfile(accessToken);
      setProfile(result);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to load profile.',
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [accessToken]);

  useEffect(() => {
    void loadProfile();
  }, [loadProfile]);

  const pickAvatar = async () => {
    if (uploadingAvatar) return;

    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert('Permission required', 'Please allow photo library access.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (result.canceled || !result.assets[0]) return;

      const asset = result.assets[0];
      setSelectedAvatar(asset.uri);

      if (!accessToken) {
        Alert.alert('Login required', 'Please sign in again.');
        return;
      }

      setUploadingAvatar(true);

      const updatedProfile = await uploadCustomerAvatar(accessToken, {
        uri: asset.uri,
        name: asset.fileName || 'profile-photo.jpg',
        type: asset.mimeType || 'image/jpeg',
      });

      setProfile(updatedProfile);
      setSelectedAvatar(null);
      Alert.alert('Success', 'Profile photo uploaded successfully.');
    } catch (err) {
      Alert.alert(
        'Upload failed',
        err instanceof Error ? err.message : 'Unable to upload photo.',
      );
    } finally {
      setUploadingAvatar(false);
    }
  };

  const InfoRow = ({
    icon,
    label,
    value,
  }: {
    icon: keyof typeof MaterialCommunityIcons.glyphMap;
    label: string;
    value: string;
  }) => (
    <View style={styles.infoRow}>
      <View style={[styles.infoIcon, { backgroundColor: colors.backgroundSelected }]}>
        <MaterialCommunityIcons name={icon} size={20} color={colors.primary} />
      </View>
      <View style={styles.infoContent}>
        <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
          {label}
        </Text>
        <Text style={[styles.infoValue, { color: colors.text }]}>
          {value || 'Not provided'}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => void loadProfile(true)}
            tintColor={colors.primary}
          />
        }
      >
        <View style={styles.topBar}>
          <Pressable
            onPress={() => router.back()}
            style={[styles.backButton, { backgroundColor: colors.backgroundElement }]}
          >
            <MaterialCommunityIcons name="arrow-left" size={23} color={colors.text} />
          </Pressable>
          <Text style={[styles.pageTitle, { color: colors.text }]}>My Profile</Text>
          <View style={styles.backButton} />
        </View>

        <View style={[styles.hero, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}>
          <Pressable
            onPress={() => void pickAvatar()}
            style={[styles.avatar, { backgroundColor: colors.backgroundSelected }]}
          >
            {selectedAvatar || profile?.avatar ? (
              <Image
                source={{ uri: selectedAvatar || profile?.avatar }}
                style={styles.avatarImage}
              />
            ) : (
              <MaterialCommunityIcons name="account-circle" size={62} color={colors.primary} />
            )}
            <View style={[styles.cameraBadge, { backgroundColor: colors.primary, borderColor: colors.backgroundElement }]}>
              <MaterialCommunityIcons name="camera" size={15} color="#FFFFFF" />
            </View>
          </Pressable>
          <Pressable
            onPress={() => void pickAvatar()}
            disabled={uploadingAvatar}
          >
            <Text style={[styles.changePhoto, { color: colors.primary }]}>
              {uploadingAvatar ? 'Uploading photo...' : 'Change profile photo'}
            </Text>
          </Pressable>
          <Text style={[styles.name, { color: colors.text }]}>
            {user?.name || 'Account Holder'}
          </Text>
          <Text style={[styles.email, { color: colors.textSecondary }]}>
            {user?.email || ''}
          </Text>
          <View style={styles.verified}>
            <MaterialCommunityIcons
              name={user?.isVerified ? 'check-decagram' : 'alert-circle-outline'}
              size={15}
              color={user?.isVerified ? colors.success : colors.textSecondary}
            />
            <Text style={[styles.verifiedText, { color: colors.textSecondary }]}>
              {user?.isVerified ? 'Verified Account' : 'Email not verified'}
            </Text>
          </View>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color={colors.primary} style={styles.loader} />
        ) : error ? (
          <View style={styles.errorBox}>
            <Text style={[styles.errorText, { color: colors.error }]}>{error}</Text>
            <Pressable onPress={() => void loadProfile()}>
              <Text style={[styles.retry, { color: colors.primary }]}>Try Again</Text>
            </Pressable>
          </View>
        ) : (
          <>
            <View style={[styles.section, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Account Details</Text>
              <InfoRow icon="account-outline" label="Full Name" value={user?.name || ''} />
              <InfoRow icon="email-outline" label="Email Address" value={user?.email || ''} />
              <InfoRow icon="phone-outline" label="Phone Number" value={user?.phone || ''} />
              <InfoRow icon="identifier" label="Customer ID" value={profile?._id || user?.id || ''} />
              <InfoRow icon="shield-check-outline" label="Account Status" value={profile?.status || 'Active'} />
            </View>

            <Pressable
              onPress={() => router.push('/account/personal-information')}
              style={[styles.editCard, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}
            >
              <View style={[styles.editIcon, { backgroundColor: colors.backgroundSelected }]}>
                <MaterialCommunityIcons name="account-edit-outline" size={23} color={colors.primary} />
              </View>
              <View style={styles.editCopy}>
                <Text style={[styles.editTitle, { color: colors.text }]}>Personal Information</Text>
                <Text style={[styles.editSubtitle, { color: colors.textSecondary }]}>
                  View and manage your personal details
                </Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={23} color={colors.textSecondary} />
            </Pressable>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 32 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 },
  backButton: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  pageTitle: { fontSize: 19, fontWeight: '800' },
  hero: { alignItems: 'center', padding: 24, borderRadius: 22, borderWidth: StyleSheet.hairlineWidth, marginBottom: 20 },
  avatar: { width: 94, height: 94, borderRadius: 32, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  avatarImage: { width: '100%', height: '100%', borderRadius: 32 },
  cameraBadge: { position: 'absolute', right: -3, bottom: -3, width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', borderWidth: 3 },
  changePhoto: { fontSize: 12, fontWeight: '700', marginBottom: 13 },
  name: { fontSize: 22, fontWeight: '800' },
  email: { fontSize: 13, marginTop: 5 },
  verified: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 11 },
  verifiedText: { fontSize: 12, fontWeight: '600' },
  section: { padding: 17, borderRadius: 20, borderWidth: StyleSheet.hairlineWidth, marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '800', marginBottom: 10 },
  infoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13, gap: 12 },
  infoIcon: { width: 40, height: 40, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  infoContent: { flex: 1, gap: 4 },
  infoLabel: { fontSize: 11, fontWeight: '600' },
  infoValue: { fontSize: 14, fontWeight: '700' },
  editCard: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 18, borderWidth: StyleSheet.hairlineWidth, gap: 12 },
  editIcon: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  editCopy: { flex: 1, gap: 4 },
  editTitle: { fontSize: 14, fontWeight: '800' },
  editSubtitle: { fontSize: 11 },
  loader: { marginTop: 40 },
  errorBox: { padding: 20, alignItems: 'center', gap: 12 },
  errorText: { fontSize: 13, textAlign: 'center' },
  retry: { fontSize: 14, fontWeight: '800' },
});
