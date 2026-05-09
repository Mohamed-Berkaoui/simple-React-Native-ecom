import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Link } from "expo-router";

import { useCart, type Product } from "../context/cart-context";

const PRODUCT_URL = "https://fakestoreapi.com/products";

export default function HomeScreen() {
  const { addToCart, getQty } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;
    const loadProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch(PRODUCT_URL);
        if (!response.ok) {
          throw new Error("Failed to load products");
        }
        const data = (await response.json()) as Product[];
        if (isActive) {
          setProducts(data);
          setError(null);
        }
      } catch (err) {
        if (isActive) {
          setError(err instanceof Error ? err.message : "Something went wrong");
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadProducts();
    return () => {
      isActive = false;
    };
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator size="large" />
        <Text style={styles.mutedText}>Loading products...</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text style={styles.errorTitle}>Could not load products</Text>
        <Text style={styles.mutedText}>{error}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.subheading}>Fresh picks from the Fake Store API</Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const qty = getQty(item.id);
          return (
            <View style={styles.card}>
              <Link href={`/product/${item.id}`} asChild>
                <Pressable style={styles.cardLink}>
                  <Image
                    source={{ uri: item.image }}
                    style={styles.image}
                    resizeMode="contain"
                  />
                  <Text numberOfLines={2} style={styles.title}>
                    {item.title}
                  </Text>
                  <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                </Pressable>
              </Link>
              <Pressable
                style={({ pressed }) => [
                  styles.button,
                  pressed && styles.buttonPressed,
                ]}
                onPress={() => addToCart(item)}
              >
                <Text style={styles.buttonText}>
                  {qty > 0 ? `Add another (${qty})` : "Add to cart"}
                </Text>
              </Pressable>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f7f7",
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 8,
  },
  heading: {
    fontSize: 28,
    fontWeight: "700",
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  subheading: {
    fontSize: 14,
    color: "#666",
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  row: {
    justifyContent: "space-between",
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 16,
  },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  cardLink: {
    flex: 1,
  },
  image: {
    height: 120,
    width: "100%",
    marginBottom: 10,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
  },
  price: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#111",
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  mutedText: {
    color: "#666",
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
});
