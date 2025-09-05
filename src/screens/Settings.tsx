import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { SafeAreaView, View, TouchableOpacity, Text } from "react-native";
import tw from "twrnc";

export default function SettingsScreen() {
  const items = [
    {
      id: "s1",
      label: "Account",
      icon: "person-outline" as keyof typeof Ionicons.glyphMap,
    },
    {
      id: "s2",
      label: "Notifications",
      icon: "notifications-outline" as keyof typeof Ionicons.glyphMap,
    },
    {
      id: "s3",
      label: "Help & Support",
      icon: "help-circle-outline" as keyof typeof Ionicons.glyphMap,
    },
    {
      id: "s4",
      label: "Sign out",
      icon: "log-out-outline" as keyof typeof Ionicons.glyphMap,
    },
  ];

  return (
    <SafeAreaView style={tw`flex-1 bg-gray-50 p-4`}>
      <View style={tw`bg-white rounded-2xl shadow p-2`}>
        {items.map((i) => (
          <TouchableOpacity
            key={i.id}
            style={tw`p-4 border-b border-gray-100 flex-row items-center justify-between`}
          >
            <View style={tw`flex-row items-center`}>
              <Ionicons
                name={i.icon}
                size={20}
                color="#6B7280"
                style={tw`mr-3`}
              />
              <Text style={tw`text-base text-gray-800`}>{i.label}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}
