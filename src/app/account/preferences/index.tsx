import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack, router } from 'expo-router';

import { useTheme } from '@/hooks/use-theme';
import {
  useSignatureTheme,
  type ThemePreference,
} from '@/providers/theme-provider';

const THEME_OPTIONS: {
  value: ThemePreference;
  label: string;
  description: string;
  icon: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
}[] = [
  {
    value: 'light',
    label: 'Light',
    description: 'A bright, crisp shopping experience.',
    icon: 'white-balance-sunny',
  },
  {
    value: 'dark',
    label: 'Dark',
    description: 'A calm, low-light navy appearance.',
    icon: 'moon-waning-crescent',
  },
  {
    value: 'system',
    label: 'System Default',
    description: 'Match the appearance set on your device.',
    icon: 'theme-light-dark',
  },
];

export default function AccountPreferencesScreen() {
  const colors = useTheme();
  const { preference, resolvedTheme, setPreference } = useSignatureTheme();
  const [saveError, setSaveError] = useState('');

  const selectTheme = async (nextPreference: ThemePreference) => {
    if (nextPreference === preference) return;

    setSaveError('');
    try {
      await setPreference(nextPreference);
    } catch (error) {
      console.error('Unable to save the NOPTRIX theme preference.', error);
      setSaveError(
        'Your theme changed for this session, but your preference could not be saved.',
      );
    }
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() => router.back()}
            style={[
              styles.backButton,
              {
                backgroundColor: colors.backgroundElement,
                borderColor: colors.border,
              },
            ]}
          >
            <MaterialCommunityIcons
              name="chevron-left"
              size={24}
              color={colors.text}
            />
          </Pressable>
          <View style={styles.headerCopy}>
            <Text style={[styles.headerEyebrow, { color: colors.primary }]}>
              YOUR ACCOUNT
            </Text>
            <Text style={[styles.headerTitle, { color: colors.text }]}>
              Account settings
            </Text>
          </View>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Appearance
          </Text>
          <Text style={[styles.sectionDescription, { color: colors.textSecondary }]}>
            Personalize how NOPTRIX looks on this device.
          </Text>
        </View>

        <Text style={[styles.fieldLabel, { color: colors.text }]}>
          Theme Mode
        </Text>
        <View style={styles.options}>
          {THEME_OPTIONS.map((option) => {
            const selected = preference === option.value;
            return (
              <Pressable
                key={option.value}
                accessibilityRole="radio"
                accessibilityLabel={`${option.label}. ${option.description}`}
                accessibilityState={{ checked: selected }}
                onPress={() => void selectTheme(option.value)}
                style={[
                  styles.option,
                  {
                    backgroundColor: selected
                      ? colors.backgroundSelected
                      : colors.backgroundElement,
                    borderColor: selected ? colors.primary : colors.border,
                  },
                ]}
              >
                <View
                  style={[
                    styles.optionIcon,
                    {
                      backgroundColor: selected
                        ? colors.backgroundElement
                        : colors.background,
                    },
                  ]}
                >
                  <MaterialCommunityIcons
                    name={option.icon}
                    size={21}
                    color={selected ? colors.primary : colors.textSecondary}
                  />
                </View>
                <View style={styles.optionCopy}>
                  <Text style={[styles.optionTitle, { color: colors.text }]}>
                    {option.label}
                  </Text>
                  <Text
                    style={[
                      styles.optionDescription,
                      { color: colors.textSecondary },
                    ]}
                  >
                    {option.description}
                  </Text>
                </View>
                <View
                  style={[
                    styles.radio,
                    {
                      borderColor: selected ? colors.primary : colors.border,
                      backgroundColor: selected
                        ? colors.primary
                        : 'transparent',
                    },
                  ]}
                >
                  {selected ? (
                    <MaterialCommunityIcons
                      name="check"
                      size={14}
                      color={colors.onPrimary}
                    />
                  ) : null}
                </View>
              </Pressable>
            );
          })}
        </View>

        <View
          style={[
            styles.activeMode,
            {
              backgroundColor: colors.backgroundElement,
              borderColor: colors.border,
            },
          ]}
        >
          <MaterialCommunityIcons
            name="check-circle"
            size={18}
            color={colors.success}
          />
          <Text style={[styles.activeModeText, { color: colors.textSecondary }]}>
            Currently using {resolvedTheme === 'dark' ? 'Dark' : 'Light'} theme
          </Text>
        </View>

        {saveError ? (
          <Text accessibilityRole="alert" style={[styles.error, { color: colors.error }]}>
            {saveError}
          </Text>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 36,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 34,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCopy: {
    flex: 1,
  },
  headerEyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.4,
    marginBottom: 3,
  },
  headerTitle: {
    fontSize: 21,
    fontWeight: '800',
  },
  sectionHeading: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 27,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  sectionDescription: {
    fontSize: 14,
    lineHeight: 21,
    marginTop: 7,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 11,
  },
  options: {
    gap: 10,
  },
  option: {
    minHeight: 82,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 17,
    borderWidth: 1,
    padding: 14,
    gap: 12,
  },
  optionIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionCopy: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  optionDescription: {
    fontSize: 12,
    lineHeight: 17,
    marginTop: 4,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeMode: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 9,
    borderRadius: 14,
    borderWidth: 1,
    marginTop: 18,
  },
  activeModeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  error: {
    fontSize: 13,
    lineHeight: 18,
    marginTop: 14,
  },
});