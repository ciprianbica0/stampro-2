import {
  GoogleSignin,
  isSuccessResponse,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { TouchableOpacity, Text, View, Alert, Platform } from "react-native";
import tw from "twrnc";

import { supabase } from "../../lib/supabase";

export default function OAuthButtons() {
  const [loading, setLoading] = React.useState(false);
  const navigation = useNavigation<any>();

  // FORCE mock mode off for now to test real Google Sign-In
  // Change this to 'true' only if you want to skip Google and just log in
  const mockAuthMode = false;

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID!,
      iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID || "PLACEHOLDER.apps.googleusercontent.com",
      scopes: ["profile", "email"],
    });
  }, []);

  const signInWithGoogle = async () => {
    console.log("Button pressed! Starting sign in flow..."); // Javascript Console Log
    setLoading(true);

    try {
      if (mockAuthMode) {
        console.log("Mock mode enabled, skipping Google Sign-In");
        navigation.replace("HomeTabs");
        return;
      }

      if (Platform.OS === "web") {
        console.log("Web platform detected, using Supabase OAuth...");
        const { error } = await supabase.auth.signInWithOAuth({
          provider: "google",
          options: {
            redirectTo: typeof window !== "undefined" ? window.location.origin : undefined,
            skipBrowserRedirect: false,
            queryParams: {
              access_type: "offline",
              prompt: "consent",
            },
            scopes: "email profile openid",
          },
        });

        if (error) throw error;
        // On web, this will redirect the browser to Google, no need to navigate manually here.
        return;
      }

      // 1. Check if Play Services are available
      console.log("Checking Play Services...");
      await GoogleSignin.hasPlayServices();

      // 2. Perform the native sign-in
      console.log("Requesting Google Sign-In...");
      const response = await GoogleSignin.signIn();

      // 3. Authenticate with Supabase using the ID token
      if (isSuccessResponse(response)) {
        console.log("Google Sign-In success, authenticating with Supabase...");

        if (!response.data.idToken) {
          throw new Error("Missing ID token from Google Sign-In");
        }

        const { data, error } = await supabase.auth.signInWithIdToken({
          provider: "google",
          token: response.data.idToken,
        });

        if (error) {
          console.error("Supabase Auth Error:", error);
          throw error;
        }

        console.log("Supabase Auth Success:", data);
        navigation.replace("HomeTabs");
      } else {
        console.log("No response data from Google Sign-In");
      }
    } catch (error: any) {
      console.error("Sign-In Error Details:", JSON.stringify(error, null, 2)); // Detailed logging

      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        // User cancelled, usually no need to alert
        console.log("User cancelled login");
      } else if (error.code === statusCodes.IN_PROGRESS) {
        Alert.alert("Notice", "Sign in is already in progress");
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        Alert.alert("Error", "Google Play Services not available or outdated");
      } else {
        Alert.alert("Sign In Failed", error.message || "An unknown error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={tw`w-full gap-4`}>
      <TouchableOpacity
        onPress={signInWithGoogle}
        disabled={loading}
        style={tw`flex-row items-center justify-center bg-white border border-gray-300 py-3 px-4 rounded-xl shadow-sm`}
      >
        <Text style={tw`text-base font-semibold text-gray-700 ml-2`}>
          {loading ? "Connecting..." : "Continue with Google"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
