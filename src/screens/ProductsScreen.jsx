import { FlatList, View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { colors } from "../theme";
import products from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductsScreen({ navigation }) {
  const { addToCart } = useCart();
  return (
    <FlatList
      style={{ backgroundColor: "#fff" }}
      contentContainerStyle={{ padding: 16 }}
      data={products}
      keyExtractor={(p) => String(p.id)}
      renderItem={({ item: p }) => (
        <View style={styles.card}>
          <Image source={{ uri: p.image }} style={styles.img} />
          <View style={{ padding: 14 }}>
            <Text style={styles.cat}>{p.category.toUpperCase()}</Text>
            <Text style={styles.name}>{p.name}</Text>
            <Text style={styles.price}>Rs. {p.price.toLocaleString()}</Text>
            <View style={styles.row}>
              <TouchableOpacity style={styles.outline} onPress={() => navigation.navigate("ProductDetails", { id: p.id })}>
                <Text style={styles.outlineText}>View Details</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.btn} onPress={() => addToCart(p.id)}>
                <Text style={styles.btnText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderColor: colors.border, borderRadius: 16, overflow: "hidden", marginBottom: 16 },
  img: { width: "100%", height: 200 },
  cat: { color: colors.purple, fontWeight: "700", fontSize: 11, letterSpacing: 1.5 },
  name: { fontSize: 18, fontWeight: "700", color: colors.ink, marginVertical: 4 },
  price: { fontSize: 17, fontWeight: "800", color: colors.purple, marginBottom: 12 },
  row: { flexDirection: "row", gap: 10 },
  outline: { borderWidth: 1, borderColor: colors.muted, borderRadius: 8, paddingVertical: 9, paddingHorizontal: 14 },
  outlineText: { color: colors.muted, fontWeight: "600" },
  btn: { backgroundColor: colors.purple, borderRadius: 8, paddingVertical: 9, paddingHorizontal: 14 },
  btnText: { color: "#fff", fontWeight: "600" },
});
