import { AppText as Text } from "@/components/AppText";
import * as Google from "expo-auth-session/providers/google";
import { router } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { useEffect, useMemo, useState } from "react";
import {
    ActivityIndicator,
    Platform,
    Pressable,
    StyleSheet,
    View,
} from "react-native";

import { useAppDispatch } from "@/hooks/reduxHooks";
import { loadShoppingData, saveCurrentUser } from "@/services/storageService";
import { hydrateShoppingData } from "@/store/shoppingSlice";
import { setCurrentUser } from "@/store/userSlice";
import type { User } from "@/types/user";

//Google configuration section
WebBrowser.maybeCompleteAuthSession();

const APP_SCHEME = "reactnativeshoppinglistapp";
const MISSING_CLIENT_ID = "missing-client-id.apps.googleusercontent.com";

function clientIdScheme(clientId: string) {
  return `com.googleusercontent.apps.${clientId.split(".")[0]}`;
}

function makeNativeRedirectUri(clientId: string) {
  return `${clientIdScheme(clientId)}:/oauthredirect`;
}

//Google profile section
interface GoogleProfile {
  id: string;
  name?: string;
  email: string;
  picture?: string;
}

//Initializing api section
async function fetchGoogleProfile(accessToken: string): Promise<GoogleProfile> {
  const response = await fetch("https://www.googleapis.com/userinfo/v2/me", {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!response.ok) {
    throw new Error("Google could not load your profile. Please try again.");
  }

  const profile = (await response.json()) as Partial<GoogleProfile>;
  if (typeof profile.id !== "string" || typeof profile.email !== "string") {
    throw new Error("Google returned an incomplete profile. Please try again.");
  }
  return profile as GoogleProfile;
}

function toUser(profile: GoogleProfile, accessToken: string): User {
  const fullName = profile.name?.trim() || profile.email.split("@")[0];
  const [name, ...surnameParts] = fullName.split(/\s+/);
  return {
    id: profile.id,
    name,
    surname: surnameParts.join(" "),
    email: profile.email,
    photo: profile.picture,
    accessToken,
  };
}

//Initializing both android and ios
export function GoogleSignInButton() {
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const clientIds = useMemo(
    () => ({
      android: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID ?? "",
      ios: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID ?? "",
      web: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ?? "",
    }),
    [],
  );
  const platformClientId =
    Platform.OS === "ios"
      ? clientIds.ios
      : Platform.OS === "android"
        ? clientIds.android
        : clientIds.web;
  const configured = platformClientId.length > 0;
  const requestConfig = useMemo(
    () => ({
      androidClientId: clientIds.android || MISSING_CLIENT_ID,
      iosClientId: clientIds.ios || MISSING_CLIENT_ID,
      webClientId: clientIds.web || MISSING_CLIENT_ID,
      scopes: ["openid", "profile", "email"],
      selectAccount: true,
    }),
    [clientIds],
  );
  const redirectOptions = useMemo(
    () => ({
      scheme: APP_SCHEME,
      native:
        Platform.OS === "ios"
          ? makeNativeRedirectUri(clientIds.ios || MISSING_CLIENT_ID)
          : Platform.OS === "android"
            ? makeNativeRedirectUri(clientIds.android || MISSING_CLIENT_ID)
            : undefined,
    }),
    [clientIds],
  );
  const [request, response, promptAsync] = Google.useAuthRequest(
    requestConfig,
    redirectOptions,
  );

  useEffect(() => {
    if (!response) return;
    if (response.type === "cancel" || response.type === "dismiss") {
      setErrorMessage("Google sign-in was canceled. You can try again.");
      setIsLoading(false);
      return;
    }
    //If an error is experience display this section
    if (response.type === "error") {
      setErrorMessage(
        response.error?.message ||
          response.params.error_description ||
          "Google sign-in failed. Please try again.",
      );
      setIsLoading(false);
      return;
    }
    if (response.type !== "success") return;

    const accessToken =
      response.authentication?.accessToken ?? response.params.access_token;
    // Google exchanges the authorization code asynchronously on native.

    if (!accessToken && response.params.code) return;
    if (!accessToken) {
      setErrorMessage(
        "Google did not return an access token. Please try again.",
      );
      setIsLoading(false);
      return;
    }

    let isActive = true;
    const finishSignIn = async () => {
      try {
        const profile = await fetchGoogleProfile(accessToken);
        const user = toUser(profile, accessToken);
        const shoppingData = await loadShoppingData(user.id);
        await saveCurrentUser(user);
        if (!isActive) return;
        dispatch(hydrateShoppingData(shoppingData));
        dispatch(setCurrentUser(user));
        router.replace("/(tabs)");
      } catch (error) {
        if (!isActive) return;
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Google sign-in failed. Please try again.",
        );
        setIsLoading(false);
      }
    };
    void finishSignIn();
    return () => {
      isActive = false;
    };
  }, [dispatch, response]);

  const startSignIn = async () => {
    setErrorMessage("");
    setIsLoading(true);
    try {
      await promptAsync();
    } catch {
      setErrorMessage("Could not open Google sign-in. Please try again.");
      setIsLoading(false);
    }
  };

  const disabled = !configured || !request || isLoading;
  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled, busy: isLoading }}
        disabled={disabled}
        onPress={startSignIn}
        style={({ pressed }) => [
          styles.button,
          disabled && styles.buttonDisabled,
          pressed && !disabled && styles.pressed,
        ]}
      >
        {isLoading ? (
          <ActivityIndicator color="#4285F4" />
        ) : (
          <>
            <Text style={styles.googleMark}>G</Text>
            <Text style={styles.buttonText}>Continue with Google</Text>
          </>
        )}
      </Pressable>
      {!configured ? (
        <Text accessibilityRole="alert" style={styles.message}>
          Google sign-in needs a client ID for this platform. Check your .env
          file.
        </Text>
      ) : errorMessage ? (
        <Text accessibilityRole="alert" style={styles.message}>
          {errorMessage}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 9 },
  button: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#E1E8F0",
    backgroundColor: "#FFFFFF",
  },
  buttonDisabled: { opacity: 0.6 },
  pressed: { opacity: 0.75 },
  googleMark: { color: "#4285F4", fontSize: 18, fontWeight: "800" },
  buttonText: { color: "#30343B", fontSize: 14, fontWeight: "600" },
  message: { color: "#B42318", fontSize: 12, textAlign: "center" },
});
