import { SymbolView } from "expo-symbols";
import { StyleSheet, Text, View } from "react-native";

//Empty state section
export function EmptyState() {
  return (
    <View style={styles.container}>
      <SymbolView
        name={{ ios: "cart", android: "shopping_cart", web: "shopping_cart" }}
        size={36}
        tintColor="#2667E8"
      />
      <Text style={styles.title}>No lists yet</Text>
      <Text style={styles.message}>
        Create a list such as Groceries, then add items to it.
      </Text>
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
});
