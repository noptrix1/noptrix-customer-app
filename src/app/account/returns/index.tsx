import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';

export default function ReturnsScreen() {
  const colors = useTheme();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.content}>
        <View style={styles.header}>
          <Text
            onPress={() => router.back()}
            style={[styles.back, { color: colors.text }]}
          >
            ‹
          </Text>
          <Text style={[styles.title, { color: colors.text }]}>
            Returns & Exchanges
          </Text>
        </View>

        <View style={styles.empty}>
          <MaterialCommunityIcons
            name="package-variant"
            size={48}
            color={colors.textSecondary}
          />
          <Text style={[styles.emptyTitle, { color: colors.text }]}>
            No returns yet
          </Text>
          <Text style={[styles.description, { color: colors.textSecondary }]}>
            Your return and exchange requests will appear here.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { flex: 1, padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  back: { fontSize: 32 },
  title: { fontSize: 21, fontWeight: '800' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 30 },
  emptyTitle: { fontSize: 18, fontWeight: '800', marginTop: 18 },
  description: { fontSize: 13, textAlign: 'center', marginTop: 8, lineHeight: 20 },
});
