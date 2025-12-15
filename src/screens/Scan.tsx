import { Ionicons } from "@expo/vector-icons";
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
  ScrollView,
} from "react-native";
import tw from "twrnc";

import { CafeScanner } from "../components/CafeScanner";
import { CustomerQR } from "../components/CustomerQR";
import { apiService } from "../services";
import type { User } from "../types/Api";

export default function ScanScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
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

  // Handle cafe scanning customer QR
  const handleCafeScanSuccess = async (customerId: string) => {
    try {
      // Validate customer exists
      const customer = await apiService.getUserById(customerId);

      if (!customer) {
        Alert.alert("Error", "Customer not found.", [
          {
            text: "OK",
            onPress: () => {
              setIsCameraOpen(false);
              setScanned(false);
            },
          },
        ]);
        return;
      }

      // Process the stamp
      const result = await apiService.processScan(customerId);

      if (result.success) {
        Alert.alert(
          result.rewardUnlocked ? "🎉 Reward Unlocked!" : "✓ Stamp Added",
          result.message,
          [
            {
              text: "Scan Another",
              onPress: () => {
                setScanned(false);
              },
            },
            {
              text: "Done",
              onPress: () => {
                setIsCameraOpen(false);
                setScanned(false);
              },
            },
          ],
        );
      } else {
        Alert.alert("Error", result.message, [
          {
            text: "OK",
            onPress: () => {
              setIsCameraOpen(false);
              setScanned(false);
            },
          },
        ]);
      }
    } catch (error) {
      console.error("Error processing scan:", error);
      Alert.alert("Error", "Failed to process scan. Please try again.", [
        {
          text: "OK",
          onPress: () => {
            setIsCameraOpen(false);
            setScanned(false);
          },
        },
      ]);
    }
  };

  // Cafe scanner view
  if (user?.type === "cafe" && isCameraOpen) {
    return (
      <CafeScanner
        onScanSuccess={handleCafeScanSuccess}
        onClose={() => {
          setIsCameraOpen(false);
          setScanned(false);
        }}
      />
    );
  }

  // Old camera view (fallback/unused)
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

  // Loading state
  if (loading) {
    return (
      <SafeAreaView style={tw`flex-1 items-center justify-center bg-gray-50`}>
        <Text style={tw`text-gray-500`}>Loading...</Text>
      </SafeAreaView>
    );
  }

  // Customer view - show QR code
  if (user?.type === "customer") {
    return (
      <SafeAreaView style={tw`flex-1 bg-gray-50`}>
        <ScrollView
          contentContainerStyle={tw`p-4 items-center justify-center flex-1`}
        >
          <View style={tw`mb-6 items-center`}>
            <Text style={tw`text-2xl font-bold text-gray-900 mb-2`}>
              Your Loyalty QR Code
            </Text>
            <Text style={tw`text-sm text-gray-600 text-center px-4`}>
              Show this QR code to cafe staff to collect stamps
            </Text>
          </View>

          {user.id ? (
            <CustomerQR userId={user.id} userName={user.username} />
          ) : (
            <View style={tw`bg-white p-6 rounded-3xl items-center shadow`}>
              <Ionicons name="alert-circle" size={48} color="#ef4444" />
              <Text style={tw`text-lg font-semibold mt-3`}>
                User ID Not Found
              </Text>
              <Text style={tw`text-sm text-gray-500 mt-2 text-center`}>
                Unable to generate QR code. Please try again later.
              </Text>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Cafe view - default screen with scan button
  return (
    <SafeAreaView style={tw`flex-1 items-center justify-center bg-gray-50`}>
      <View style={tw`bg-white p-6 rounded-3xl items-center shadow`}>
        <Ionicons name="camera-outline" size={48} color="#10b981" />
        <Text style={tw`text-lg font-semibold mt-3`}>Scan Customer QR</Text>
        <Text style={tw`text-sm text-gray-500 mt-2 text-center px-4`}>
          Scan a customer's QR code to add stamps to their loyalty card
        </Text>
        <TouchableOpacity
          style={tw`mt-6 px-6 py-3 bg-emerald-600 rounded-xl flex-row items-center`}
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
