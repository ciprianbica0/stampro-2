import { GoogleSignin } from "@react-native-google-signin/google-signin";

export const signOutGoogle = async () => {
  await GoogleSignin.signOut();
};

export const configureGoogle = () => {
  GoogleSignin.configure({
    webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID!,
    scopes: ["profile", "email"],
  });
};