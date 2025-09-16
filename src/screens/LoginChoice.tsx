import type { NavigationProp } from "@react-navigation/native";
import Constants from "expo-constants";
import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import tw from "twrnc";

interface LoginChoiceScreenProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  navigation: NavigationProp<any>;
}

/**
 * LoginChoiceScreen
 * A clean, professional landing screen that lets the user choose Customer or Cafe interface.
 * Uses twrnc for inline Tailwind-like styling.
 * Inputs: navigation prop from react-navigation
 * Output: screen UI and navigation actions
 */
export default function LoginChoiceScreen({
  navigation,
}: LoginChoiceScreenProps) {
  return (
    <View style={tw`flex-1 bg-white items-center justify-center px-6`}>
      <View style={tw`items-center mb-6`}>
        {/* Logo: keepable placeholder image from assets */}
        <Image
          source={require("../../assets/stampro-logo-min-no-bg.png")}
          style={tw`w-28 h-28 mb-4`}
          resizeMode="contain"
        />
        <Text style={tw`text-2xl font-bold text-gray-800`}>
          Welcome to Stampro
        </Text>
        <Text style={tw`text-sm text-gray-500 mt-2 text-center w-64`}>
          A simple loyalty card system for customers and cafes. Choose how you
          want to continue.
        </Text>
      </View>

      <View style={tw`w-full`}>
        <TouchableOpacity
          accessibilityLabel="Customer Login"
          style={tw`mb-4 py-3 px-4 bg-indigo-600 rounded-xl items-center shadow-lg`}
          onPress={() => {
            navigation.navigate("HomeTabs");
          }}
        >
          <Text style={tw`text-white text-lg font-semibold`}>
            Continue as Customer
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          accessibilityLabel="Cafe Login"
          style={tw`py-3 px-4 bg-emerald-600 rounded-xl items-center shadow-lg`}
          onPress={() => {
            navigation.navigate("CafeTabs");
          }}
        >
          <Text style={tw`text-white text-base font-semibold`}>
            Continue as Cafe
          </Text>
        </TouchableOpacity>
      </View>

      <View style={tw`absolute bottom-8 items-center`}>
        {/* Read version from Expo Constants; fallback to env or '1.0.0' */}
        <Text style={tw`text-xs text-gray-400`}>
          Powered by Stampro • v
          {Constants.expoConfig?.extra?.EXPO_APP_VERSION ??
            process.env.EXPO_APP_VERSION}
        </Text>
      </View>
    </View>
  );
}
