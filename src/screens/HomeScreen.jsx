import { ScrollView, View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { colors } from "../theme";

const categories = [
  { name: "Fast Food", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700" },
  { name: "Desserts", img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=700" },
  { name: "BBQ", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=700" },
];

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.page}>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>FRESH • FAST • DELIVERED</Text>
        <Text style={styles.title}>Hungry? We deliver.</Text>
        <Text style={[styles.title, { color: colors.purple }]}>Quick Bite.</Text>
        <Text style={styles.lead}>Fresh meals from your favourite kitchens, delivered hot to your door.</Text>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("Products")}>
          <Text style={styles.btnText}>Order Now</Text>
        </TouchableOpacity>
        <Image
          style={styles.heroImg}
          source={{ uri: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900" }}
        />
      </View>

      <View style={styles.section}>
        <Text style={[styles.eyebrow, { textAlign: "center" }]}>BROWSE BY CRAVING</Text>
        <Text style={styles.h2}>Popular Categories</Text>
        {categories.map((c) => (
          <View key={c.name} style={styles.cat}>
            <Image source={{ uri: c.img }} style={styles.catImg} />
            <Text style={styles.catName}>{c.name}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#fff" },
  hero: { backgroundColor: "#f1f0ff", padding: 22 },
  eyebrow: { color: colors.purple, fontWeight: "700", letterSpacing: 2, fontSize: 12, marginBottom: 8 },
  title: { fontSize: 34, fontWeight: "800", color: colors.ink, lineHeight: 40 },
  lead: { marginTop: 12, fontSize: 16, color: colors.ink },
  btn: { backgroundColor: colors.purple, borderRadius: 9, paddingVertical: 13, alignItems: "center", marginTop: 18 },
  btnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  heroImg: { width: "100%", height: 200, borderRadius: 22, marginTop: 20 },
  section: { padding: 20 },
  h2: { fontSize: 24, fontWeight: "800", textAlign: "center", marginBottom: 16, color: colors.ink },
  cat: { height: 160, borderRadius: 16, overflow: "hidden", marginBottom: 14 },
  catImg: { width: "100%", height: "100%" },
  catName: { position: "absolute", bottom: 12, left: 16, color: "#fff", fontSize: 22, fontWeight: "800", textShadowColor: "#000", textShadowRadius: 8 },
});
