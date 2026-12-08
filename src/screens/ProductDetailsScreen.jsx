import { ScrollView, View, Text, Image, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { colors } from "../theme";
import products from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetailsScreen({ route, navigation }) {
  const { addToCart } = useCart();
  const p = products.find((x) => x.id === route.params?.id);

  if (!p) {
    return (
      <View style={{ padding: 20 }}>
        <Text style={styles.name}>Item not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: "#fff" }}>
      <Image source={{ uri: p.image }} style={styles.img} />
      <View style={{ padding: 20 }}>
        <Text style={styles.cat}>{p.category.toUpperCase()}</Text>
        <Text style={styles.name}>{p.name}</Text>
        <Text style={styles.price}>Rs. {p.price.toLocaleString()}</Text>
        <Text style={styles.desc}>{p.description}</Text>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => {
            addToCart(p.id);
            Alert.alert("Added", "Item added to your cart!");
          }}
        >
          <Text style={styles.btnText}>Add to Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.outline} onPress={() => navigation.goBack()}>
          <Text style={styles.outlineText}>Back to Menu</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  img: { width: "100%", height: 300 },
  cat: { color: colors.purple, fontWeight: "700", fontSize: 12, letterSpacing: 2 },
  name: { fontSize: 28, fontWeight: "800", color: colors.ink, marginVertical: 6 },
  price: { fontSize: 22, fontWeight: "800", color: colors.purple, marginBottom: 10 },
  desc: { color: colors.muted, fontSize: 16, marginBottom: 20 },
  btn: { backgroundColor: colors.purple, borderRadius: 9, paddingVertical: 13, alignItems: "center" },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  outline: { borderWidth: 1, borderColor: colors.muted, borderRadius: 9, paddingVertical: 13, alignItems: "center", marginTop: 10 },
  outlineText: { color: colors.muted, fontWeight: "600", fontSize: 16 },
});
