import "react-native-reanimated";
import * as React from "react";
import { View, Text, FlatList, Pressable } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Sample product data
const PRODUCTS = [
  { id: "1", title: "Laptop", description: "MacBook Air" },
  { id: "2", title: "Mouse", description: "Logitech G502" },
  { id: "3", title: "Keyboard", description: "Razer Mechanical Keyboard" },
];

// Home Screen
function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24 }}>Welcome to the App ! 🤳</Text>
    </View>
  );
}

// Profile Screen
function ProfileScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24 }}>Name : Sofiane Layach</Text>
      <Text style={{ fontSize: 24}}> Username : @SosoManess</Text>
    </View>
  );
}

// Settings Screen
function SettingsScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24 }}>App Settings</Text>
    </View>
  );
}

// Product List Screen
function ProductListScreen({ navigation }) {
  return (
    <FlatList
      data={PRODUCTS}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Pressable
          onPress={() =>
            navigation.navigate("ProductDetail", { product: item })
          }
          style={{
            padding: 20,
            borderBottomWidth: 1,
            borderBottomColor: "#ccc",
          }}
        >
          <Text style={{ fontSize: 18 }}>{item.title}</Text>
        </Pressable>
      )}
    />
  );
}

// Product Detail Screen
function ProductDetailScreen({ route }) {
  const { product } = route.params;
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 10 }}>{product.title}</Text>
      <Text style={{ fontSize: 16 }}>{product.description}</Text>
    </View>
  );
}

// Shop Stack Navigator
const ShopStack = createNativeStackNavigator();

function ShopStackScreen() {
  return (
    <ShopStack.Navigator>
      <ShopStack.Screen name="ProductList" component={ProductListScreen} options={{ title: "Shop" }} />
      <ShopStack.Screen name="ProductDetail" component={ProductDetailScreen} options={{ title: "Product Details" }} />
    </ShopStack.Navigator>
  );
}

// My Cart Screen
function MyCartScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Your Shopping Cart is empty.</Text>
    </View>
  );
}

// Bottom Tab Navigator
const Tab = createBottomTabNavigator();

export default function RootLayout() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#FF6F61",  // Custom active tab color
        tabBarInactiveTintColor: "#555555", // Custom inactive tab color
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: "Home",
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>🏠</Text>,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: "Profile",
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>👤</Text>,
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarLabel: "Settings",
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>⚙️</Text>,
        }}
      />
      <Tab.Screen
        name="Shop"
        component={ShopStackScreen}
        options={{
          tabBarLabel: "Shop",
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>🛒</Text>,
        }}
      />
      <Tab.Screen
        name="MyCart"
        component={MyCartScreen}
        options={{
          tabBarLabel: "My Cart",
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>🛍️</Text>,
        }}
      />
    </Tab.Navigator>
  );
}