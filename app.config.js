// Load environment variables at config time so we can expose them via Expo's `extra`
import "dotenv/config";

export default {
  expo: {
    name: "stampro",
    slug: "stampro",
    scheme: "stampro",
    version: "1.0.0",
    jsEngine: "hermes",
    orientation: "portrait",
    icon: "./assets/stampro-logo-min-no-bg.png",
    userInterfaceStyle: "light",
    newArchEnabled: true,
    splash: {
      image: "./assets/stampro-logo-min-no-bg.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff",
    },
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.andreibica.stampro",
      infoPlist: {
        NSCameraUsageDescription:
          "This app uses your camera to scan QR codes for collecting stamps and redeeming rewards.",
      },
    },
    android: {
      package: "com.andreibica.stampro",
      adaptiveIcon: {
        foregroundImage: "./assets/stampro-logo-min-no-bg.png",
        backgroundColor: "#ffffff",
      },
      edgeToEdgeEnabled: true,
    },
    web: {
      favicon: "./assets/stampro-logo-min-no-bg.png",
    },
    // Expose values to the running app via Constants.manifest.extra
    // Note: EXPO_PUBLIC_* variables are automatically available in the app
    extra: {
      EXPO_APP_VERSION: process.env.EXPO_APP_VERSION,
    },
    plugins: [
      [
        "@react-native-google-signin/google-signin",
        {
          iosUrlScheme: (process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID || "").trim()
            ? process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID.trim().split('.').reverse().join('.')
            : "com.googleusercontent.apps.placeholder"
        }
      ]
    ],
  },
};
