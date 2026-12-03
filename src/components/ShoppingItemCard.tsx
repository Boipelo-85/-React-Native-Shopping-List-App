import { AppText as Text } from '@/components/AppText';
import { Pressable, StyleSheet, View } from "react-native";

import type { ShoppingItem } from "@/types/shoppingItem";

//Shopping card proprs section
interface ShoppingItemCardProps {
  item: ShoppingItem;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
}
//Shopiing cards section
export function ShoppingItemCard({
  item,
  onToggle,
  onEdit,
  onDelete,
}: ShoppingItemCardProps) {
  return (
    <View style={styles.card}>
      <Pressable
        accessibilityLabel={`Mark ${item.name} as ${item.purchased ? "not purchased" : "purchased"}`}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: item.purchased }}
        onPress={onToggle}
        style={styles.itemButton}
      >
        <View
          style={[styles.checkbox, item.purchased && styles.checkboxChecked]}
        >
          {item.purchased && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <View style={styles.itemText}>
          <Text
            style={[styles.name, item.purchased && styles.completedName]}
            numberOfLines={1}
          >
            {item.name}
          </Text>
          <Text style={styles.quantity}>Quantity: {item.quantity}</Text>
        </View>
      </Pressable>

      <Pressable
        accessibilityLabel={`Edit ${item.name}`}
        accessibilityRole="button"
        onPress={onEdit}
        style={({ pressed }) => [
          styles.actionButton,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.actionText}>Edit</Text>
      </Pressable>
      <Pressable
        accessibilityLabel={`Delete ${item.name}`}
        accessibilityRole="button"
        onPress={onDelete}
        style={({ pressed }) => [
          styles.actionButton,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.deleteText}>Delete</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 76,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  itemButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    minWidth: 0,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: "#8A9099",
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxChecked: {
    backgroundColor: "#2588D9",
    borderColor: "#2588D9",
  },
  checkmark: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  itemText: {
    flex: 1,
    minWidth: 0,
    gap: 4,
  },
  name: {
    color: "#20242B",
    fontSize: 16,
    fontWeight: "600",
  },
  completedName: {
    color: "#7B818A",
    textDecorationLine: "line-through",
  },
  quantity: {
    color: "#6B7280",
    fontSize: 13,
  },
  actionButton: {
    minHeight: 40,
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  actionText: {
    color: "#2588D9",
    fontWeight: "600",
  },
  deleteText: {
    color: "#B42318",
    fontWeight: "600",
  },
  pressed: {
    opacity: 0.6,
  },
});
