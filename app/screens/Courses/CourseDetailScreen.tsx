import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function CourseDetailScreen({ route }: any) {
  const { title, description } = route.params ?? {};
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.body}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16 },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 12 },
  body: { fontSize: 16, lineHeight: 22 },
});
