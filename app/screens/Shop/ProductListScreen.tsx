import React from "react";
import { View, Text, FlatList, Pressable, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

type Product = { id: string; title: string; description: string };

const PRODUCTS: Product[] = [
  { id: "1", title: "Laptop", description: "A powerful laptop for work and play." },
  { id: "2", title: "Mouse", description: "Ergonomic wireless mouse." },
  { id: "3", title: "Keyboard", description: "Mechanical keyboard with backlight." },
];

type Props = NativeStackScreenProps<any, any>;

export default function ProductListScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <FlatList
        contentContainerStyle={styles.list}
        data={PRODUCTS}
        keyExtractor={(p) => p.id}
        renderItem={({ item }) => (
          <Pressable
            style={styles.item}
            onPress={() => navigation.navigate("ProductDetail", { productId: item.id, title: item.title, description: item.description })}
          >
            <Text>{item.title}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { padding: 16 },
  item: { padding: 12, marginBottom: 12, backgroundColor: "rgba(0,0,0,0.03)", borderRadius: 8 },
});
