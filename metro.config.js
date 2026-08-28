const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Add wasm to assetExts so expo-sqlite bundles correctly on web
config.resolver.assetExts.push("wasm");

module.exports = withNativeWind(config, { input: "./global.css" });
