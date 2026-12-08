import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useTheme } from '@/hooks/use-theme';
import {
  getPublicProductBySlug,
  Product,
} from '@/services/api/products';

export default function ProductDetailScreen() {
  const { productId } = useLocalSearchParams<{ productId: string }>();
  const colors = useTheme();

  const [loadResult, setLoadResult] = useState<
    | { productId: string; product: Product }
    | { productId: string; error: string }
    | null
  >(null);
  const requestedProductId =
    typeof productId === 'string' ? productId : undefined;

  useEffect(() => {
    let active = true;

    if (!requestedProductId) return;

    getPublicProductBySlug(requestedProductId)
      .then((item) => {
        if (active) {
          setLoadResult({ productId: requestedProductId, product: item });
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setLoadResult({
            productId: requestedProductId,
            error: err instanceof Error ? err.message : 'Unable to load product.',
          });
        }
      });

    return () => {
      active = false;
    };
  }, [requestedProductId]);

  const currentResult =
    loadResult?.productId === requestedProductId ? loadResult : null;
  const loading = Boolean(requestedProductId) && currentResult === null;
  const product =
    currentResult && 'product' in currentResult ? currentResult.product : null;
  const error =
    !requestedProductId
      ? 'Product not found.'
      : currentResult && 'error' in currentResult
        ? currentResult.error
        : '';

  const imageUrl =
    product?.primaryImage?.url || product?.images?.[0]?.url;

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ title: product?.name || product?.title || 'Product' }} />

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator color={colors.primary} size="large" />
          <Text style={{ color: colors.textSecondary, marginTop: 12 }}>Loading product…</Text>
        </View>
      ) : error || !product ? (
        <View style={styles.center}>
          <Text style={[styles.error, { color: colors.error }]}>
            {error || 'Product not found.'}
          </Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          {imageUrl ? (
            <Image source={{ uri: imageUrl }} style={styles.image} contentFit="contain" />
          ) : (
            <View style={[styles.image, styles.placeholder, { backgroundColor: colors.backgroundSelected }]}>
              <Text style={{ color: colors.textSecondary }}>No image available</Text>
            </View>
          )}

          <Text style={[styles.title, { color: colors.text }]}>
            {product.name || product.title || 'Product'}
          </Text>

          {product.price != null ? (
            <Text style={[styles.price, { color: colors.primary }]}>
              {product.currency ? `${product.currency} ` : ''}{String(product.price)}
            </Text>
          ) : null}

          {product.description ? (
            <Text style={[styles.description, { color: colors.textSecondary }]}>
              {product.description}
            </Text>
          ) : null}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  error: {
    textAlign: 'center',
    fontSize: 14,
  },
  content: {
    paddingBottom: 32,
  },
  image: {
    width: '100%',
    height: 330,
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    marginHorizontal: 20,
    marginTop: 20,
  },
  price: {
    fontSize: 20,
    fontWeight: '800',
    marginHorizontal: 20,
    marginTop: 10,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    marginHorizontal: 20,
    marginTop: 18,
  },
});
