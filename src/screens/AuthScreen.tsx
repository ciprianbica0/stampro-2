import { useNavigation } from "@react-navigation/native";
import React from "react";
import { View, Text, TouchableOpacity, SafeAreaView, StatusBar } from "react-native";
import tw from "twrnc";

import OAuthButtons from "../components/auth/OAuthButtons";
import { supabase } from "../lib/supabase";

export default function AuthScreen() {
    const navigation = useNavigation();

    // Listen for auth state changes to auto-navigate
    React.useEffect(() => {
        const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
            if (session) {
                // Navigate to Dashboard if logged in
                // We use 'replace' to prevent going back to auth screen
                // @ts-ignore - Navigation type safety
                navigation.replace("HomeTabs");
            }
        });

        return () => subscription.unsubscribe();
    }, [navigation]);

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

                    {/* Social Auth */}
                    <OAuthButtons />

                    {/* Divider */}
                    <View style={tw`flex-row items-center my-8`}>
                        <View style={tw`flex-1 h-[1px] bg-gray-300`} />
                        <Text style={tw`mx-4 text-gray-400 font-medium`}>OR</Text>
                        <View style={tw`flex-1 h-[1px] bg-gray-300`} />
                    </View>

                    {/* Magic Link / Email Placeholder */}
                    <TouchableOpacity
                        style={tw`w-full bg-[#3E2723] py-3 rounded-xl items-center`}
                        onPress={() => alert("Email login coming next step!")}
                    >
                        <Text style={tw`text-white font-bold text-base`}>Sign in with Email</Text>
                    </TouchableOpacity>

                </View>

                {/* Footer */}
                <TouchableOpacity
                    style={tw`absolute bottom-10`}
                    onPress={() => navigation.goBack()}
                >
                    <Text style={tw`text-[#8D6E63] font-medium`}>Back to Home</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
