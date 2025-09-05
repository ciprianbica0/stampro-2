import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

import CardDetails from "../../screens/CardDetails";
import Dashboard from "../../screens/Dashboard";
import OffersScreen from "../../screens/Offers";
import ScanScreen from "../../screens/Scan";
import SettingsScreen from "../../screens/Settings";
import type { HomeStackParamList } from "../../types/navigation";

// Pattern: Tab + Stack
// We embed a native stack (screens that push) inside a bottom tab navigator so
// each tab can maintain its own stack navigation state. This keeps UI (tabs)
// separated from per-tab navigation (stack) — a common mobile navigation pattern.

const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const Tab = createBottomTabNavigator();

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="Dashboard" component={Dashboard} />
      <HomeStack.Screen name="CardDetails" component={CardDetails} />
      <HomeStack.Screen name="Scan" component={ScanScreen} />
    </HomeStack.Navigator>
  );
}

export default function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let name: keyof typeof Ionicons.glyphMap = "home-outline";
          if (route.name === "Offers") name = "storefront-outline";
          if (route.name === "Settings") name = "settings-outline";
          if (route.name === "Scan") name = "camera-outline";
          return <Ionicons name={name} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#059669",
        tabBarInactiveTintColor: "gray",
        tabBarStyle: [{ height: 64, paddingVertical: 8 }, null],
        tabBarLabelStyle: { fontSize: 12 },
      })}
    >
      <Tab.Screen name="Home" component={HomeStackNavigator} />
      <Tab.Screen name="Offers" component={OffersScreen} />
      <Tab.Screen name="Scan" component={ScanScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}
