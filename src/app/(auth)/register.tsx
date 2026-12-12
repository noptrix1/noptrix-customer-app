import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '@/hooks/use-theme';
import { registerAccount } from '@/services/api/auth';

export default function RegisterScreen() {
  const colors = useTheme();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    if (!name.trim() || !email.trim() || !password) {
      setError('Please complete all required fields.');
      return;
    }

    if (name.trim().length < 2) {
      setError('Name must contain at least 2 characters.');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    if (phone && !/^\d{11}$/.test(phone)) {
      setError('Phone number must contain exactly 11 digits.');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const result = await registerAccount({
        name,
        email,
        password,
        ...(phone ? { phone } : {}),
      });

      router.push({
        pathname: '/(auth)/verify-email',
        params: {
          registrationId: result.registrationId,
          email: result.email,
        },
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Registration failed. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  }

  const inputStyle = [
    styles.input,
    {
      color: colors.text,
      backgroundColor: colors.backgroundElement,
      borderColor: colors.border,
    },
  ];

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.brand}>
            <Text style={[styles.brandName, { color: colors.primary }]}>
              NOPTRIX
            </Text>
            <Text style={[styles.brandCaption, { color: colors.textSecondary }]}>
              YOUR WORLD. YOUR SHOP.
            </Text>
          </View>

          <View style={styles.heading}>
            <Text style={[styles.title, { color: colors.text }]}>
              Create account
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Join NOPTRIX and start shopping.
            </Text>
          </View>

          <View style={styles.form}>
            <Text style={[styles.label, { color: colors.text }]}>Full name *</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Enter your full name"
              placeholderTextColor={colors.textSecondary}
              autoCapitalize="words"
              editable={!loading}
              style={inputStyle}
            />

            <Text style={[styles.label, { color: colors.text }]}>Email address *</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              placeholderTextColor={colors.textSecondary}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              editable={!loading}
              style={inputStyle}
            />

            <Text style={[styles.label, { color: colors.text }]}>
              Phone number (optional)
            </Text>
            <TextInput
              value={phone}
              onChangeText={(value) => setPhone(value.replace(/\D/g, '').slice(0, 11))}
              placeholder="11-digit phone number"
              placeholderTextColor={colors.textSecondary}
              keyboardType="phone-pad"
              editable={!loading}
              maxLength={11}
              style={inputStyle}
            />

            <Text style={[styles.label, { color: colors.text }]}>Password *</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="At least 8 characters"
              placeholderTextColor={colors.textSecondary}
              secureTextEntry
              autoCapitalize="none"
              editable={!loading}
              style={inputStyle}
            />

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <Pressable
              onPress={handleRegister}
              disabled={loading}
              style={[
                styles.button,
                { backgroundColor: colors.primary },
                loading && styles.disabled,
              ]}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>Create Account</Text>
              )}
            </Pressable>
          </View>

          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: colors.textSecondary }]}>
              Already have an account?
            </Text>
            <Pressable
              disabled={loading}
              onPress={() => router.replace('/(auth)/login')}
            >
              <Text style={[styles.link, { color: colors.primary }]}>Sign in</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  content: {
    flexGrow: 1,
    paddingHorizontal: 26,
    paddingTop: 35,
    paddingBottom: 30,
    justifyContent: 'center',
  },
  brand: { alignItems: 'center', marginBottom: 38 },
  brandName: { fontSize: 30, fontWeight: '900', letterSpacing: 3 },
  brandCaption: { fontSize: 10, fontWeight: '700', letterSpacing: 2, marginTop: 7 },
  heading: { marginBottom: 24 },
  title: { fontSize: 29, fontWeight: '800', letterSpacing: -0.8 },
  subtitle: { fontSize: 14, marginTop: 8 },
  form: { gap: 10 },
  label: { fontSize: 13, fontWeight: '700', marginTop: 4 },
  input: {
    height: 52,
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 15,
    fontSize: 14,
  },
  error: { color: '#DC2626', fontSize: 13, lineHeight: 19 },
  button: {
    height: 54,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  disabled: { opacity: 0.65 },
  buttonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
    marginTop: 26,
  },
  footerText: { fontSize: 13 },
  link: { fontSize: 13, fontWeight: '800' },
});
