import { AppText as Text } from '@/components/AppText';
import { Link, router } from "expo-router";
import { useState } from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { LogoutConfirmation } from "@/components/LogoutConfirmation";
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHooks";
import { saveCurrentUser } from "@/services/storageService";
import { clearCurrentUser } from "@/store/userSlice";

export default function ProfileScreen() {
  const [confirmLogoutVisible, setConfirmLogoutVisible] = useState(false);
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.currentUser);
  const fullName = user ? `${user.name} ${user.surname}` : "Guest";

  const signOut = async () => {
    try {
      await saveCurrentUser(null);
    } catch (error) {
      console.warn("Could not clear the saved profile.", error);
    }
    dispatch(clearCurrentUser());
    router.replace("/login");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <Text style={styles.title}>Profile</Text>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            {user?.photo ? (
              <Image source={{ uri: user.photo }} style={styles.avatarImage} />
            ) : (
              <Text style={styles.avatarText}>
                {user?.name.charAt(0).toUpperCase() ?? "G"}
              </Text>
            )}
          </View>
          <Text style={styles.name}>{fullName}</Text>
          <Text style={styles.email}>
            {user?.email ?? "Sign in to see your account details."}
          </Text>
        </View>
        {user ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => setConfirmLogoutVisible(true)}
            style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          >
            <Text style={styles.buttonText}>Log out</Text>
          </Pressable>
        ) : (
          <Link href="/login" style={styles.loginLink}>
            Log in
          </Link>
        )}
      </View>
      <LogoutConfirmation
        visible={confirmLogoutVisible}
        onCancel={() => setConfirmLogoutVisible(false)}
        onConfirm={() => {
          setConfirmLogoutVisible(false);
          void signOut();
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F2F6FB",
  },
  content: {
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
    padding: 20,
  },
  title: {
    color: "#262A2E",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 18,
  },
  profileCard: {
    alignItems: "center",
    padding: 24,
    borderRadius: 24,
    backgroundColor: "#FFFFFF",
  },
  avatar: {
    width: 72,
    height: 72,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 36,
    backgroundColor: "#EAF4FC",
  },
  avatarText: {
    color: "#2588D9",
    fontSize: 26,
    fontWeight: "700",
  },
  avatarImage: { width: "100%", height: "100%", borderRadius: 36 },
  name: {
    color: "#262A2E",
    fontSize: 18,
    fontWeight: "700",
    marginTop: 14,
  },
  email: {
    color: "#7C858D",
    fontSize: 14,
    marginTop: 5,
  },
  button: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
  },
  buttonText: {
    color: "#B42318",
    fontSize: 14,
    fontWeight: "600",
  },
  loginLink: {
    alignSelf: "center",
    marginTop: 20,
    color: "#2588D9",
    fontSize: 15,
    fontWeight: "600",
  },
  pressed: {
    opacity: 0.7,
  },
});
