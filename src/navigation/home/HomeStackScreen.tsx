import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { View } from "react-native";

import CardDetails from "../../screens/CardDetails";
import Dashboard from "../../screens/Dashboard";
import History from "../../screens/History";
import OffersScreen from "../../screens/Offers";
import ScanScreen from "../../screens/Scan";
import SettingsScreen from "../../screens/Settings";
import type {
  HomeStackParamList,
  SettingsStackParamList,
} from "../../types/navigation";

// Pattern: Tab + Stack
// We embed a native stack (screens that push) inside a bottom tab navigator so
// each tab can maintain its own stack navigation state. This keeps UI (tabs)
// separated from per-tab navigation (stack) — a common mobile navigation pattern.

const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const SettingsStack = createNativeStackNavigator<SettingsStackParamList>();
const Tab = createBottomTabNavigator();

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator
      screenOptions={{
        headerShown: false,
        gestureEnabled: false,
      }}
    >
      <HomeStack.Screen name="Dashboard" component={Dashboard} />
      <HomeStack.Screen name="CardDetails" component={CardDetails} />
      <HomeStack.Screen name="Scan" component={ScanScreen} />
      <HomeStack.Screen name="History" component={History} />
    </HomeStack.Navigator>
  );
}

function SettingsStackNavigator() {
  return (
    <SettingsStack.Navigator
      screenOptions={{
        headerShown: false,
        gestureEnabled: false,
      }}
    >
      <SettingsStack.Screen name="SettingsMain" component={SettingsScreen} />
      <SettingsStack.Screen name="History" component={History} />
    </SettingsStack.Navigator>
  );
}

export default function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, focused }) => {
          let name: keyof typeof Ionicons.glyphMap = "home-outline";
          if (route.name === "Home") name = focused ? "home" : "home-outline";
          if (route.name === "Offers") name = focused ? "cafe" : "cafe-outline";
          if (route.name === "Settings")
            name = focused ? "settings" : "settings-outline";
          return (
            <View
              style={[
                {
                  width: 44,
                  height: 44,
                  borderRadius: 999,
                  alignItems: "center",
                  justifyContent: "center",
                },
                focused ? { backgroundColor: "#E6ECEA" } : undefined,
              ]}
            >
              <Ionicons name={name} size={22} color={color} />
            </View>
          );
        },
        tabBarActiveTintColor: "#216B5B",
        tabBarInactiveTintColor: "#5A544E",
        tabBarStyle: {
          height: 82,
          borderTopWidth: 0,
          borderRadius: 24,
          position: "absolute",
          left: 16,
          right: 16,
          bottom: 16,
          paddingTop: 10,
          paddingBottom: 8,
          backgroundColor: "#F9FAFA",
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.1,
          shadowRadius: 16,
          elevation: 6,
        },
        tabBarLabelStyle: { fontSize: 12 },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeStackNavigator}
        options={{ tabBarLabel: "Home" }}
      />
      <Tab.Screen
        name="Offers"
        component={OffersScreen}
        options={{ tabBarLabel: "Rewards" }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsStackNavigator}
        options={{ tabBarLabel: "Settings" }}
      />
    </Tab.Navigator>
  );
}
