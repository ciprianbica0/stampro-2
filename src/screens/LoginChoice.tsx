import type { NavigationProp } from "@react-navigation/native";
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import tw from "twrnc";

interface LoginChoiceScreenProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  navigation: NavigationProp<any>;
}

export default function LoginChoiceScreen({
  navigation,
}: LoginChoiceScreenProps) {
  return (
    <View style={tw`flex-1 items-center justify-center bg-gray-50`}>
      <Text style={tw`text-2xl font-bold mb-8`}>Welcome to Stampro</Text>
      <TouchableOpacity
        style={tw`mb-6 px-8 py-4 bg-indigo-600 rounded-xl`}
        onPress={() => {
          navigation.navigate("HomeTabs");
        }}
      >
        <Text style={tw`text-white text-lg font-semibold`}>Customer Login</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={tw`px-8 py-4 bg-emerald-600 rounded-xl`}
        onPress={() => {
          navigation.navigate("CafeTabs");
        }}
      >
        <Text style={tw`text-white text-lg font-semibold`}>Cafe Login</Text>
      </TouchableOpacity>
    </View>
  );
}
