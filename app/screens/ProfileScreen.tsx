import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Name: <Text style={styles.value}>John Doe</Text></Text>
      <Text style={styles.label}>Username: <Text style={styles.value}>@johndoe</Text></Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  label: { fontSize: 16, marginBottom: 8 },
  value: { fontWeight: "600" },
});
