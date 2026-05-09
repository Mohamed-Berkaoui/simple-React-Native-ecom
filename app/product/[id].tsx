import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Stack, useLocalSearchParams } from "expo-router";

import { useCart, type Product } from "../context/cart-context";

const PRODUCT_URL = "https://fakestoreapi.com/products";

export default function ProductDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const productId = useMemo(() => Number(id), [id]);
  const { addToCart, getQty } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;
    const loadProduct = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${PRODUCT_URL}/${productId}`);
        if (!response.ok) {
          throw new Error("Failed to load product");
        }
        const data = (await response.json()) as Product;
        if (isActive) {
          setProduct(data);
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

    if (!Number.isNaN(productId)) {
      loadProduct();
    } else {
      setLoading(false);
      setError("Invalid product id");
    }

    return () => {
      isActive = false;
    };
  }, [productId]);

  const qty = product ? getQty(product.id) : 0;

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ title: "Product" }} />
      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" />
          <Text style={styles.mutedText}>Loading product...</Text>
        </View>
      ) : error || !product ? (
        <View style={styles.centered}>
          <Text style={styles.errorTitle}>Could not load product</Text>
          <Text style={styles.mutedText}>{error ?? "Unknown error"}</Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            resizeMode="contain"
          />
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.category}>{product.category}</Text>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          <Text style={styles.description}>{product.description}</Text>
          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => addToCart(product)}
          >
            <Text style={styles.buttonText}>
              {qty > 0 ? `Add another (${qty})` : "Add to cart"}
            </Text>
          </Pressable>
        </ScrollView>
      )}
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
  content: {
    padding: 20,
    gap: 12,
  },
  image: {
    width: "100%",
    height: 260,
    backgroundColor: "#fff",
    borderRadius: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
  },
  category: {
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 1,
    color: "#777",
  },
  price: {
    fontSize: 20,
    fontWeight: "700",
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: "#444",
  },
  button: {
    backgroundColor: "#111",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 8,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 14,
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
