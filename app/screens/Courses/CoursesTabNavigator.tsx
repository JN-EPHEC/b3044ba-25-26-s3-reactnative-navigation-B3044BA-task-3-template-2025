import React from "react";
import { Text } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import CourseListScreen from "./CourseListScreen";
import CourseDetailScreen from "./CourseDetailScreen";
import WishlistScreen from "./WishlistScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function AllCoursesStack() {
  return (
    <Stack.Navigator
      screenOptions={({ navigation }) => ({
        headerLeft: () => (
          <Text onPress={() => navigation.getParent()?.toggleDrawer()} style={{ marginLeft: 12 }}>
            ☰
          </Text>
        ),
      })}
    >
      <Stack.Screen name="CourseList" component={CourseListScreen} options={{ title: "All Courses" }} />
      <Stack.Screen name="CourseDetail" component={CourseDetailScreen} options={({ route }) => ({ title: (route.params as any)?.title ?? "Detail" })} />
    </Stack.Navigator>
  );
}

export default function CoursesTabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="AllCourses"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: () => {
          if (route.name === "AllCourses") return <Text>📚</Text>;
          if (route.name === "Wishlist") return <Text>💖</Text>;
          return null;
        },
      })}
    >
      <Tab.Screen name="AllCourses" component={AllCoursesStack} options={{ title: "All Courses" }} />
      <Tab.Screen name="Wishlist" component={WishlistScreen} options={{ title: "My Wishlist" }} />
    </Tab.Navigator>
  );
}
