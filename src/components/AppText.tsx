import { CormorantGaramond_400Regular } from "@expo-google-fonts/cormorant-garamond/400Regular";
import { CormorantGaramond_500Medium } from "@expo-google-fonts/cormorant-garamond/500Medium";
import { CormorantGaramond_600SemiBold } from "@expo-google-fonts/cormorant-garamond/600SemiBold";
import { CormorantGaramond_700Bold } from "@expo-google-fonts/cormorant-garamond/700Bold";
import {
    Text as NativeText,
    StyleSheet,
    TextInput,
    type TextInputProps,
    type TextProps,
    type TextStyle,
} from "react-native";

//Text used at the projct initialization
export const cormorantFonts = {
  CormorantGaramond_400Regular,
  CormorantGaramond_500Medium,
  CormorantGaramond_600SemiBold,
  CormorantGaramond_700Bold,
};

function fontFamilyForWeight(weight: TextStyle["fontWeight"]): string {
  const normalizedWeight = String(weight ?? "400");
  if (normalizedWeight === "bold" || Number(normalizedWeight) >= 700)
    return "CormorantGaramond_700Bold";
  if (Number(normalizedWeight) >= 600) return "CormorantGaramond_600SemiBold";
  if (Number(normalizedWeight) >= 500) return "CormorantGaramond_500Medium";
  return "CormorantGaramond_400Regular";
}

export function AppText({ style, ...props }: TextProps) {
  const resolved = StyleSheet.flatten(style);
  const fontFamily =
    resolved?.fontFamily ?? fontFamilyForWeight(resolved?.fontWeight);
  return <NativeText {...props} style={[{ fontFamily }, style]} />;
}

export function AppTextInput({ style, ...props }: TextInputProps) {
  const resolved = StyleSheet.flatten(style);
  const fontFamily =
    resolved?.fontFamily ?? fontFamilyForWeight(resolved?.fontWeight);
  return <TextInput {...props} style={[{ fontFamily }, style]} />;
}
