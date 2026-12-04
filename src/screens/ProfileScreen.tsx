import { AppText as Text, AppTextInput as TextInput } from '@/components/AppText';
import { Link, router } from "expo-router";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { LogoutConfirmation } from "@/components/LogoutConfirmation";
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHooks";
import { hashPassword, verifyPassword } from "@/services/passwordService";
import { saveCurrentUser } from "@/services/storageService";
import { clearCurrentUser, updateCurrentUser } from "@/store/userSlice";

type ProfileField = "name" | "surname" | "currentPassword" | "newPassword" | "confirmPassword";
type Errors = Partial<Record<ProfileField, string>>;

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return <View style={styles.field}>
    <Text style={styles.label}>{label}</Text>{children}
    {error ? <Text style={styles.error}>{error}</Text> : null}
  </View>;
}

const namePattern = /^[\p{L}]+(?:[ '\u2019-][\p{L}]+)*$/u;
function nameError(value: string, label: string) {
  const trimmed = value.trim();
  if (!trimmed) return `${label} is required.`;
  if (trimmed.length < 2 || trimmed.length > 30 || !namePattern.test(trimmed)) {
    return "Use 2–30 letters; spaces, hyphens and apostrophes are allowed.";
  }
  return undefined;
}

export default function ProfileScreen() {
  const [confirmLogoutVisible, setConfirmLogoutVisible] = useState(false);
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");
  const [messageIsError, setMessageIsError] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [detailsExpanded, setDetailsExpanded] = useState(false);
  const [passwordExpanded, setPasswordExpanded] = useState(false);
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.currentUser);

  useEffect(() => {
    setName(user?.name ?? "");
    setSurname(user?.surname ?? "");
  }, [user?.id, user?.name, user?.surname]);

  const profileErrors = useMemo(() => ({
    name: nameError(name, "Name"),
    surname: nameError(surname, "Surname"),
  }), [name, surname]);
  const hasProfileChanges = !!user && (name.trim() !== user.name || surname.trim() !== user.surname);
  const profileValid = !profileErrors.name && !profileErrors.surname;

  const updateName = (field: "name" | "surname", value: string) => {
    if (field === "name") setName(value); else setSurname(value);
    setErrors((previous) => ({ ...previous, [field]: nameError(value, field === "name" ? "Name" : "Surname") }));
    setMessage("");
  };

  const saveProfile = async () => {
    if (!user) return;
    const nextErrors = { name: nameError(name, "Name"), surname: nameError(surname, "Surname") };
    setErrors((previous) => ({ ...previous, ...nextErrors }));
    if (nextErrors.name || nextErrors.surname || !hasProfileChanges) return;
    setSavingProfile(true);
    try {
      const updatedUser = { ...user, name: name.trim(), surname: surname.trim() };
      await saveCurrentUser(updatedUser);
      dispatch(updateCurrentUser({ name: updatedUser.name, surname: updatedUser.surname }));
      setMessage("Profile updated"); setMessageIsError(false);
    } catch {
      setMessage("Could not update your profile. Please try again."); setMessageIsError(true);
    } finally { setSavingProfile(false); }
  };

  const changePassword = async () => {
    if (!user) return;
    const nextErrors: Errors = {};
    if (!currentPassword) nextErrors.currentPassword = "Enter your current password.";
    if (newPassword.length < 8) nextErrors.newPassword = "Use at least 8 characters.";
    if (currentPassword && newPassword && currentPassword === newPassword) nextErrors.newPassword = "Choose a password different from your current one.";
    if (confirmPassword !== newPassword) nextErrors.confirmPassword = "Passwords do not match.";
    setErrors((previous) => ({ ...previous, currentPassword: nextErrors.currentPassword, newPassword: nextErrors.newPassword, confirmPassword: nextErrors.confirmPassword }));
    if (Object.values(nextErrors).some(Boolean)) return;
    if (!user.passwordSalt || !user.passwordHash) {
      setMessage("Password changes are unavailable because this account has no saved password credential."); setMessageIsError(true); return;
    }
    setSavingPassword(true);
    try {
      const matches = await verifyPassword(currentPassword, user.passwordSalt, user.passwordHash);
      if (!matches) {
        setErrors((previous) => ({ ...previous, currentPassword: "Current password is incorrect" }));
        return;
      }
      const credentials = await hashPassword(newPassword);
      const updatedUser = { ...user, ...credentials };
      await saveCurrentUser(updatedUser);
      dispatch(updateCurrentUser(credentials));
      setCurrentPassword(""); setNewPassword(""); setConfirmPassword("");
      setErrors((previous) => ({ ...previous, currentPassword: undefined, newPassword: undefined, confirmPassword: undefined }));
      setMessage("Password changed"); setMessageIsError(false);
    } catch {
      setMessage("Could not change your password. Please try again."); setMessageIsError(true);
    } finally { setSavingPassword(false); }
  };

  const signOut = async () => {
    try { await saveCurrentUser(null); }
    catch (error) { console.warn("Could not clear the saved profile.", error); }
    dispatch(clearCurrentUser()); router.replace("/login");
  };

  return <SafeAreaView style={styles.safeArea}>
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.flex}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Profile</Text>
        {user ? <>
          <View style={styles.profileCard}>
            <View style={styles.avatar}>{user.photo ? <Image source={{ uri: user.photo }} style={styles.avatarImage} /> : <Text style={styles.avatarText}>{`${user.name.trim().charAt(0)}${user.surname.trim().charAt(0)}`.toUpperCase() || "G"}</Text>}</View>
            <Text style={styles.name}>{user.name} {user.surname}</Text>
            <Text style={styles.email}>{user.email}</Text>
          </View>
          <View style={styles.card}>
            <Pressable accessibilityRole="button" accessibilityState={{ expanded: detailsExpanded }} onPress={() => setDetailsExpanded((expanded) => !expanded)} style={styles.cardHeader}>
              <Text style={styles.sectionTitle}>Personal details</Text><Text style={styles.chevron}>{detailsExpanded ? "⌄" : "›"}</Text>
            </Pressable>
            {detailsExpanded ? <>
            <Field label="Name" error={errors.name ?? profileErrors.name}><TextInput accessibilityLabel="Name" autoCapitalize="words" onChangeText={(value) => updateName("name", value)} style={styles.input} value={name} /></Field>
            <Field label="Surname" error={errors.surname ?? profileErrors.surname}><TextInput accessibilityLabel="Surname" autoCapitalize="words" onChangeText={(value) => updateName("surname", value)} style={styles.input} value={surname} /></Field>
            <Field label="Email"><TextInput accessibilityLabel="Email" editable={false} selectTextOnFocus={false} style={[styles.input, styles.disabledInput]} value={user.email} /><Text style={styles.note}>Email cannot be changed</Text></Field>
            <Pressable accessibilityRole="button" disabled={!hasProfileChanges || !profileValid || savingProfile} onPress={() => void saveProfile()} style={({ pressed }) => [styles.primaryButton, (!hasProfileChanges || !profileValid || savingProfile) && styles.disabledButton, pressed && styles.pressed]}><Text style={styles.primaryButtonText}>{savingProfile ? "Saving…" : "Save Changes"}</Text></Pressable>
            </> : null}
          </View>
          <View style={styles.card}>
            <Pressable accessibilityRole="button" accessibilityState={{ expanded: passwordExpanded }} onPress={() => setPasswordExpanded((expanded) => !expanded)} style={styles.cardHeader}>
              <Text style={styles.sectionTitle}>Change Password</Text><Text style={styles.chevron}>{passwordExpanded ? "⌄" : "›"}</Text>
            </Pressable>
            {passwordExpanded ? <>
            <Field label="Current password" error={errors.currentPassword}><TextInput accessibilityLabel="Current password" autoCapitalize="none" autoComplete="current-password" onChangeText={(value) => { setCurrentPassword(value); setErrors((previous) => ({ ...previous, currentPassword: undefined })); }} secureTextEntry style={styles.input} value={currentPassword} /></Field>
            <Field label="New password" error={errors.newPassword}><TextInput accessibilityLabel="New password" autoCapitalize="none" autoComplete="new-password" onChangeText={(value) => { setNewPassword(value); setErrors((previous) => ({ ...previous, newPassword: value.length >= 8 ? undefined : "Use at least 8 characters." })); }} secureTextEntry style={styles.input} value={newPassword} /></Field>
            <Field label="Confirm new password" error={errors.confirmPassword}><TextInput accessibilityLabel="Confirm new password" autoCapitalize="none" autoComplete="new-password" onChangeText={(value) => { setConfirmPassword(value); setErrors((previous) => ({ ...previous, confirmPassword: value === newPassword ? undefined : "Passwords do not match." })); }} secureTextEntry style={styles.input} value={confirmPassword} /></Field>
            <Pressable accessibilityRole="button" disabled={savingPassword} onPress={() => void changePassword()} style={({ pressed }) => [styles.secondaryButton, savingPassword && styles.disabledButton, pressed && styles.pressed]}><Text style={styles.secondaryButtonText}>{savingPassword ? "Updating…" : "Change Password"}</Text></Pressable>
            </> : null}
          </View>
          {message ? <Text accessibilityRole="alert" style={[styles.message, messageIsError && styles.error]}>{message}</Text> : null}
          <Pressable accessibilityRole="button" onPress={() => setConfirmLogoutVisible(true)} style={({ pressed }) => [styles.logoutButton, pressed && styles.pressed]}><Text style={styles.logoutText}>Log out</Text></Pressable>
        </> : <Link href="/login" style={styles.loginLink}>Log in</Link>}
      </ScrollView>
    </KeyboardAvoidingView>
    <LogoutConfirmation visible={confirmLogoutVisible} onCancel={() => setConfirmLogoutVisible(false)} onConfirm={() => { setConfirmLogoutVisible(false); void signOut(); }} />
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F2F6FB" }, flex: { flex: 1 },
  content: { width: "100%", maxWidth: 600, alignSelf: "center", padding: 20, paddingBottom: 36 },
  title: { color: "#262A2E", fontSize: 22, fontWeight: "700", marginBottom: 16 },
  profileCard: { alignItems: "center", padding: 20, borderRadius: 22, backgroundColor: "#FFFFFF", marginBottom: 14 },
  avatar: { width: 64, height: 64, alignItems: "center", justifyContent: "center", borderRadius: 32, backgroundColor: "#EAF4FC", overflow: "hidden" },
  avatarText: { color: "#2588D9", fontSize: 24, fontWeight: "700" }, avatarImage: { width: "100%", height: "100%" },
  name: { color: "#262A2E", fontSize: 18, fontWeight: "700", marginTop: 10 }, email: { color: "#7C858D", fontSize: 14, marginTop: 4 },
  card: { padding: 18, borderRadius: 20, backgroundColor: "#FFFFFF", marginBottom: 14 },
  cardHeader: { minHeight: 28, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  sectionTitle: { color: "#262A2E", fontSize: 17, fontWeight: "700" },
  chevron: { color: "#707A87", fontSize: 23, lineHeight: 25, fontWeight: "400" },
  field: { marginBottom: 13 }, label: { color: "#454D56", fontSize: 13, fontWeight: "600", marginBottom: 6 },
  input: { minHeight: 46, borderWidth: 1, borderColor: "#DDE3EA", borderRadius: 12, paddingHorizontal: 13, color: "#262A2E", backgroundColor: "#FFFFFF", fontSize: 15 },
  disabledInput: { color: "#7C858D", backgroundColor: "#F1F3F5" }, note: { color: "#7C858D", fontSize: 12, marginTop: 5 },
  error: { color: "#B42318", fontSize: 12, marginTop: 5 },
  primaryButton: { minHeight: 48, alignItems: "center", justifyContent: "center", borderRadius: 14, backgroundColor: "#2588D9", marginTop: 3 },
  primaryButtonText: { color: "#FFFFFF", fontSize: 14, fontWeight: "700" },
  secondaryButton: { minHeight: 48, alignItems: "center", justifyContent: "center", borderRadius: 14, backgroundColor: "#EAF4FC", marginTop: 3 },
  secondaryButtonText: { color: "#1874BB", fontSize: 14, fontWeight: "700" }, disabledButton: { opacity: 0.45 },
  logoutButton: { minHeight: 48, alignItems: "center", justifyContent: "center", borderRadius: 14, backgroundColor: "#FFFFFF", marginTop: 2 },
  logoutText: { color: "#B42318", fontSize: 14, fontWeight: "600" }, pressed: { opacity: 0.7 },
  message: { color: "#18794E", textAlign: "center", fontSize: 13, marginVertical: 8 }, loginLink: { alignSelf: "center", marginTop: 20, color: "#2588D9", fontSize: 15, fontWeight: "600" },
});
