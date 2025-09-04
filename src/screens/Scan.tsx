/* eslint-disable no-void */
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  Linking,
  Platform,
  Alert,
} from "react-native";
import tw from "twrnc";

export default function ScanScreen() {
  const openCamera = () => {
    if (Platform.OS === "android") {
      void Linking.openURL(
        "intent://#Intent;action=android.media.action.IMAGE_CAPTURE;end;",
      );
    } else if (Platform.OS === "ios") {
      void Linking.openURL("camera://");
    } else {
      Alert.alert(
        "Not supported",
        "Camera opening is only supported on mobile devices.",
      );
    }
  };

  return (
    <SafeAreaView style={tw`flex-1 items-center justify-center bg-gray-50`}>
      <View style={tw`bg-white p-6 rounded-3xl items-center shadow`}>
        <Ionicons name="camera-outline" size={48} color="#4f46e5" />
        <Text style={tw`text-lg font-semibold mt-3`}>Scan</Text>
        <Text style={tw`text-sm text-gray-500 mt-2`}>
          Camera scanner placeholder — integrate Expo Camera here.
        </Text>
        <TouchableOpacity
          style={tw`mt-6 px-6 py-3 bg-indigo-600 rounded-xl`}
          onPress={openCamera}
        >
          <Text style={tw`text-white font-semibold`}>Open Camera App</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
