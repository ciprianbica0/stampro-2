import { Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import React, { useRef, useState } from "react";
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

export default function ScanScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const cameraRef = useRef<CameraView>(null);

  const requestCameraPermission = async () => {
    const result = await requestPermission();
    if (result.granted) {
      setIsCameraOpen(true);
    } else {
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

  const handleBarcodeScanned = ({ data }: { data: string }) => {
    if (!scanned) {
      setScanned(true);
      console.log("QR Code scanned:", data);

      // Handle the scanned data
      Alert.alert(
        "QR Code Scanned",
        `Scanned data: ${data}`,
        [
          {
            text: "Scan Again",
            onPress: () => {
              setScanned(false);
            },
          },
          {
            text: "Close",
            onPress: () => {
              setIsCameraOpen(false);
              setScanned(false);
            },
          },
        ],
        { cancelable: false },
      );
    }
  };

  if (isCameraOpen) {
    if (!permission?.granted) {
      return (
        <SafeAreaView style={tw`flex-1 items-center justify-center bg-gray-50`}>
          <View style={tw`bg-white p-6 rounded-3xl items-center shadow`}>
            <Ionicons name="camera" size={48} color="#ef4444" />
            <Text style={tw`text-lg font-semibold mt-3`}>Camera Access</Text>
            <Text style={tw`text-sm text-gray-500 mt-2 text-center`}>
              Camera permission is required to scan QR codes.
            </Text>
            <TouchableOpacity
              style={tw`mt-6 px-6 py-3 bg-indigo-600 rounded-xl`}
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
        {/* Header with title and close button */}
        <View
          style={tw`flex-row items-center justify-between px-4 py-2 bg-black/50`}
        >
          <Text style={tw`text-white text-lg font-semibold`}>Scan QR Code</Text>
          <TouchableOpacity
            style={tw`bg-white/20 p-2 rounded-full`}
            onPress={() => {
              setIsCameraOpen(false);
              setScanned(false);
            }}
          >
            <Ionicons name="close" size={24} color="white" />
          </TouchableOpacity>
        </View>

        <View style={tw`flex-1 relative`}>
          <CameraView
            ref={cameraRef}
            style={tw`flex-1`}
            onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
            barcodeScannerSettings={{
              barcodeTypes: ["qr"],
            }}
          />

          {/* Overlay with scanning frame */}
          <View style={tw`absolute inset-0 flex items-center justify-center`}>
            <View
              style={tw`w-64 h-64 border-4 border-yellow-400 rounded-3xl bg-transparent`}
            />
          </View>

          {/* Scanner guides */}
          <View style={tw`absolute top-0 left-0 right-0 bg-black/50 h-20`} />
          <View style={tw`absolute bottom-0 left-0 right-0 bg-black/50 h-32`} />

          {/* Bottom instruction */}
          <View style={tw`absolute bottom-0 left-0 right-0 px-4 pb-6`}>
            <View
              style={tw`bg-white/10 backdrop-blur px-4 py-3 rounded-xl items-center`}
            >
              <Text style={tw`text-white text-sm font-medium`}>
                Position QR code within frame
              </Text>
            </View>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  // Default screen when camera is closed
  return (
    <SafeAreaView style={tw`flex-1 items-center justify-center bg-gray-50`}>
      <View style={tw`bg-white p-6 rounded-3xl items-center shadow`}>
        <Ionicons name="camera-outline" size={48} color="#4f46e5" />
        <Text style={tw`text-lg font-semibold mt-3`}>Scan QR Code</Text>
        <Text style={tw`text-sm text-gray-500 mt-2 text-center px-4`}>
          Scan a QR code to collect stamps or claim rewards
        </Text>
        <TouchableOpacity
          style={tw`mt-6 px-6 py-3 bg-indigo-600 rounded-xl flex-row items-center`}
          onPress={() => {
            requestCameraPermission().catch(console.error);
          }}
        >
          <Ionicons name="camera" size={20} color="white" style={tw`mr-2`} />
          <Text style={tw`text-white font-semibold`}>Open Camera</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
