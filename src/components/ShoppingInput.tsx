import { AppTextInput as TextInput } from '@/components/AppText';
import { useState } from "react";
import { StyleSheet, type TextInputProps } from "react-native";

type ShoppingInputProps = Omit<TextInputProps, "style">;

export function ShoppingInput(props: ShoppingInputProps) {
  const [focused, setFocused] = useState(false);
  const { onFocus, onBlur, ...inputProps } = props;
  return (
    <TextInput
      {...inputProps}
      accessibilityLabel={props.accessibilityLabel ?? "Shopping item name"}
      onFocus={(event) => {
        setFocused(true);
        onFocus?.(event);
      }}
      onBlur={(event) => {
        setFocused(false);
        onBlur?.(event);
      }}
      returnKeyType={props.returnKeyType ?? "done"}
      style={[styles.input, focused && styles.inputFocused]}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    minHeight: 48,
    flex: 1,
    borderWidth: 1,
    borderColor: "#D3DCE7",
    borderRadius: 12,
    paddingHorizontal: 14,
    color: "#20242B",
    backgroundColor: "#FFFFFF",
    fontSize: 16,
  },
  inputFocused: { borderColor: "#2588D9" },
});
