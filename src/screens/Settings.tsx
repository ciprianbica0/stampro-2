import { Ionicons } from "@expo/vector-icons";
import type { NavigationProp } from "@react-navigation/native";
import Constants from "expo-constants";
import React from "react";
import { SafeAreaView, View, TouchableOpacity, Text } from "react-native";
import tw from "twrnc";

interface SettingsScreenProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  navigation?: NavigationProp<any>;
}

export default function SettingsScreen({ navigation }: SettingsScreenProps) {
  const handlePress = (id: string) => {
    if (id === "s1" && navigation) {
      // Account - Navigate to History
      navigation.navigate("History" as never);
    }
    if (id === "s4" && navigation) {
      // Sign out - Navigate to LoginChoice
      navigation.navigate("LoginChoice" as never);
    }
    // Add handlers for other items later
  };

  const items = [
    {
      id: "s1",
      label: "Account",
      icon: "person-outline" as keyof typeof Ionicons.glyphMap,
      subtitle: "View rewards history",
    },
    {
      id: "s2",
      label: "Notifications",
      icon: "notifications-outline" as keyof typeof Ionicons.glyphMap,
      subtitle: "Manage preferences",
    },
    {
      id: "s3",
      label: "Help & Support",
      icon: "help-circle-outline" as keyof typeof Ionicons.glyphMap,
      subtitle: "Get help",
    },
    {
      id: "s4",
      label: "Sign out",
      icon: "log-out-outline" as keyof typeof Ionicons.glyphMap,
      subtitle: "Sign out of account",
    },
  ];

  return (
    <SafeAreaView style={tw`flex-1 bg-gray-50 p-4`}>
      <Text style={tw`text-2xl font-bold text-gray-900 mb-4`}>Settings</Text>

      <View style={tw`bg-white rounded-2xl shadow p-2`}>
        {items.map((i, index) => (
          <TouchableOpacity
            key={i.id}
            onPress={() => {
              handlePress(i.id);
            }}
            style={tw`p-4 ${index < items.length - 1 ? "border-b border-gray-100" : ""} flex-row items-center justify-between`}
          >
            <View style={tw`flex-row items-center flex-1`}>
              <Ionicons
                name={i.icon}
                size={20}
                color="#6B7280"
                style={tw`mr-3`}
              />
              <View style={tw`flex-1`}>
                <Text style={tw`text-base text-gray-800 font-medium`}>
                  {i.label}
                </Text>
                {i.subtitle ? (
                  <Text style={tw`text-xs text-gray-500 mt-0.5`}>
                    {i.subtitle}
                  </Text>
                ) : null}
              </View>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </TouchableOpacity>
        ))}
      </View>

      <View style={tw`flex-1 justify-end items-center pb-4`}>
        <Text style={tw`text-xs text-gray-400`}>
          Stampro v
          {Constants.expoConfig?.extra?.EXPO_APP_VERSION ??
            process.env.EXPO_APP_VERSION ??
            "unknown"}
        </Text>
      </View>
    </SafeAreaView>
  );
}
