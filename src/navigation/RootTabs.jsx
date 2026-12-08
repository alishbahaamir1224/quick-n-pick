import { Text } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { colors } from "../theme";
import { useCart } from "../context/CartContext";
import HomeScreen from "../screens/HomeScreen";
import ProductsScreen from "../screens/ProductsScreen";
import ProductDetailsScreen from "../screens/ProductDetailsScreen";
import CartScreen from "../screens/CartScreen";
import LoginScreen from "../screens/LoginScreen";
import ContactScreen from "../screens/ContactScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const headerStyle = {
  headerStyle: { backgroundColor: colors.navy },
  headerTintColor: "#fff",
  headerTitleStyle: { fontWeight: "800" },
};

function ProductsStack() {
  return (
    <Stack.Navigator screenOptions={headerStyle}>
      <Stack.Screen name="ProductList" component={ProductsScreen} options={{ title: "Menu" }} />
      <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} options={{ title: "Item Details" }} />
    </Stack.Navigator>
  );
}

const icon = (emoji) => () => <Text style={{ fontSize: 20 }}>{emoji}</Text>;

export default function RootTabs() {
  const { cartCount } = useCart();
  return (
    <Tab.Navigator
      screenOptions={{
        ...headerStyle,
        tabBarActiveTintColor: colors.purple,
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: "Quick Bite", tabBarLabel: "Home", tabBarIcon: icon("🏠") }} />
      <Tab.Screen name="Products" component={ProductsStack} options={{ headerShown: false, tabBarIcon: icon("🍔") }} />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{ title: "Your Cart", tabBarIcon: icon("🛒"), tabBarBadge: cartCount > 0 ? cartCount : undefined }}
      />
      <Tab.Screen name="Login" component={LoginScreen} options={{ title: "Login / Sign Up", tabBarLabel: "Login", tabBarIcon: icon("👤") }} />
      <Tab.Screen name="Contact" component={ContactScreen} options={{ title: "Contact Us", tabBarIcon: icon("✉️") }} />
    </Tab.Navigator>
  );
}
