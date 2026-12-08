import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import type { ThemeColors } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { getPublicProducts, Product } from '@/services/api/products';

type Props = {
  channel: 'NOPTRIX' | 'MINUTES';
};

function ProductCard({ product, colors }: {
  product: Product;
  colors: ThemeColors;
}) {
  const imageUrl =
    product.primaryImage?.url || product.images?.[0]?.url || undefined;
  const title = product.name || product.title || 'Product';
  const price = product.price != null ? String(product.price) : '';

  return (
    <Pressable
      style={[styles.card, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}
      onPress={() =>
        router.push({
          pathname: '/product/[productId]',
          params: { productId: product.slug },
        })
      }
    >
      {imageUrl ? (
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          contentFit="cover"
          transition={180}
        />
      ) : (
        <View style={[styles.image, styles.imagePlaceholder, { backgroundColor: colors.backgroundSelected }]}>
          <Text style={{ color: colors.textSecondary }}>No image</Text>
        </View>
      )}

      <View style={styles.cardInfo}>
        <Text numberOfLines={2} style={[styles.productName, { color: colors.text }]}>
          {title}
        </Text>
        {price ? (
          <Text style={[styles.price, { color: colors.primary }]}>
            {product.currency ? `${product.currency} ` : ''}{price}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

export function ProductSection({ channel }: Props) {
  const colors = useTheme();
  const [loadResult, setLoadResult] = useState<
    | { channel: Props['channel']; products: Product[] }
    | { channel: Props['channel']; error: string }
    | null
  >(null);

  useEffect(() => {
    let active = true;

    getPublicProducts(channel)
      .then((items) => {
        if (active) setLoadResult({ channel, products: items });
      })
      .catch((err: unknown) => {
        if (active) {
          setLoadResult({
            channel,
            error: err instanceof Error ? err.message : 'Unable to load products.',
          });
        }
      });

    return () => {
      active = false;
    };
  }, [channel]);

  const currentResult =
    loadResult?.channel === channel ? loadResult : null;
  const loading = currentResult === null;
  const products =
    currentResult && 'products' in currentResult ? currentResult.products : [];
  const error =
    currentResult && 'error' in currentResult ? currentResult.error : '';

  return (
    <View style={styles.section}>
      <View style={styles.headingRow}>
        <View>
          <Text style={[styles.heading, { color: colors.text }]}>
            {channel === 'MINUTES' ? 'Minutes products' : 'Explore products'}
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {channel === 'MINUTES' ? 'Quick delivery picks' : 'Discover what you need'}
          </Text>
        </View>
      </View>

      {loading ? (
        <View style={styles.state}>
          <ActivityIndicator color={colors.primary} />
          <Text style={{ color: colors.textSecondary }}>Loading products…</Text>
        </View>
      ) : error ? (
        <View style={[styles.message, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}>
          <Text style={[styles.messageText, { color: colors.error }]}>
            {error}
          </Text>
        </View>
      ) : products.length === 0 ? (
        <View style={[styles.message, { backgroundColor: colors.backgroundElement, borderColor: colors.border }]}>
          <Text style={[styles.messageText, { color: colors.textSecondary }]}>
            No products available in this section yet.
          </Text>
        </View>
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.productList}>
          {products.map((product) => (
            <ProductCard
              key={product.id || product.slug}
              product={product}
              colors={colors}
            />
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 22,
    marginBottom: 8,
  },
  headingRow: {
    paddingHorizontal: 18,
    marginBottom: 13,
  },
  heading: {
    fontSize: 19,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 12,
    marginTop: 4,
  },
  productList: {
    paddingHorizontal: 18,
    gap: 12,
  },
  card: {
    width: 158,
    borderWidth: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 135,
  },
  imagePlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardInfo: {
    padding: 11,
    gap: 7,
  },
  productName: {
    fontSize: 13,
    fontWeight: '700',
    minHeight: 34,
  },
  price: {
    fontSize: 14,
    fontWeight: '800',
  },
  state: {
    minHeight: 95,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },
  message: {
    marginHorizontal: 18,
    padding: 16,
    borderWidth: 1,
    borderRadius: 14,
  },
  messageText: {
    fontSize: 13,
    lineHeight: 19,
  },
});
