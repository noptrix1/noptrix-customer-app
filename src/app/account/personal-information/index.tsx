import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '@/hooks/use-theme';
import { useAuth } from '@/providers/auth-provider';
import {
  getCustomerProfile,
  updateCustomerProfile,
  type CustomerProfile,
} from '@/services/api/customer-profile';

const GENDERS = [
  { label: 'Male', value: 'MALE' },
  { label: 'Female', value: 'FEMALE' },
  { label: 'Other', value: 'OTHER' },
  { label: 'Prefer not to say', value: 'PREFER_NOT_TO_SAY' },
] as const;

export default function PersonalInformationScreen() {
  const colors = useTheme();
  const { user, accessToken } = useAuth();

  const [profile, setProfile] = useState<CustomerProfile | null>(null);
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState<CustomerProfile['gender']>();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;

    async function load() {
      if (!accessToken) {
        setLoading(false);
        return;
      }

      try {
        const result = await getCustomerProfile(accessToken);

        if (active) {
          setProfile(result);
          setDateOfBirth(
            result.dateOfBirth ? result.dateOfBirth.slice(0, 10) : '',
          );
          setGender(result.gender);
        }
      } catch (error) {
        if (active) {
          Alert.alert(
            'Unable to load information',
            error instanceof Error ? error.message : 'Please try again.',
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, [accessToken]);

  const handleSave = async () => {
    if (!accessToken) return;

    if (dateOfBirth && !/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth)) {
      Alert.alert('Invalid date', 'Use the YYYY-MM-DD format.');
      return;
    }

    if (dateOfBirth && Number.isNaN(Date.parse(`${dateOfBirth}T00:00:00`))) {
      Alert.alert('Invalid date', 'Please enter a valid date.');
      return;
    }

    if (!dateOfBirth && !gender) {
      Alert.alert('Nothing to update', 'Please enter at least one detail.');
      return;
    }

    setSaving(true);

    try {
      const updated = await updateCustomerProfile(accessToken, {
        ...(dateOfBirth ? { dateOfBirth } : {}),
        ...(gender ? { gender } : {}),
      });

      setProfile(updated);
      Alert.alert('Saved', 'Your personal information has been updated.', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch (error) {
      Alert.alert(
        'Update failed',
        error instanceof Error ? error.message : 'Please try again.',
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topBar}>
          <Pressable
            onPress={() => router.back()}
            style={[styles.backButton, { backgroundColor: colors.backgroundElement }]}
          >
            <MaterialCommunityIcons name="arrow-left" size={23} color={colors.text} />
          </Pressable>
          <Text style={[styles.pageTitle, { color: colors.text }]}>
            Personal Information
          </Text>
          <View style={styles.backButton} />
        </View>

        <View style={styles.intro}>
          <Text style={[styles.heading, { color: colors.text }]}>
            Your personal details
          </Text>
          <Text style={[styles.description, { color: colors.textSecondary }]}>
            Keep your information up to date for a better NOPTRIX experience.
          </Text>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color={colors.primary} style={styles.loader} />
        ) : (
          <>
            <View style={[styles.card, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Account Information
              </Text>

              <Text style={[styles.label, { color: colors.textSecondary }]}>
                Full Name
              </Text>
              <View style={[styles.readOnlyField, { backgroundColor: colors.background, borderColor: colors.border }]}>
                <Text style={[styles.readOnlyText, { color: colors.text }]}>
                  {user?.name || 'Not provided'}
                </Text>
                <MaterialCommunityIcons name="lock-outline" size={17} color={colors.textSecondary} />
              </View>

              <Text style={[styles.label, { color: colors.textSecondary }]}>
                Email Address
              </Text>
              <View style={[styles.readOnlyField, { backgroundColor: colors.background, borderColor: colors.border }]}>
                <Text style={[styles.readOnlyText, { color: colors.text }]}>
                  {user?.email || 'Not provided'}
                </Text>
                <MaterialCommunityIcons name="lock-outline" size={17} color={colors.textSecondary} />
              </View>

              <Text style={[styles.label, { color: colors.textSecondary }]}>
                Phone Number
              </Text>
              <View style={[styles.readOnlyField, { backgroundColor: colors.background, borderColor: colors.border }]}>
                <Text style={[styles.readOnlyText, { color: colors.text }]}>
                  {user?.phone || 'Not provided'}
                </Text>
                <MaterialCommunityIcons name="lock-outline" size={17} color={colors.textSecondary} />
              </View>

              <Text style={[styles.helper, { color: colors.textSecondary }]}>
                These account details are currently read-only.
              </Text>
            </View>

            <View style={[styles.card, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Personal Details
              </Text>

              <Text style={[styles.label, { color: colors.textSecondary }]}>
                Date of Birth
              </Text>
              <View style={[styles.inputWrap, { backgroundColor: colors.background, borderColor: colors.border }]}>
                <MaterialCommunityIcons name="calendar-month-outline" size={20} color={colors.textSecondary} />
                <TextInput
                  value={dateOfBirth}
                  onChangeText={setDateOfBirth}
                  placeholder="YYYY-MM-DD"
                  placeholderTextColor={colors.textSecondary}
                  keyboardType="numbers-and-punctuation"
                  style={[styles.input, { color: colors.text }]}
                  maxLength={10}
                />
              </View>

              <Text style={[styles.helper, { color: colors.textSecondary }]}>
                Enter your date in year-month-day format.
              </Text>

              <Text style={[styles.label, { color: colors.textSecondary, marginTop: 22 }]}>
                Gender
              </Text>
              <View style={styles.genderList}>
                {GENDERS.map((option) => {
                  const selected = gender === option.value;

                  return (
                    <Pressable
                      key={option.value}
                      onPress={() => setGender(option.value)}
                      style={[
                        styles.genderOption,
                        {
                          backgroundColor: selected ? colors.backgroundSelected : colors.background,
                          borderColor: selected ? colors.primary : colors.border,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.genderText,
                          { color: selected ? colors.primary : colors.text },
                        ]}
                      >
                        {option.label}
                      </Text>
                      <MaterialCommunityIcons
                        name={selected ? 'radiobox-marked' : 'radiobox-blank'}
                        size={21}
                        color={selected ? colors.primary : colors.textSecondary}
                      />
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <Pressable
              onPress={handleSave}
              disabled={saving}
              style={[
                styles.saveButton,
                { backgroundColor: colors.primary, opacity: saving ? 0.65 : 1 },
              ]}
            >
              {saving ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <Text style={styles.saveText}>Save Changes</Text>
                  <MaterialCommunityIcons name="arrow-right" size={20} color="#FFFFFF" />
                </>
              )}
            </Pressable>

            {profile?.updatedAt ? (
              <Text style={[styles.updatedText, { color: colors.textSecondary }]}>
                Last updated: {new Date(profile.updatedAt).toLocaleDateString()}
              </Text>
            ) : null}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 35 },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 25 },
  backButton: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  pageTitle: { fontSize: 18, fontWeight: '800' },
  intro: { marginBottom: 22, gap: 7 },
  heading: { fontSize: 24, fontWeight: '800' },
  description: { fontSize: 13, lineHeight: 20 },
  card: { padding: 18, borderRadius: 20, borderWidth: StyleSheet.hairlineWidth, marginBottom: 17 },
  sectionTitle: { fontSize: 16, fontWeight: '800', marginBottom: 17 },
  label: { fontSize: 12, fontWeight: '700', marginBottom: 8 },
  readOnlyField: { minHeight: 49, borderRadius: 12, borderWidth: 1, paddingHorizontal: 13, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 15 },
  readOnlyText: { fontSize: 14, fontWeight: '600' },
  inputWrap: { minHeight: 51, borderRadius: 12, borderWidth: 1, paddingHorizontal: 13, flexDirection: 'row', alignItems: 'center', gap: 10 },
  input: { flex: 1, fontSize: 14, paddingVertical: 12 },
  helper: { fontSize: 11, lineHeight: 17, marginTop: 7 },
  genderList: { gap: 9 },
  genderOption: { minHeight: 48, borderRadius: 12, borderWidth: 1, paddingHorizontal: 13, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  genderText: { fontSize: 13, fontWeight: '600' },
  saveButton: { minHeight: 54, borderRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, marginTop: 5 },
  saveText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  loader: { marginTop: 45 },
  updatedText: { fontSize: 11, textAlign: 'center', marginTop: 14 },
});
