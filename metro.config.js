const { getDefaultConfig } = require("expo/metro-config");

/** @type {import("expo/metro-config").MetroConfig} */
const config = getDefaultConfig(__dirname);

// Ensure JPEG form stills under assets/images/form resolve
config.resolver.assetExts = Array.from(
  new Set([...(config.resolver.assetExts || []), "jpg", "jpeg", "png", "webp"])
);

module.exports = config;
