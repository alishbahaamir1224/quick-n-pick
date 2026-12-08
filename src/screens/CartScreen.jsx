import { ScrollView, View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { colors } from "../theme";
import products from "../data/products";
import { useCart } from "../context/CartContext";

export default function CartScreen({ navigation }) {
  const { cart, removeFromCart } = useCart();
  const items = cart
    .map((i) => ({ ...i, product: products.find((p) => p.id === i.id) }))
    .filter((i) => i.product);
  const total = items.reduce((s, i) => s + i.product.price * i.qty, 0);

  return (
    <ScrollView style={{ backgroundColor: "#fff" }} contentContainerStyle={{ padding: 16 }}>
      {items.length === 0 ? (
        <View>
          <Text style={{ color: colors.muted, fontSize: 16 }}>Your cart is empty.</Text>
          <TouchableOpacity onPress={() => navigation.navigate("Products")}>
            <Text style={{ color: colors.purple, fontSize: 16, marginTop: 8, fontWeight: "700" }}>Browse menu</Text>
          </TouchableOpacity>
        </View>
      ) : (
        items.map(({ product: p, qty }) => (
          <View key={p.id} style={styles.row}>
            <Image source={{ uri: p.image }} style={styles.img} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{p.name}</Text>
              <Text style={styles.price}>Rs. {p.price.toLocaleString()} × {qty}</Text>
              <TouchableOpacity onPress={() => removeFromCart(p.id)}>
                <Text style={{ color: colors.danger, fontWeight: "600" }}>Remove</Text>
              </TouchableOpacity>
            </View>
            <Text style={{ fontWeight: "800" }}>Rs. {(p.price * qty).toLocaleString()}</Text>
          </View>
        ))
      )}

      <View style={styles.total}>
        <Text style={styles.totalText}>Total: Rs. {total.toLocaleString()}</Text>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("Login")}>
          <Text style={styles.btnText}>Proceed to Checkout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: "#eee" },
  img: { width: 70, height: 64, borderRadius: 10 },
  name: { fontSize: 16, fontWeight: "700", color: colors.ink },
  price: { color: colors.purple, fontWeight: "700", marginVertical: 3 },
  total: { backgroundColor: colors.soft, padding: 20, borderRadius: 15, marginTop: 20 },
  totalText: { fontSize: 20, fontWeight: "800", color: colors.ink, marginBottom: 12 },
  btn: { backgroundColor: colors.purple, borderRadius: 9, paddingVertical: 13, alignItems: "center" },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
