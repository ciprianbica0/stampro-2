import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import React, { useRef, useState, useEffect } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  Alert,
  Linking,
  Platform,
} from "react-native";
import tw from "twrnc";

import { apiService } from "../services";
import type { User } from "../types/Api";

export default function ScanScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Confirmation State
  const [confirmationData, setConfirmationData] = useState<{
    id: string;
    amount: number;
    stamps: number;
  } | null>(null);

  const cameraRef = useRef<CameraView>(null);

  // Load user on mount
  useEffect(() => {
    const loadUser = async () => {
      try {
        const userData = await apiService.getUser();
        setUser(userData);
      } catch (error) {
        console.error("Error loading user:", error);
      } finally {
        setLoading(false);
      }
    };
    loadUser().catch(console.error);
  }, []);

  // Automatically request permission if not determined
  useEffect(() => {
    if (permission && !permission.granted && permission.canAskAgain) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  const openSettings = () => {
    if (Platform.OS === "ios") {
      Linking.openURL("app-settings://").catch(console.error);
    } else {
      Linking.openSettings().catch(console.error);
    }
  };

  const handleBarcodeScanned = ({ data }: { data: string }) => {
    if (!scanned) {
      setScanned(true);
      // Simplify: assume data is user ID.
      // Show confirmation screen instead of processing immediately
      setConfirmationData({
        id: data,
        amount: 15.0, // Mocked amount
        stamps: 3, // Mocked stamps to be earned (or 1)
      });
    }
  };

  const handleConfirmStamp = async () => {
    if (!confirmationData) return;

    try {
      const result = await apiService.processScan(confirmationData.id);

      if (result.success) {
        setConfirmationData(null);
        setScanned(false);
        Alert.alert("Success", result.message);
      } else {
        Alert.alert("Error", result.message);
      }
    } catch (e) {
      console.error(e);
      Alert.alert("Error", "Failed to process stamp.");
    }
  };

  const handleCancelStamp = () => {
    setConfirmationData(null);
    setScanned(false);
  };

  // ---------------------------------------------------------
  // RENDER CONFIRMATION SCREEN
  // ---------------------------------------------------------
  if (confirmationData) {
    return (
      <SafeAreaView style={tw`flex-1 bg-[#FDF8F2]`}>
        <View style={tw`p-4 flex-row items-center border-b border-[#EFEBE9]`}>
          <TouchableOpacity onPress={handleCancelStamp}>
            <Ionicons name="chevron-back" size={24} color="#3E2723" />
          </TouchableOpacity>
          <Text
            style={tw`flex-1 text-center text-lg font-bold text-[#3E2723] pr-6`}
          >
            Cafe Stamp Confirmation
          </Text>
        </View>

        <View style={tw`flex-1 items-center justify-center p-6`}>
          <View
            style={tw`w-64 h-64 bg-[#3E2723] rounded-full items-center justify-center mb-8 relative shadow-lg`}
          >
            <FontAwesome5 name="coffee" size={80} color="#FDF8F2" />
            <View
              style={tw`absolute bottom-0 right-0 bg-[#FCD34D] w-24 h-24 rounded-full items-center justify-center border-4 border-[#FDF8F2]`}
            >
              <FontAwesome5 name="stamp" size={40} color="#3E2723" />
            </View>
          </View>

          <Text style={tw`text-3xl font-extrabold text-[#3E2723] mb-2`}>
            {confirmationData.stamps} Stamps Earned
          </Text>
          <Text style={tw`text-2xl font-bold text-[#3E2723] mb-4`}>
            Total Purchase: ${confirmationData.amount.toFixed(2)}
          </Text>

          <Text style={tw`text-[#5D4037] mb-12`}>
            Date:{" "}
            {new Date().toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </Text>

          <TouchableOpacity
            style={tw`w-full bg-[#8D6E63] py-4 rounded-full shadow-md mb-4`}
            onPress={handleConfirmStamp}
          >
            <Text style={tw`text-white text-center font-bold text-lg`}>
              Confirm & Stamp
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={tw`w-full bg-[#EFEBE9] py-4 rounded-full`}
            onPress={handleCancelStamp}
          >
            <Text style={tw`text-[#3E2723] text-center font-bold text-lg`}>
              Cancel
            </Text>
          </TouchableOpacity>

          <Text style={tw`text-xs text-[#8D6E63] text-center mt-6 px-8`}>
            Please verify transaction details with the customer before
            confirming.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // ---------------------------------------------------------
  // RENDER CAMERA VIEW
  // ---------------------------------------------------------
  if (permission?.granted) {
    return (
      <View style={tw`flex-1 bg-black`}>
        <CameraView
          ref={cameraRef}
          style={tw`flex-1`}
          onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
          barcodeScannerSettings={{
            barcodeTypes: ["qr"],
          }}
        />
      </View>
    );
  }

  // ---------------------------------------------------------
  // RENDER DEFAULT STATES (Loading, Permission)
  // ---------------------------------------------------------
  if (loading || !permission) {
    return (
      <SafeAreaView style={tw`flex-1 bg-[#FDF8F2] items-center justify-center`}>
        <Text style={tw`text-[#3E2723] font-medium`}>Loading camera...</Text>
      </SafeAreaView>
    );
  }

  // No permission granted
  return (
    <SafeAreaView
      style={tw`flex-1 bg-[#FDF8F2] items-center justify-center p-6`}
    >
      <View style={tw`items-center`}>
        <View style={tw`bg-white p-6 rounded-full shadow-sm mb-6`}>
          <FontAwesome5 name="camera" size={48} color="#8D6E63" />
        </View>
        <Text style={tw`text-2xl font-bold text-[#3E2723] mb-2`}>
          Camera Access Required
        </Text>
        <Text style={tw`text-[#5D4037] text-center mb-8 px-8`}>
          Please enable camera access in your device settings to scan codes.
        </Text>

        <TouchableOpacity
          style={tw`bg-[#8D6E63] py-4 px-12 rounded-2xl shadow-md`}
          onPress={openSettings}
        >
          <Text style={tw`text-white font-bold text-lg`}>Open Settings</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
