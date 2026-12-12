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
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '@/hooks/use-theme';
import { verifyRegistrationEmail } from '@/services/api/auth';

export default function VerifyEmailScreen() {
  const colors = useTheme();
  const params = useLocalSearchParams<{
    registrationId: string;
    email: string;
  }>();

  const registrationId = Array.isArray(params.registrationId)
    ? params.registrationId[0]
    : params.registrationId;

  const email = Array.isArray(params.email) ? params.email[0] : params.email;

  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);

  async function handleVerify() {
    if (!registrationId || !email) {
      setError('Registration details are missing. Please register again.');
      return;
    }

    if (!/^\d{6}$/.test(code)) {
      setError('Enter the 6-digit verification code.');
      return;
    }

    try {
      setLoading(true);
      setError('');

      await verifyRegistrationEmail({
        registrationId,
        email,
        code,
      });

      setVerified(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Verification failed. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={[styles.brand, { color: colors.primary }]}>NOPTRIX</Text>

          {verified ? (
            <>
              <Text style={[styles.title, { color: colors.text }]}>
                Email verified!
              </Text>
              <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                Your account is ready. Sign in to continue.
              </Text>
              <Pressable
                onPress={() => router.replace('/(auth)/login')}
                style={[styles.button, { backgroundColor: colors.primary }]}
              >
                <Text style={styles.buttonText}>Go to Sign In</Text>
              </Pressable>
            </>
          ) : (
            <>
              <Text style={[styles.title, { color: colors.text }]}>
                Verify your email
              </Text>
              <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                Enter the 6-digit code sent to {email || 'your email address'}.
              </Text>

              <TextInput
                value={code}
                onChangeText={(value) => setCode(value.replace(/\D/g, '').slice(0, 6))}
                placeholder="000000"
                placeholderTextColor={colors.textSecondary}
                keyboardType="number-pad"
                maxLength={6}
                editable={!loading}
                style={[
                  styles.codeInput,
                  {
                    color: colors.text,
                    backgroundColor: colors.backgroundElement,
                    borderColor: colors.border,
                  },
                ]}
              />

              {error ? <Text style={styles.error}>{error}</Text> : null}

              <Pressable
                onPress={handleVerify}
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
                  <Text style={styles.buttonText}>Verify Email</Text>
                )}
              </Pressable>
            </>
          )}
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
    justifyContent: 'center',
    paddingHorizontal: 26,
    paddingVertical: 40,
  },
  brand: {
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 3,
    textAlign: 'center',
    marginBottom: 55,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 30,
  },
  codeInput: {
    height: 60,
    borderWidth: 1,
    borderRadius: 14,
    textAlign: 'center',
    fontSize: 25,
    fontWeight: '800',
    letterSpacing: 10,
  },
  error: {
    color: '#DC2626',
    fontSize: 13,
    marginTop: 12,
  },
  button: {
    height: 54,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
  },
  disabled: { opacity: 0.65 },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});
