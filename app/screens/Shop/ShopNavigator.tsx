import React from "react";
import { Text } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ProductListScreen from "./ProductListScreen";
import ProductDetailScreen from "./ProductDetailScreen";
import CartScreen from "./CartScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function ShopStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ProductList" component={ProductListScreen} options={{ title: "Products" }} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} options={({ route }) => ({ title: (route.params as any)?.title ?? "Detail" })} />
    </Stack.Navigator>
  );
}

export default function ShopNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: () => {
          if (route.name === "Shop") return <Text>🛍️</Text>;
          if (route.name === "Cart") return <Text>🧺</Text>;
          return null;
        },
      })}
    >
      <Tab.Screen name="Shop" component={ShopStack} options={{ title: "Shop" }} />
      <Tab.Screen name="Cart" component={CartScreen} options={{ title: "My Cart" }} />
    </Tab.Navigator>
  );
}
