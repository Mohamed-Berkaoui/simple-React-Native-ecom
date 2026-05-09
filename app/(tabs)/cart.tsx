import React from "react";
import {
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useCart } from "../context/cart-context";

export default function CartScreen() {
  const {
    items,
    increaseQty,
    decreaseQty,
    removeFromCart,
    totalItems,
    totalPrice,
  } = useCart();

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <Text style={styles.mutedText}>
          Add a few products from the Home tab.
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>Cart</Text>
        <Text style={styles.summaryText}>Items: {totalItems}</Text>
        {/* <Text style={styles.summaryText}>Total: ${totalPrice.toFixed(2)}</Text> */}
      </View>
      <FlatList
        data={items}
        keyExtractor={(item) => item.product.id.toString()}
        contentContainerStyle={styles.listContent}
        ListFooterComponent={
          <View style={styles.footer}>
            <Text style={styles.footerLabel}>Total</Text>
            <Text style={styles.footerValue}>${totalPrice.toFixed(2)}</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: item.product.image }}
              style={styles.image}
              resizeMode="contain"
            />
            <View style={styles.details}>
              <Text numberOfLines={2} style={styles.title}>
                {item.product.title}
              </Text>
              <Text style={styles.price}>${item.product.price.toFixed(2)}</Text>
              <Text style={styles.itemTotal}>
                Item total: ${(item.product.price * item.qty).toFixed(2)}
              </Text>
              <View style={styles.controls}>
                <Pressable
                  style={styles.qtyButton}
                  onPress={() => decreaseQty(item.product.id)}
                >
                  <Text style={styles.qtyText}>-</Text>
                </Pressable>
                <Text style={styles.qtyValue}>{item.qty}</Text>
                <Pressable
                  style={styles.qtyButton}
                  onPress={() => increaseQty(item.product.id)}
                >
                  <Text style={styles.qtyText}>+</Text>
                </Pressable>
                <Pressable
                  style={styles.removeButton}
                  onPress={() => removeFromCart(item.product.id)}
                >
                  <Text style={styles.removeText}>Remove</Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}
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
  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  mutedText: {
    color: "#666",
  },
  summary: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  summaryTitle: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 6,
  },
  summaryText: {
    fontSize: 14,
    color: "#444",
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 16,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  image: {
    width: 84,
    height: 84,
    marginRight: 12,
  },
  details: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
  },
  price: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 6,
  },
  itemTotal: {
    fontSize: 12,
    color: "#666",
    marginBottom: 10,
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexWrap: "wrap",
  },
  qtyButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#111",
    alignItems: "center",
    justifyContent: "center",
  },
  qtyText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  qtyValue: {
    fontSize: 14,
    fontWeight: "600",
    minWidth: 20,
    textAlign: "center",
  },
  removeButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    marginLeft: 4,
  },
  removeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#444",
  },
  footer: {
    marginTop: 12,
    padding: 16,
    borderRadius: 16,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  footerLabel: {
    fontSize: 16,
    fontWeight: "600",
  },
  footerValue: {
    fontSize: 18,
    fontWeight: "700",
  },
});
