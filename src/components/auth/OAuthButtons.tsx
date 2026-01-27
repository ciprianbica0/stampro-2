import { makeRedirectUri } from "expo-auth-session";
import * as QueryParams from "expo-auth-session/build/QueryParams";
import * as WebBrowser from "expo-web-browser";
import React from "react";
import { TouchableOpacity, Text, View } from "react-native";
import tw from "twrnc";

import { supabase } from "../../lib/supabase";

WebBrowser.maybeCompleteAuthSession();

export default function OAuthButtons() {
    const [loading, setLoading] = React.useState(false);

    // Helper to handle the OAuth flow
    const signInWithGoogle = async () => {
        setLoading(true);
        try {
            // 1. Create the deep link URL that Supabase should redirect back to
            // This will look like: stampro://
            const redirectTo = makeRedirectUri({
                scheme: "stampro",
            });

            console.log("Redirecting to:", redirectTo);

            // 2. Start the OAuth flow with Supabase
            const { data, error } = await supabase.auth.signInWithOAuth({
                provider: "google",
                options: {
                    redirectTo,
                    skipBrowserRedirect: true, // We will handle the browser manually
                },
            });

            if (error) throw error;
            if (!data?.url) throw new Error("No URL returned from Supabase");

            // 3. Open the browser
            const result = await WebBrowser.openAuthSessionAsync(
                data.url,
                redirectTo
            );

            // 4. Handle the result (parse the URL parameter)
            if (result.type === "success") {
                const { url } = result;

                // Supabase returns tokens in the URL fragment (after #)
                // expo-auth-session's getQueryParams might not see the fragment correctly depending on version.
                // We'll manually extract the tokens for robustness.

                let accessToken = "";
                let refreshToken = "";

                if (url.includes("#")) {
                    const fragment = url.split("#")[1];
                    const fragParams = new URLSearchParams(fragment || "");
                    accessToken = fragParams.get("access_token") || "";
                    refreshToken = fragParams.get("refresh_token") || "";
                } else if (url.includes("?")) {
                    const query = url.split("?")[1];
                    const queryParams = new URLSearchParams(query || "");
                    accessToken = queryParams.get("access_token") || "";
                    refreshToken = queryParams.get("refresh_token") || "";
                }

                if (accessToken && refreshToken) {
                    const { error: sessionError } = await supabase.auth.setSession({
                        access_token: accessToken,
                        refresh_token: refreshToken,
                    });
                    if (sessionError) throw sessionError;
                } else {
                    // Check for standard query params as fallback
                    const { params, errorCode } = QueryParams.getQueryParams(url);
                    if (errorCode) throw new Error(errorCode);
                    if (params.error) throw new Error(params.error_description || "Auth failed");

                    if (params.access_token && params.refresh_token) {
                        const { error: sessionError } = await supabase.auth.setSession({
                            access_token: params.access_token,
                            refresh_token: params.refresh_token,
                        });
                        if (sessionError) throw sessionError;
                    } else {
                        throw new Error("No session tokens found in callback URL");
                    }
                }
            }
        } catch (error) {
            console.error("Google Sign-In Error:", error);
            alert("Failed to sign in with Google");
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
