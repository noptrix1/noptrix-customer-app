import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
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
import {
  getSearchSuggestions,
  searchProducts,
  type SearchProduct,
  type SearchSuggestion,
} from '@/services/api/search';

function SearchGlyph({ color }: { color: string }) {
  return (
    <View style={styles.glyph}>
      <View style={[styles.glyphLens, { borderColor: color }]} />
      <View style={[styles.glyphHandle, { backgroundColor: color }]} />
    </View>
  );
}

export default function SearchScreen() {
  const colors = useTheme();

  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [products, setProducts] = useState<SearchProduct[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [loadingResults, setLoadingResults] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const term = query.trim();

    if (term.length < 2 || hasSearched) {
      setSuggestions([]);
      setLoadingSuggestions(false);
      return;
    }

    let active = true;

    const timer = setTimeout(async () => {
      setLoadingSuggestions(true);

      try {
        const items = await getSearchSuggestions(term);
        if (active) setSuggestions(items);
      } catch {
        if (active) setSuggestions([]);
      } finally {
        if (active) setLoadingSuggestions(false);
      }
    }, 350);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query, hasSearched]);

  async function runSearch(value: string) {
    const term = value.trim();
    if (!term) return;

    setQuery(term);
    setSuggestions([]);
    setHasSearched(true);
    setLoadingResults(true);
    setError('');

    try {
      const result = await searchProducts(term);
      setProducts(result?.items ?? []);
      setTotal(result?.pagination?.total ?? 0);
    } catch (err) {
      setProducts([]);
      setTotal(0);
      setError(
        err instanceof Error ? err.message : 'Unable to search products.',
      );
    } finally {
      setLoadingResults(false);
    }
  }

  function openProduct(product: SearchProduct) {
    router.push({
      pathname: '/product/[productId]',
      params: { productId: product.slug },
    });
  }

  function clearSearch() {
    setQuery('');
    setProducts([]);
    setSuggestions([]);
    setError('');
    setTotal(0);
    setHasSearched(false);
  }

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          style={[
            styles.backButton,
            { backgroundColor: colors.backgroundElement },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Text style={[styles.backIcon, { color: colors.text }]}>‹</Text>
        </Pressable>

        <View style={styles.headerCopy}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            Search
          </Text>
          <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
            DISCOVER SOMETHING NEW
          </Text>
        </View>
      </View>

      <View
        style={[
          styles.searchBox,
          {
            backgroundColor: colors.backgroundElement,
            borderColor: colors.border,
          },
        ]}
      >
        <SearchGlyph color={colors.textSecondary} />

        <TextInput
          value={query}
          onChangeText={(value) => {
            setQuery(value);
            setHasSearched(false);
            setError('');
          }}
          onSubmitEditing={() => runSearch(query)}
          placeholder="Products, brands and more"
          placeholderTextColor={colors.textSecondary}
          returnKeyType="search"
          autoCorrect={false}
          autoFocus
          style={[styles.input, { color: colors.text }]}
        />

        {query.length > 0 && (
          <Pressable onPress={clearSearch} hitSlop={10}>
            <Text style={[styles.clearIcon, { color: colors.textSecondary }]}>
              ×
            </Text>
          </Pressable>
        )}

      </View>

      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {loadingSuggestions && !hasSearched && (
          <ActivityIndicator
            color={colors.primary}
            style={styles.suggestionLoader}
          />
        )}

        {!hasSearched && suggestions.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Suggestions
            </Text>

            {suggestions.map((item) => (
              <Pressable
                key={item.slug}
                onPress={() => runSearch(item.name)}
                style={[
                  styles.suggestionRow,
                  { borderBottomColor: colors.border },
                ]}
              >
                <View
                  style={[
                    styles.suggestionIconBox,
                    { backgroundColor: colors.backgroundSelected },
                  ]}
                >
                  <SearchGlyph color={colors.primary} />
                </View>

                <Text
                  numberOfLines={1}
                  style={[styles.suggestionName, { color: colors.text }]}
                >
                  {item.name}
                </Text>

                <Text
                  style={[
                    styles.suggestionArrow,
                    { color: colors.textSecondary },
                  ]}
                >
                  →
                </Text>
              </Pressable>
            ))}
          </View>
        )}

        {loadingResults && (
          <View style={styles.state}>
            <ActivityIndicator color={colors.primary} size="large" />
            <Text style={[styles.stateText, { color: colors.textSecondary }]}>
              Finding your products...
            </Text>
          </View>
        )}

        {!!error && !loadingResults && (
          <View
            style={[
              styles.message,
              {
                backgroundColor: colors.backgroundElement,
                borderColor: colors.border,
              },
            ]}
          >
            <Text style={[styles.messageText, { color: colors.error }]}>
              {error}
            </Text>
          </View>
        )}

        {hasSearched && !loadingResults && !error && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Search results
            </Text>

            <Text style={[styles.resultCount, { color: colors.textSecondary }]}>
              {total} products found for "{query}"
            </Text>

            {products.length === 0 ? (
              <View
                style={[
                  styles.emptyCard,
                  {
                    backgroundColor: colors.backgroundElement,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Text style={[styles.emptyTitle, { color: colors.text }]}>
                  No products found
                </Text>
                <Text
                  style={[styles.messageText, { color: colors.textSecondary }]}
                >
                  Try another product name or keyword.
                </Text>
              </View>
            ) : (
              products.map((product) => (
                <Pressable
                  key={product.id || product._id || product.slug}
                  onPress={() => openProduct(product)}
                  style={({ pressed }) => [
                    styles.productRow,
                    {
                      backgroundColor: colors.backgroundElement,
                      borderColor: colors.border,
                      opacity: pressed ? 0.85 : 1,
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.productIcon,
                      { backgroundColor: colors.backgroundSelected },
                    ]}
                  >
                    <Text
                      style={[
                        styles.productIconText,
                        { color: colors.primary },
                      ]}
                    >
                      ◇
                    </Text>
                  </View>

                  <View style={styles.productInfo}>
                    <Text
                      numberOfLines={2}
                      style={[styles.productName, { color: colors.text }]}
                    >
                      {product.name}
                    </Text>

                    {!!product.shortDescription && (
                      <Text
                        numberOfLines={1}
                        style={[
                          styles.productDescription,
                          { color: colors.textSecondary },
                        ]}
                      >
                        {product.shortDescription}
                      </Text>
                    )}

                    {product.price != null && (
                      <Text style={[styles.price, { color: colors.primary }]}>
                        {product.currency ? `${product.currency} ` : ''}
                        {product.price}
                      </Text>
                    )}
                  </View>

                  <Text
                    style={[styles.productArrow, { color: colors.primary }]}
                  >
                    →
                  </Text>
                </Pressable>
              ))
            )}
          </View>
        )}

        {!hasSearched && query.trim().length < 2 && (
          <View style={styles.emptyState}>
            <View
              style={[
                styles.emptyIconBox,
                { backgroundColor: colors.backgroundSelected },
              ]}
            >
              <SearchGlyph color={colors.primary} />
            </View>

            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              Find what you need
            </Text>

            <Text style={[styles.stateText, { color: colors.textSecondary }]}>
              Explore products, brands and more.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    minHeight: 76,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  backButton: {
    width: 43,
    height: 43,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 31,
    lineHeight: 35,
    marginTop: -3,
  },
  headerCopy: {
    flex: 1,
    gap: 3,
  },
  headerTitle: {
    fontSize: 23,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  headerSubtitle: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  searchBox: {
    minHeight: 57,
    marginHorizontal: 20,
    marginTop: 8,
    borderRadius: 15,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    paddingRight: 15,
  },
  glyph: {
    width: 21,
    height: 21,
    position: 'relative',
  },
  glyphLens: {
    width: 14,
    height: 14,
    borderWidth: 2,
    borderRadius: 8,
    position: 'absolute',
    top: 1,
    left: 1,
  },
  glyphHandle: {
    width: 8,
    height: 2,
    borderRadius: 2,
    position: 'absolute',
    top: 15,
    left: 13,
    transform: [{ rotate: '45deg' }],
  },
  input: {
    flex: 1,
    fontSize: 13,
    paddingVertical: 13,
    paddingLeft: 10,
  },
  clearIcon: {
    fontSize: 23,
    paddingHorizontal: 8,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 22,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
    marginBottom: 7,
  },
  resultCount: {
    fontSize: 12,
    marginBottom: 16,
  },
  suggestionLoader: {
    marginVertical: 18,
  },
  suggestionRow: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  suggestionIconBox: {
    width: 36,
    height: 36,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  suggestionName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
  },
  suggestionArrow: {
    fontSize: 19,
  },
  state: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    gap: 13,
  },
  stateText: {
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
  },
  message: {
    padding: 17,
    borderRadius: 15,
    borderWidth: 1,
    marginTop: 12,
  },
  messageText: {
    fontSize: 13,
    lineHeight: 20,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 76,
    gap: 12,
  },
  emptyIconBox: {
    width: 76,
    height: 76,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 7,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 4,
  },
  emptyCard: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    marginTop: 10,
    gap: 8,
  },
  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 15,
    borderWidth: 1,
    padding: 12,
    marginBottom: 11,
    gap: 12,
  },
  productIcon: {
    width: 58,
    height: 58,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productIconText: {
    fontSize: 27,
  },
  productInfo: {
    flex: 1,
    gap: 5,
  },
  productName: {
    fontSize: 14,
    fontWeight: '700',
  },
  productDescription: {
    fontSize: 11,
  },
  price: {
    fontSize: 13,
    fontWeight: '800',
  },
  productArrow: {
    fontSize: 21,
    fontWeight: '800',
  },
});
