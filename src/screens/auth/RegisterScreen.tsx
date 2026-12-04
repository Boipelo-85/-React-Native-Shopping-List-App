import { AppText as Text } from '@/components/AppText';
import { AppTextInput as TextInput } from '@/components/AppText';
import { Link, router } from "expo-router";
import { useState, type ReactNode } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { GoogleSignInButton } from "@/components/GoogleSignInButton";

import { useAppDispatch } from "@/hooks/reduxHooks";
import {
  initializeShoppingDataForUser,
  saveCurrentUser,
} from "@/services/storageService";
import { clearShoppingData } from "@/store/shoppingSlice";
import { setCurrentUser } from "@/store/userSlice";
import { hashPassword } from "@/services/passwordService";

//Initaliazing field of the user
type FieldName = "name" | "surname" | "email" | "password" | "confirmPassword";
type FormErrors = Partial<Record<FieldName | "privacy", string>>;

//Props section variables
interface FieldProps {
  label: string;
  error?: string;
  children: ReactNode;
}
//Function field section
function Field({ label, error, children }: FieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      {children}
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

//Initializing the variavble needed in the registration form
export default function RegisterScreen() {
  const dispatch = useAppDispatch();
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [storageError, setStorageError] = useState("");
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const submit = () => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedSurname = surname.trim();
    const normalizedEmail = email.trim().toLowerCase();

    //Verifies the entered words or text
    if (!trimmedName) nextErrors.name = "Enter your name.";
    if (!trimmedSurname) nextErrors.surname = "Enter your surname.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (password.length < 8) nextErrors.password = "Use at least 8 characters.";
    if (confirmPassword !== password)
      nextErrors.confirmPassword = "Passwords do not match.";
    if (!agreedToPrivacy)
      nextErrors.privacy = "Please agree to the privacy policy.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const user = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      name: trimmedName,
      surname: trimmedSurname,
      email: normalizedEmail,
    };
    void hashPassword(password)
      .then((credentials) => ({ ...user, ...credentials }))
      .then(async (userWithCredentials) => {
        await initializeShoppingDataForUser(user.id);
        await saveCurrentUser(userWithCredentials);
        dispatch(clearShoppingData());
        dispatch(setCurrentUser(userWithCredentials));
        router.replace("/(tabs)");
      })
      .catch(() => setStorageError("Could not save your profile. Please try again."));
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
              <Text style={styles.title}>Sign up</Text>
              <Text style={styles.subtitle}>
                Create an account or log in to explore about our app.
              </Text>
            </View>

            <Field label="Name" error={errors.name}>
              <TextInput
                accessibilityLabel="Name"
                autoCapitalize="words"
                autoComplete="given-name"
                onFocus={() => setFocusedField("name")}
                onBlur={() => setFocusedField(null)}
                onChangeText={setName}
                placeholder="Enter your name"
                placeholderTextColor="#9299A5"
                returnKeyType="next"
                style={[styles.input, focusedField === "name" && styles.inputFocused]}
                value={name}
              />
            </Field>

            <Field label="Surname" error={errors.surname}>
              <TextInput
                accessibilityLabel="Surname"
                autoCapitalize="words"
                autoComplete="family-name"
                onFocus={() => setFocusedField("surname")}
                onBlur={() => setFocusedField(null)}
                onChangeText={setSurname}
                placeholder="Enter your surname"
                placeholderTextColor="#9299A5"
                returnKeyType="next"
                style={[styles.input, focusedField === "surname" && styles.inputFocused]}
                value={surname}
              />
            </Field>

            <Field label="Email" error={errors.email}>
              <TextInput
                accessibilityLabel="Email"
                autoCapitalize="none"
                autoComplete="email"
                keyboardType="email-address"
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
                onChangeText={setEmail}
                placeholder="Enter your email"
                placeholderTextColor="#9299A5"
                returnKeyType="next"
                style={[styles.input, focusedField === "email" && styles.inputFocused]}
                value={email}
              />
            </Field>

            <Field label="Password" error={errors.password}>
              <View style={styles.passwordContainer}>
                <TextInput
                  accessibilityLabel="Password"
                  autoCapitalize="none"
                  autoComplete="new-password"
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField(null)}
                  onChangeText={setPassword}
                  placeholder="Enter your password"
                  placeholderTextColor="#9299A5"
                  returnKeyType="next"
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
            </Field>

            <Field label="Confirm password" error={errors.confirmPassword}>
              <View style={styles.passwordContainer}>
                <TextInput
                  accessibilityLabel="Confirm password"
                  autoCapitalize="none"
                  autoComplete="new-password"
                  onFocus={() => setFocusedField("confirmPassword")}
                  onBlur={() => setFocusedField(null)}
                  onChangeText={setConfirmPassword}
                  placeholder="Re-enter your password"
                  placeholderTextColor="#9299A5"
                  returnKeyType="done"
                  secureTextEntry={!confirmPasswordVisible}
                  style={[styles.input, styles.passwordInput, focusedField === "confirmPassword" && styles.inputFocused]}
                  value={confirmPassword}
                />
                <Pressable
                  accessibilityLabel={
                    confirmPasswordVisible ? "Hide password" : "Show password"
                  }
                  accessibilityRole="button"
                  onPress={() =>
                    setConfirmPasswordVisible((visible) => !visible)
                  }
                  style={styles.visibilityButton}
                >
                  <Text style={styles.visibilityText}>
                    {confirmPasswordVisible ? "Hide" : "Show"}
                  </Text>
                </Pressable>
              </View>
            </Field>

            <Pressable
              accessibilityLabel="Agree to privacy policy"
              accessibilityRole="checkbox"
              accessibilityState={{ checked: agreedToPrivacy }}
              onPress={() => {
                setAgreedToPrivacy((agreed) => !agreed);
                setErrors((current) => ({ ...current, privacy: undefined }));
              }}
              style={styles.privacyRow}
            >
              <View
                style={[
                  styles.checkbox,
                  agreedToPrivacy && styles.checkboxChecked,
                ]}
              >
                {agreedToPrivacy ? (
                  <Text style={styles.checkmark}>✓</Text>
                ) : null}
              </View>
              <Text style={styles.privacyText}>
                I agree with privacy and policy
              </Text>
            </Pressable>
            {errors.privacy ? (
              <Text style={styles.errorText}>{errors.privacy}</Text>
            ) : null}
            {storageError ? (
              <Text style={styles.errorText}>{storageError}</Text>
            ) : null}

            <Pressable
              accessibilityRole="button"
              onPress={submit}
              style={({ pressed }) => [
                styles.submitButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.submitText}>Sign up</Text>
            </Pressable>

            <View style={styles.dividerRow}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>Or</Text>
              <View style={styles.divider} />
            </View>

            <GoogleSignInButton />

            <View style={styles.footer}>
              <Text style={styles.footerText}>Already have an account? </Text>
              <Link href="/login" replace style={styles.footerLink}>
                Log in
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
    paddingVertical: 18,
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    color: "#151A22",
    fontSize: 25,
    fontWeight: "700",
    marginBottom: 6,
  },
  subtitle: {
    maxWidth: 260,
    color: "#747D89",
    fontSize: 13,
    lineHeight: 18,
    textAlign: "center",
  },
  field: {
    marginBottom: 12,
    gap: 5,
  },
  label: {
    color: "#222831",
    fontSize: 13,
    fontWeight: "600",
  },
  input: {
    minHeight: 46,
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
  errorText: {
    color: "#B42318",
    fontSize: 12,
  },
  privacyRow: {
    minHeight: 32,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 1,
    marginBottom: 14,
  },
  checkbox: {
    width: 17,
    height: 17,
    borderWidth: 1,
    borderColor: "#A9B4C1",
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxChecked: {
    backgroundColor: "#2588D9",
    borderColor: "#2588D9",
  },
  checkmark: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
    lineHeight: 15,
  },
  privacyText: {
    color: "#77818D",
    fontSize: 12,
  },
  submitButton: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 24,
    backgroundColor: "#2588D9",
  },
  submitText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.75,
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginVertical: 16,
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
    marginTop: 22,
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
