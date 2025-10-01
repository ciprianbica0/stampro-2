import React from "react";
import { View, Text } from "react-native";
import tw from "twrnc";

import { useSupabaseHealth } from "../api/useSupabaseHealth";

export default function BackendStatusBanner() {
  const { status, message } = useSupabaseHealth();

  if (status === "ok") {
    return (
      <View
        style={tw`bg-green-100 px-4 py-2 rounded-full mb-4 flex-row items-center`}
      >
        <Text style={tw`text-green-800 text-sm font-medium`}>
          ✅ Backend: Connected — {message}
        </Text>
      </View>
    );
  }

  return (
    <View
      style={tw`bg-red-100 px-4 py-2 rounded-full mb-4 flex-row items-center`}
    >
      <Text style={tw`text-red-800 text-sm font-medium`}>
        ❌ Backend: Disconnected — {message}
      </Text>
    </View>
  );
}
