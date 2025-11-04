import "react-native-reanimated";
import React from "react";
import { Slot } from "expo-router";

// expo-router expects the layout to render a Slot. Keep this file minimal so
// the router's file-based routing works as intended.
export default function Layout() {
  return <Slot />;
}
