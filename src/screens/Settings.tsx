import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import type { NavigationProp } from "@react-navigation/native";
import Constants from "expo-constants";
import React from "react";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import {
  SafeAreaView,
  View,
  TouchableOpacity,
  Text,
  ScrollView,
  Image,
  Platform,
} from "react-native";
import tw from "twrnc";

import { supabase } from "../lib/supabase";
import { apiService } from "../services";
import { User } from "../types/Api";

interface SettingsScreenProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  navigation?: NavigationProp<any>;
}

export default function SettingsScreen({ navigation }: SettingsScreenProps) {
  const [user, setUser] = React.useState<User>({
    username: "",
    type: "customer",
  });
  const [loading, setLoading] = React.useState(true);
  const mockAuthMode = __DEV__ && process.env.EXPO_PUBLIC_MOCK_AUTH !== "false";

  const [toastMessage, setToastMessage] = React.useState<string | null>(null);
  const timerRef = React.useRef<NodeJS.Timeout | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2000);
  };

  React.useEffect(() => {
    const loadUser = async () => {
      try {
        const u = await apiService.getUser();
        setUser(u);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    loadUser().catch((error) => {
      console.error("Settings initialization error:", error);
    });
  }, []);

  const handlePress = async (action: string) => {
    if (action === "logout" && navigation) {
      try {
        if (!mockAuthMode) {
          // Sign out from both Supabase AND Google
          await supabase.auth.signOut();
          await GoogleSignin.signOut();
        }
        navigation.reset({
          index: 0,
          routes: [{ name: "LoginChoice" as never }],
        });
      } catch (error) {
        console.error("Logout failed:", error);
        alert("Failed to log out");
      }
    }
    if (action === "switch" && navigation) {
      navigation.reset({
        index: 0,
        routes: [{ name: "LoginChoice" as never }],
      });
    }
  };

  const renderSection = (
    title: string,
    items: { label: string; icon: string; action?: string }[],
  ) => (
    <View style={tw`mb-6`}>
      <Text style={tw`text-[#8D6E63] font-semibold text-lg mb-2 px-1`}>
        {title}
      </Text>
      <View
        style={tw`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden`}
      >
        {items.map((item, index) => (
          <TouchableOpacity
            key={item.label}
            onPress={() => item.action ? handlePress(item.action) : showToast(`${item.label} is coming soon!`)}
            style={tw`p-4 flex-row items-center justify-between ${index < items.length - 1 ? "border-b border-gray-100" : ""}`}
            accessibilityLabel={item.label}
          >
            <View style={tw`flex-row items-center`}>
              <View style={tw`w-8`}>
                {/* Fixed width for alignment */}
                <FontAwesome5 name={item.icon} size={18} color="#5D4037" />
              </View>
              <Text style={tw`text-base text-[#3E2723] font-medium ml-2`}>
                {item.label}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#A1887F" />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  if (loading) return <View style={tw`flex-1 bg-[#FDF8F2]`} />;

  const isCafe = user.type === "cafe";

  return (
    <SafeAreaView style={tw`flex-1 bg-[#FDF8F2]`}>
      {/* Header */}
      <View
        style={tw`flex-row items-center justify-between p-4 border-b border-[#EFEBE9]`}
      >
        <TouchableOpacity onPress={() => navigation?.goBack()}>
          <Ionicons name="chevron-back" size={24} color="#3E2723" />
        </TouchableOpacity>
        <Text style={tw`text-lg font-bold text-[#3E2723]`}>
          {isCafe ? "Cafe Settings" : "Settings"}
        </Text>
        <TouchableOpacity>
          <Text style={tw`text-[#8D6E63] font-semibold`} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={tw`p-4`}>
        {/* Profile Card */}
        <View
          style={tw`bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-8 items-center`}
        >
          <View
            style={tw`w-20 h-20 rounded-full bg-[#EFEBE9] mb-3 items-center justify-center border-2 border-[#D7CCC8] overflow-hidden`}
          >
            {user.avatar ? (
              Platform.OS === "web" ? (
                // @ts-ignore - native img element for web compatibility with Google images
                <img
                  src={user.avatar}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  referrerPolicy="no-referrer"
                  alt="Avatar"
                />
              ) : (
                <Image 
                  source={{ uri: user.avatar }} 
                  style={tw`w-full h-full`} 
                />
              )
            ) : !isCafe && user.username ? (
              <Text style={tw`text-4xl font-bold text-[#8D6E63]`}>
                {user.username.charAt(0).toUpperCase()}
              </Text>
            ) : (
              <FontAwesome5
                name={isCafe ? "store" : "user"}
                size={32}
                color="#8D6E63"
              />
            )}
          </View>
          <Text style={tw`text-xl font-bold text-[#3E2723] mb-1 text-center`}>
            {isCafe ? "Daily Grind Coffee Co." : user.username || "Guest User"}
          </Text>
          <Text style={tw`text-sm text-[#8D6E63] mb-4`}>
            {isCafe ? "Managed by Espresso Enterprises" : "Gold Member"}
          </Text>

          <TouchableOpacity
            style={tw`bg-[#FDF8F2] py-2 px-6 rounded-lg border border-[#D7CCC8]`}
            onPress={() => showToast("Profile customization is coming soon!")}
          >
            <Text style={tw`text-[#5D4037] font-semibold text-sm`}>
              Edit {isCafe ? "Cafe " : ""}Profile
            </Text>
          </TouchableOpacity>
        </View>

        {isCafe ? (
          <>
            {renderSection("Your Cafe", [
              { label: "Loyalty Program Settings", icon: "gift" },
              { label: "View Reports & Analytics", icon: "chart-bar" },
              { label: "Manage Staff & Users", icon: "users" },
            ])}

            {renderSection("Account & Roles", [
              { label: "Switch Role", icon: "exchange-alt", action: "switch" },
              { label: "Sign Out", icon: "sign-out-alt", action: "logout" },
            ])}

            {renderSection("Support & Info", [
              { label: "Help Center", icon: "question-circle" },
              { label: "About Stampro", icon: "info-circle" },
            ])}
          </>
        ) : (
          <>
            {renderSection("Account", [
              { label: "Personal Information", icon: "user-cog" },
              { label: "Notifications", icon: "bell" },
              { label: "Privacy & Security", icon: "shield-alt" },
            ])}
            {renderSection("Support", [
              { label: "Help", icon: "question-circle" },
              { label: "Sign Out", icon: "sign-out-alt", action: "logout" },
            ])}
          </>
        )}

        <View style={tw`items-center mt-4 mb-8`}>
          <Text style={tw`text-xs text-black mt-4 font-bold`}>
            v{Constants.expoConfig?.extra?.EXPO_APP_VERSION ?? "1.0.0"}
          </Text>
          <Text style={tw`text-xs text-[#A1887F]`}>
            © 2026 Stampro Solutions
          </Text>
        </View>
      </ScrollView>

      {/* Toast Notification */}
      {toastMessage ? (
        <View
          style={[
            tw`absolute bottom-24 self-center bg-[#3E2723] px-6 py-3 rounded-full shadow-lg`,
            { zIndex: 9999, elevation: 5 },
          ]}
          pointerEvents="none"
        >
          <Text style={tw`text-white font-medium text-center`}>
            {toastMessage}
          </Text>
        </View>
      ) : null}
    </SafeAreaView>
  );
}
