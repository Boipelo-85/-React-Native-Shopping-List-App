import { AppText as Text } from '@/components/AppText';
import { Pressable, StyleSheet, View } from "react-native";

//Quantity section
interface QuantityInputProps {
  value: number;
  onChange: (quantity: number) => void;
}

export function QuantityInput({ value, onChange }: QuantityInputProps) {
  return (
    <View style={styles.container}>
      <Pressable
        accessibilityLabel="Decrease quantity"
        accessibilityRole="button"
        disabled={value <= 1}
        onPress={() => onChange(Math.max(1, value - 1))}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonText}>−</Text>
      </Pressable>
      <Text accessibilityLabel={`Quantity ${value}`} style={styles.value}>
        {value}
      </Text>
      <Pressable
        accessibilityLabel="Increase quantity"
        accessibilityRole="button"
        onPress={() => onChange(value + 1)}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonText}>+</Text>
      </Pressable>
    </View>
  );
}

//Styling section
const styles = StyleSheet.create({
  container: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D3DCE7",
    borderRadius: 12,
    overflow: "hidden",
  },
  button: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F0F1F3",
  },
  buttonText: {
    color: "#20242B",
    fontSize: 22,
    fontWeight: "600",
  },
  value: {
    minWidth: 40,
    textAlign: "center",
    color: "#20242B",
    fontSize: 16,
    fontWeight: "600",
  },
  pressed: {
    opacity: 0.65,
  },
});
