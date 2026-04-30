import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  TextInput,
  Alert,
} from "react-native";
import tw from "twrnc";

import OAuthButtons from "../components/auth/OAuthButtons";
import { supabase } from "../lib/supabase";

export default function AuthScreen() {
  const navigation = useNavigation();
  const mockAuthMode = __DEV__ && process.env.EXPO_PUBLIC_MOCK_AUTH !== "false";

  const [showEmailAuth, setShowEmailAuth] = useState(false);
  const [awaitingConfirmation, setAwaitingConfirmation] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMagicLink() {
    const trimmed = email.trim();
    if (!trimmed) {
      Alert.alert("Validation", "Please enter your email address.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      Alert.alert("Validation", "Please enter a valid email address.");
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email: trimmed,
        options: { shouldCreateUser: true },
      });
      if (error) {
        console.error("[MagicLink] Supabase error:", error.status, error.message);
        if (error.status === 429) {
          Alert.alert("Too Many Requests", "You've requested too many emails recently. Please wait a bit before trying again.");
        } else {
          Alert.alert("Error", error.message);
        }
      } else {
        setAwaitingConfirmation(true);
      }
    } catch (e: any) {
      console.error("[MagicLink] Unexpected error:", e);
      Alert.alert("Error", "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  }

  // Listen for auth state changes to auto-navigate
  React.useEffect(() => {
    if (mockAuthMode) return;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        // Navigate to Dashboard if logged in
        // We use 'replace' to prevent going back to auth screen
        // @ts-expect-error - Navigation type safety
        navigation.replace("HomeTabs");
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [mockAuthMode, navigation]);

  if (awaitingConfirmation) {
    return (
      <SafeAreaView style={tw`flex-1 bg-[#FFF5E6]`}>
        <StatusBar barStyle="dark-content" />
        <View style={tw`flex-1 px-8 justify-center items-center`}>
          <View style={tw`w-full max-w-sm items-center`}>
            <Text style={tw`text-5xl mb-6`}>📬</Text>
            <Text style={tw`text-2xl font-bold text-[#3E2723] text-center mb-3`}>
              Check your email
            </Text>
            <Text style={tw`text-[#5D4037] text-center text-base mb-2`}>
              We sent a magic link to:
            </Text>
            <Text style={tw`text-[#3E2723] font-bold text-center text-base mb-8`}>
              {email.trim()}
            </Text>
            <Text style={tw`text-[#8D6E63] text-center text-sm mb-10`}>
              Tap the link in the email to sign in instantly. No password needed.
            </Text>
            <TouchableOpacity
              style={tw`w-full bg-[#3E2723] py-3 rounded-xl items-center mb-4`}
              onPress={() => {
                setAwaitingConfirmation(false);
              }}
            >
              <Text style={tw`text-white font-bold text-base`}>Back to Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={tw`flex-1 bg-[#FFF5E6]`}>
      <StatusBar barStyle="dark-content" />
      <View style={tw`flex-1 px-8 justify-center items-center`}>
        <View style={tw`w-full max-w-sm`}>
          <Text style={tw`text-3xl font-bold text-[#3E2723] text-center mb-2`}>
            Welcome Back
          </Text>
          <Text style={tw`text-[#5D4037] text-center mb-10 text-base`}>
            Sign in to access your loyalty cards and rewards.
          </Text>

          {!showEmailAuth ? (
            <>
              {/* Social Auth */}
              <OAuthButtons />

              {/* Divider */}
              <View style={tw`flex-row items-center my-8`}>
                <View style={tw`flex-1 h-[1px] bg-gray-300`} />
                <Text style={tw`mx-4 text-gray-400 font-medium`}>OR</Text>
                <View style={tw`flex-1 h-[1px] bg-gray-300`} />
              </View>

              <TouchableOpacity
                style={tw`w-full bg-[#3E2723] py-3 rounded-xl items-center`}
                onPress={() => setShowEmailAuth(true)}
              >
                <Text style={tw`text-white font-bold text-base`}>
                  Continue with Email
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <View style={tw`w-full`}>
              <TextInput
                style={tw`w-full bg-white border border-gray-300 rounded-xl px-4 py-3 mb-6`}
                placeholder="Email address"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                autoCorrect={false}
              />
              <TouchableOpacity
                style={tw`w-full bg-[#3E2723] py-3 rounded-xl items-center mb-4`}
                onPress={sendMagicLink}
                disabled={loading}
              >
                <Text style={tw`text-white font-bold text-base`}>
                  {loading ? "Sending..." : "Send Magic Link"}
                </Text>
              </TouchableOpacity>
              <Text style={tw`text-[#8D6E63] text-center text-xs mb-4`}>
                We’ll email you a sign-in link. No password needed.
              </Text>
              <TouchableOpacity
                style={tw`items-center mt-2`}
                onPress={() => setShowEmailAuth(false)}
              >
                <Text style={tw`text-[#8D6E63] font-medium`}>Use Social Login</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Footer */}
        <TouchableOpacity
          style={tw`absolute bottom-10`}
          onPress={() => {
            navigation.goBack();
          }}
        >
          <Text style={tw`text-[#8D6E63] font-medium`}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
