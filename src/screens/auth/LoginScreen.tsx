import { AppText as Text } from '@/components/AppText';
import { AppTextInput as TextInput } from '@/components/AppText';
import { Link } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { GoogleSignInButton } from "@/components/GoogleSignInButton";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [message, setMessage] = useState("");
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const login = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setMessage("Enter a valid email address.");
      return;
    }
    if (!password) {
      setMessage("Enter your password.");
      return;
    }
    setMessage("Email and password sign-in is not connected yet.");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.keyboardAvoidingView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.card}>
            <View style={styles.header}>
              <Text style={styles.title}>Log in</Text>
              <Text style={styles.subtitle}>Login to access your account</Text>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                accessibilityLabel="Email"
                autoCapitalize="none"
                autoComplete="email"
                keyboardType="email-address"
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
                onChangeText={(value) => {
                  setEmail(value);
                  setMessage("");
                }}
                placeholder="Enter your email"
                placeholderTextColor="#9299A5"
                returnKeyType="next"
                style={[styles.input, focusedField === "email" && styles.inputFocused]}
                value={email}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.passwordContainer}>
                <TextInput
                  accessibilityLabel="Password"
                  autoCapitalize="none"
                  autoComplete="current-password"
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField(null)}
                  onChangeText={(value) => {
                    setPassword(value);
                    setMessage("");
                  }}
                  placeholder="Enter your password"
                  placeholderTextColor="#9299A5"
                  returnKeyType="done"
                  secureTextEntry={!passwordVisible}
                  style={[styles.input, styles.passwordInput, focusedField === "password" && styles.inputFocused]}
                  value={password}
                />
                <Pressable
                  accessibilityLabel={
                    passwordVisible ? "Hide password" : "Show password"
                  }
                  accessibilityRole="button"
                  onPress={() => setPasswordVisible((visible) => !visible)}
                  style={styles.visibilityButton}
                >
                  <Text style={styles.visibilityText}>
                    {passwordVisible ? "Hide" : "Show"}
                  </Text>
                </Pressable>
              </View>
            </View>

            <View style={styles.optionsRow}>
              <Pressable
                accessibilityRole="checkbox"
                accessibilityState={{ checked: rememberMe }}
                onPress={() => setRememberMe((checked) => !checked)}
                style={styles.rememberButton}
              >
                <View style={[styles.checkbox, rememberMe && styles.checkboxChecked]}>
                  {rememberMe ? <Text style={styles.checkmark}>✓</Text> : null}
                </View>
                <Text style={styles.rememberText}>Remember me</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: true }}
                disabled
                style={styles.forgotButton}
              >
                <Text style={styles.forgotText}>Forgot password?</Text>
              </Pressable>
            </View>

            <Pressable
              accessibilityRole="button"
              onPress={login}
              style={({ pressed }) => [
                styles.loginButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.loginText}>Log in</Text>
            </Pressable>

            {message ? <Text style={styles.message}>{message}</Text> : null}

            <View style={styles.dividerRow}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>Or</Text>
              <View style={styles.divider} />
            </View>

            <GoogleSignInButton />

            <View style={styles.footer}>
              <Text style={styles.footerText}>
                Don&apos;t have an account?{" "}
              </Text>
              <Link href="/register" replace style={styles.footerLink}>
                Sign up
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F2F6FB",
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
  },
  card: {
    width: "100%",
    maxWidth: 430,
    paddingHorizontal: 24,
    paddingVertical: 22,
  },
  header: {
    alignItems: "center",
    marginBottom: 30,
  },
  title: {
    color: "#151A22",
    fontSize: 25,
    fontWeight: "700",
    marginBottom: 6,
  },
  subtitle: {
    color: "#747D89",
    fontSize: 13,
  },
  field: {
    marginBottom: 14,
    gap: 6,
  },
  label: {
    color: "#222831",
    fontSize: 13,
    fontWeight: "600",
  },
  input: {
    minHeight: 48,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#E7EBF0",
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    color: "#20242B",
    fontSize: 14,
  },
  inputFocused: { borderColor: "#2588D9" },
  passwordContainer: {
    position: "relative",
    justifyContent: "center",
  },
  passwordInput: {
    paddingRight: 62,
  },
  visibilityButton: {
    position: "absolute",
    right: 12,
    minHeight: 40,
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  visibilityText: {
    color: "#7B8491",
    fontSize: 12,
    fontWeight: "600",
  },
  optionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: -6,
    marginBottom: 12,
  },
  rememberButton: {
    minHeight: 30,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  checkbox: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#B8C1CC",
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxChecked: {
    borderColor: "#2588D9",
    backgroundColor: "#2588D9",
  },
  checkmark: {
    color: "#FFFFFF",
    fontSize: 11,
    lineHeight: 14,
    fontWeight: "700",
  },
  rememberText: {
    color: "#707A87",
    fontSize: 12,
  },
  forgotButton: {
    minHeight: 30,
    justifyContent: "center",
    opacity: 0.6,
  },
  forgotText: {
    color: "#2588D9",
    fontSize: 12,
  },
  loginButton: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 24,
    backgroundColor: "#2588D9",
  },
  loginText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.75,
  },
  message: {
    color: "#B42318",
    fontSize: 12,
    marginTop: 8,
    textAlign: "center",
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginVertical: 18,
  },
  divider: {
    height: 1,
    flex: 1,
    backgroundColor: "#DDE3EA",
  },
  dividerText: {
    color: "#7C8590",
    fontSize: 12,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 82,
  },
  footerText: {
    color: "#707A87",
    fontSize: 12,
  },
  footerLink: {
    color: "#2588D9",
    fontSize: 12,
    fontWeight: "600",
  },
});
