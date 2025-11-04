import "react-native-reanimated";

import React from "react";
import { Pressable, Text } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import CoursesTabNavigator from "./screens/Courses/CoursesTabNavigator";
import ProfileScreen from "./screens/ProfileScreen";

const Drawer = createDrawerNavigator();

export default function RootLayout() {
  return (
    <NavigationContainer>
      <Drawer.Navigator initialRouteName="Courses">
        <Drawer.Screen
          name="Courses"
          component={CoursesTabNavigator}
          options={{ title: "Courses" }}
        />
        <Drawer.Screen name="MyProfile" component={ProfileScreen} options={{ title: "My Profile" }} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
