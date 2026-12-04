import { AppText as Text } from "@/components/AppText";
import { SymbolView } from "expo-symbols";
import { Pressable, StyleSheet, View } from "react-native";

//Empty state section
export function EmptyState({ onAddItem }: { onAddItem: () => void }) {
  return (
    <View style={styles.container}>
      <SymbolView
        name={{ ios: "cart", android: "shopping_cart", web: "shopping_cart" }}
        size={36}
        tintColor="#2588D9"
      />
      <Text style={styles.title}>No items yet</Text>
      <Text style={styles.message}>Add your first item to get started.</Text>
      <Pressable
        accessibilityRole="button"
        onPress={onAddItem}
        style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
      >
        <Text style={styles.addButtonText}>+ Add item</Text>
      </Pressable>
    </View>
  );
}

//Styling section
const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 48,
    gap: 8,
  },
  title: {
    color: "#20242B",
    fontSize: 18,
    fontWeight: "700",
  },
  message: {
    color: "#6B7280",
    fontSize: 14,
    textAlign: "center",
  },
  addButton: {
    minHeight: 44,
    minWidth: 140,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    paddingHorizontal: 18,
    borderRadius: 12,
    backgroundColor: "#2588D9",
  },
  addButtonText: { color: "#FFFFFF", fontSize: 14, fontWeight: "700" },
  pressed: { opacity: 0.75 },
});
