import React from "react";
import { View, Text, FlatList, Pressable, StyleSheet } from "react-native";

const COURSES = [
  { id: "c1", title: "Intro to React Native", description: "Learn the basics of React Native." },
  { id: "c2", title: "Advanced JavaScript", description: "Deep dive into JS features." },
  { id: "c3", title: "UI/UX for Developers", description: "Design better interfaces." },
];

export default function CourseListScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <FlatList
        contentContainerStyle={styles.list}
        data={COURSES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={styles.item}
            onPress={() => navigation.navigate("CourseDetail", { courseId: item.id, title: item.title, description: item.description })}
          >
            <Text style={styles.title}>{item.title}</Text>
            <Text numberOfLines={2} style={styles.desc}>{item.description}</Text>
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
  title: { fontSize: 16, fontWeight: "600" },
  desc: { marginTop: 6, color: "#333" },
});
