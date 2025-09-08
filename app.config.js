export default ({ config }) => ({
  ...config,
  name: "focus-reflex",
  slug: "focus-reflex",
  owner: "lolly_car",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/icon.png",
  userInterfaceStyle: "automatic",
  newArchEnabled: true,
  scheme: "focusreflex",
  ios: {
    supportsTablet: true,
    bundler: "metro",
    bundleIdentifier: "com.anonymous.focusreflex"
  },
  android: {
    adaptiveIcon: {
      foregroundImage: "./assets/icon.png",
      backgroundColor: "#ffffff"
    },
    edgeToEdgeEnabled: true,
    package: "com.anonymous.focusreflex", // Updated package name
    googleServicesFile: "./google-services.json"
  },
  web: {
    favicon: "./assets/favicon.png",
    bundler: "metro"
  },
  extra: {
    API_URL: "https://focus-reflex-server-flw7.onrender.com",
    router: {},
    eas: {
      projectId: "5d9af757-1c96-433b-9aa9-adf752c469ae"
    }
  },
  plugins: [
    [
      "expo-notifications",
      {
        "icon": "./assets/icon.png",
        "color": "#ffffff",
        "androidMode": "default",
        "androidCollapsedTitle": "Updates from FocusReflex"
      }
    ],
    "expo-router",
    [
      "expo-splash-screen",
      {
        ios: {
          enableFullScreenImage_legacy: true,
          backgroundColor: "#ffffff",
          image: "./assets/splash-image-light.png",
          dark: {
            image: "./assets/splash-image-dark.png",
            backgroundColor: "#201A15"
          },
          imageWidth: 1000
        },
        android: {
          backgroundColor: "#ffffff",
          image: "./assets/splash-icon-light.png",
          resizeMode: "contain",
          dark: {
            image: "./assets/splash-icon-dark.png",
            backgroundColor: "#201a15"
          },
          imageWidth: 200
        }
      }
    ]
  ]
}); 