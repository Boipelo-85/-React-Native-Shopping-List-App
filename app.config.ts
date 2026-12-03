import type { ExpoConfig } from "@expo/config-types";

function schemesForClientId(clientId: string | undefined): string[] {
  if (!clientId) return [];
  const prefix = clientId.split(".")[0];
  return prefix ? [`com.googleusercontent.apps.${prefix}`] : [];
}

function mergeSchemes(
  current: string | string[] | undefined,
  additions: string[],
): string[] {
  const existing = typeof current === "string" ? [current] : current ?? [];
  return [...new Set([...existing, ...additions])];
}

export default ({ config }: { config: ExpoConfig }): ExpoConfig => ({
  ...config,
  ios: {
    ...config.ios,
    scheme: mergeSchemes(
      config.ios?.scheme,
      schemesForClientId(process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID),
    ),
  },
  android: {
    ...config.android,
    scheme: mergeSchemes(
      config.android?.scheme,
      schemesForClientId(process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID),
    ),
  },
});
