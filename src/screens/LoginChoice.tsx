import type { NavigationProp } from "@react-navigation/native";
import Constants from "expo-constants";
import React from "react";
import { View, Text, TouchableOpacity, ScrollView, Image, StatusBar, ActivityIndicator } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import tw from "twrnc";

import CredentialsModal from "../components/auth/CredentialsModal";
import { supabase } from "../lib/supabase";
interface LoginChoiceScreenProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  navigation: NavigationProp<any>;
}

const ASSETS = {
  decoration:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDt7LvTHzdBIx6PzdSbnWYrkWR5eWDmOtSU1niQQloWmH8UnnySZ_GrRtOpoRiq-45997CAES3NmbtciDHi4DVSXMu--JxN4a8fsJ2qMZcBen1d7-1TSXM6aY34SK5Hdjgw1X7v4AQ4dRpJ4Z6xZ1N23xyNV9OxCh_8_r8r-2oPdfY6lKAS6T-pxh3bRVYxlyrl5CUDm4Y5EMWtBLF9ZO-RwA-KAo_qLVTNVUTzPwpl_cTtufdyb04nQ_9khKeQFdCrqJtkrs_a_7xs",
  customerIcon:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDZ725WgKSeV8vqETNfm-YplK6-l_hIgxkoiRGZqCq5S2MgT4i71H6xD13A0wEZeAURldTzrto0rnVCXO9j4Gc0ux3bWenQmSRINcchmZ4QdGbVvEaHyeiTrX2R-Oijk0rIj8BNbRMbROd15VOUacGliQsYK5ma-qwM_4s64NX-lxcS5WiJ6yWQh1OfHMDg8nIBaG9srS6prFj7CHLQeWh4LDb2EhsEKHkvf7k1aZm70RrC79mLTu9YLTZtXIA0wW2rJareT4GzRCR3",
  cafeIcon:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDgPKfSHBPEem8pwWJ8Fm4IGJ8cMSuMKk63IfbyBgKYsrWcmJMVfs92ZyHqjPUzFUWVp2-ybDkxNd2lHy9dMhq2ghCUnhSrA30hXbOXyq4TWlicMeGTNBamoLrb6WPH8_VFOWPv5bFAeB_FHX_LDNPlH5ARuH6D-Bg1kcWeOYX1kNFFsFI6MhYkvsjOr6OibSfNGybKIT54a4cSNvWC6SHm3EVsUnNWnVS7KfK1HB_o8oRHzWsB3O2GSzXr033fnTJS3N2vkucWRA78",
};

/**
 * LoginChoiceScreen
 * Updated to match the "Stampro Welcome Screen" design with exact colors and assets.
 */
export default function LoginChoiceScreen({
  navigation,
}: LoginChoiceScreenProps) {
  const [cafeModalVisible, setCafeModalVisible] = React.useState(false);
  const [cafeLoading, setCafeLoading] = React.useState(false);
  const [cafeError, setCafeError] = React.useState<string | null>(null);
  const [checkingSession, setCheckingSession] = React.useState(true);

  // Check for existing session on mount (handles OAuth redirect on web)
  React.useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        navigation.reset({
          index: 0,
          routes: [{ name: "HomeTabs" as never }],
        });
      } else {
        setCheckingSession(false);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        navigation.reset({
          index: 0,
          routes: [{ name: "HomeTabs" as never }],
        });
      }
    });

    return () => subscription.unsubscribe();
  }, [navigation]);

  if (checkingSession) {
    return (
      <View style={[tw`flex-1 items-center justify-center`, { backgroundColor: "#FFF5E6" }]}>
        <ActivityIndicator size="large" color="#3E2723" />
      </View>
    );
  }

  return (
    <View style={[tw`flex-1 relative overflow-hidden`, { backgroundColor: "#FFF5E6" }]}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF5E6" />

      {/* Background Decorations */}
      <Image
        source={{ uri: ASSETS.decoration }}
        style={[
          tw`absolute -top-[100px] -right-[100px] w-[300px] h-[300px] opacity-40 -z-10 rounded-full`,
          { transform: [{ rotate: "-45deg" }] },
        ]}
        resizeMode="cover"
      />
      <Image
        source={{ uri: ASSETS.decoration }}
        style={[
          tw`absolute -bottom-[100px] -left-[100px] w-[300px] h-[300px] opacity-40 -z-10 rounded-full`,
          { transform: [{ rotate: "45deg" }] },
        ]}
        resizeMode="cover"
      />

      <ScrollView
        contentContainerStyle={tw`flex-grow px-6 py-12 items-center justify-between`}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={tw`w-full items-center mt-8 mb-4 z-10`}>
          <Text
            style={[
              tw`text-[28px] font-bold text-center mb-2`,
              { fontFamily: "Merriweather", color: "#3E2723" },
            ]}
          >
            Welcome to Stampro
          </Text>
          <Text
            style={[
              tw`text-[16px] font-medium text-center`,
              { color: "#6D4C41" },
            ]}
          >
            Select your role to continue.
          </Text>
        </View>

        {/* Main Content / Role Selection */}
        <View style={tw`w-full flex-row flex-wrap justify-center gap-4 z-10 max-w-md mx-auto`}>
          {/* Customer Card */}
          <View
            style={[
              tw`bg-white rounded-[20px] p-5 items-center justify-between flex-1 min-w-[150px] shadow-sm`,
              {
                boxShadow: "0px 10px 30px -5px rgba(74, 44, 23, 0.1)", // Approximation for web, iOS shadow below
                shadowColor: "#4A2C17",
                shadowOffset: { width: 0, height: 10 },
                shadowOpacity: 0.1,
                shadowRadius: 15,
                elevation: 5,
              },
            ]}
          >
            <View style={tw`mb-4 mt-2`}>
              <Image
                source={{ uri: ASSETS.customerIcon }}
                style={tw`w-[120px] h-[120px] opacity-90`}
                resizeMode="contain"
              />
            </View>
            <View style={tw`mb-6 items-center`}>
              <Text
                style={[
                  tw`text-[20px] font-bold mt-[10px] mb-[5px] text-center`,
                  { color: "#4E342E" },
                ]}
              >
                Customer
              </Text>
              <Text
                style={[
                  tw`text-[14px] leading-[1.5] opacity-80 mb-[20px] text-center`,
                  { color: "#4E342E" },
                ]}
              >
                Discover and earn rewards at your favorite cafes.
              </Text>
            </View>
            <TouchableOpacity
              activeOpacity={0.8}
              style={[
                tw`w-full py-4 px-2 rounded-[10px] items-center`,
                { backgroundColor: "#8D6E63" },
              ]}
              onPress={() => {
                // @ts-ignore - We need to add AuthScreen to type definitions later
                navigation.navigate("AuthScreen");
              }}
            >
              <Text style={tw`text-white text-sm font-bold text-center leading-tight`}>
                Continue as{"\n"}Customer
              </Text>
            </TouchableOpacity>
          </View>


        </View>

        {/* Footer */}
        <View style={tw`w-full items-center z-10 mt-6`}>
          <TouchableOpacity
            style={tw`px-3 py-2 rounded-full border border-[#8D6E63] opacity-70 mb-3`}
            activeOpacity={0.7}
            onPress={() => {
              navigation.navigate("HomeTabs");
            }}
          >
            <Text style={tw`text-[12px] text-[#5D4037] font-semibold`}>
              Skip authentication (testing only)
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => { setCafeModalVisible(true); }}>
            <Text style={[tw`font-bold text-sm`, { color: "#5D4037" }]}>
              Are you a cafe partner? <Text style={{ textDecorationLine: "underline" }}>Log In.</Text>
            </Text>
          </TouchableOpacity>

          <CredentialsModal
            visible={cafeModalVisible}
            title="Cafe Log In"
            submitLabel="Sign in"
            initialUsername=""
            loading={cafeLoading}
            error={cafeError}
            onClose={() => setCafeModalVisible(false)}
            onSubmit={async (username: string, password: string) => {
              setCafeError(null);
              setCafeLoading(true);
              try {
                // dev shortcut
                if (__DEV__ && username === "TestCoffee" && password === "test") {
                  await AsyncStorage.setItem(
                    "cafe_session",
                    JSON.stringify({
                      id: "test-cafe-user",
                      username: "TestCoffee",
                      type: "cafe",
                    }),
                  );
                  setCafeModalVisible(false);
                  navigation.navigate("CafeTabs");
                  return;
                }

                const res = await supabase.rpc("authenticate_user", { username, password });

                const data = res.data as { id: string; username: string; type: string }[] | null;

                if (!data || data.length === 0) {
                  setCafeError("Invalid username or password");
                  return;
                }

                const row = data[0];
                await AsyncStorage.setItem(
                  "cafe_session",
                  JSON.stringify({
                    id: row.id,
                    username: row.username,
                    type: row.type,
                  }),
                );

                setCafeModalVisible(false);
                navigation.navigate("CafeTabs");
              } catch (err) {
                console.error(err);
                setCafeError("Unexpected error");
              } finally {
                setCafeLoading(false);
              }
            }}
          />

          <Text style={tw`text-xs text-black mt-4 font-bold`}>
            v{Constants.expoConfig?.extra?.EXPO_APP_VERSION ?? "1.0.0"}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
