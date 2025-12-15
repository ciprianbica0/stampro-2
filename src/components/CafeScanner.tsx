import { Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  Linking,
  Platform,
} from "react-native";
import tw from "twrnc";

type CafeScannerProps = {
  onScanSuccess: (customerId: string) => Promise<void>;
  onClose: () => void;
};

export const CafeScanner: React.FC<CafeScannerProps> = ({
  onScanSuccess,
  onClose,
}) => {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const cameraRef = useRef<CameraView>(null);

  const requestCameraPermission = async () => {
    const result = await requestPermission();
    if (!result.granted) {
      Alert.alert(
        "Camera Permission Denied",
        "Please enable camera access in settings to scan QR codes.",
        [
          { text: "Cancel", onPress: () => {} },
          {
            text: "Open Settings",
            onPress: () => {
              if (Platform.OS === "ios") {
                Linking.openURL("app-settings://").catch(console.error);
              } else {
                Linking.openSettings().catch(console.error);
              }
            },
          },
        ],
      );
    }
  };

  const handleBarcodeScanned = async ({ data }: { data: string }) => {
    if (scanned || isProcessing) return;

    // Parse QR data
    try {
      // Expected format: stampro://customer/{user_id}?t={timestamp}
      const match = data.match(/stampro:\/\/customer\/([a-f0-9-]+)/i);

      if (!match) {
        Alert.alert(
          "Invalid QR Code",
          "This is not a valid Stampro customer QR code.",
          [
            {
              text: "OK",
              onPress: () => {
                setScanned(false);
              },
            },
          ],
        );
        return;
      }

      const customerId = match[1];
      setScanned(true);
      setIsProcessing(true);

      // Call parent callback to process stamp
      try {
        await onScanSuccess(customerId);
      } catch (error) {
        console.error("Error processing scan:", error);
        Alert.alert("Error", "Failed to add stamp. Please try again.", [
          {
            text: "OK",
            onPress: () => {
              setScanned(false);
              setIsProcessing(false);
            },
          },
        ]);
      }
    } catch (error) {
      console.error("Error parsing QR code:", error);
      Alert.alert("Error", "Failed to read QR code. Please try again.", [
        {
          text: "OK",
          onPress: () => {
            setScanned(false);
            setIsProcessing(false);
          },
        },
      ]);
    }
  };

  if (!permission) {
    return (
      <SafeAreaView style={tw`flex-1 items-center justify-center bg-gray-50`}>
        <Text style={tw`text-gray-500`}>Loading camera...</Text>
      </SafeAreaView>
    );
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={tw`flex-1 items-center justify-center bg-gray-50`}>
        <View style={tw`bg-white p-6 rounded-3xl items-center shadow`}>
          <Ionicons name="camera" size={48} color="#ef4444" />
          <Text style={tw`text-lg font-semibold mt-3`}>Camera Access</Text>
          <Text style={tw`text-sm text-gray-500 mt-2 text-center px-4`}>
            Camera permission is required to scan QR codes.
          </Text>
          <TouchableOpacity
            style={tw`mt-6 px-6 py-3 bg-emerald-600 rounded-xl`}
            onPress={() => {
              requestCameraPermission().catch(console.error);
            }}
          >
            <Text style={tw`text-white font-semibold`}>Enable Camera</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={tw`flex-1 bg-black`}>
      {/* Header */}
      <View
        style={tw`flex-row items-center justify-between px-4 py-3 bg-black/50`}
      >
        <Text style={tw`text-white text-lg font-semibold`}>
          Scan Customer QR
        </Text>
        <TouchableOpacity
          style={tw`bg-white/20 p-2 rounded-full`}
          onPress={onClose}
        >
          <Ionicons name="close" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {/* Camera View */}
      <View style={tw`flex-1`}>
        <CameraView
          ref={cameraRef}
          style={tw`flex-1`}
          onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
          barcodeScannerSettings={{
            barcodeTypes: ["qr"],
          }}
        />

        {/* Scanning Frame Overlay */}
        <View style={tw`absolute inset-0 flex items-center justify-center`}>
          <View
            style={tw`w-72 h-72 border-4 border-emerald-400 rounded-3xl bg-transparent`}
          />
        </View>

        {/* Instruction */}
        <View style={tw`absolute bottom-0 left-0 right-0 px-4 pb-6`}>
          <View
            style={tw`bg-white/10 backdrop-blur px-4 py-3 rounded-xl items-center`}
          >
            {isProcessing ? (
              <Text style={tw`text-white text-sm font-medium`}>
                Processing stamp...
              </Text>
            ) : (
              <Text style={tw`text-white text-sm font-medium`}>
                Position customer's QR code within frame
              </Text>
            )}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};
