import { AppText as Text } from "@/components/AppText";
import type { ShoppingItem } from "@/types/shoppingItem";
import { SymbolView } from "expo-symbols";
import { memo } from "react";
import { Pressable, StyleSheet, View } from "react-native";

interface ShoppingItemRowProps {
  item: ShoppingItem;
  onToggle: (id: string) => void;
  onOpenMenu: (item: ShoppingItem) => void;
}

function ShoppingItemRowComponent({
  item,
  onToggle,
  onOpenMenu,
}: ShoppingItemRowProps) {
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityLabel={`Mark ${item.name} as ${item.purchased ? "not purchased" : "purchased"}`}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: item.purchased }}
        onPress={() => onToggle(item.id)}
        style={styles.itemPressable}
      >
        <View style={[styles.checkbox, item.purchased && styles.checked]}>
          {item.purchased ? <Text style={styles.check}>✓</Text> : null}
        </View>
        <View style={styles.itemDetails}>
          <Text
            numberOfLines={1}
            style={[styles.name, item.purchased && styles.purchased]}
          >
            {item.name}
          </Text>
          <Text numberOfLines={1} style={styles.description}>
            {item.description}
          </Text>
        </View>
        <Text style={[styles.quantity, item.purchased && styles.purchased]}>
          × {item.quantity}
        </Text>
      </Pressable>
      <Pressable
        accessibilityLabel={`Options for ${item.name}`}
        accessibilityRole="button"
        onPress={() => onOpenMenu(item)}
        style={styles.menuButton}
      >
        <SymbolView
          name={{ ios: "ellipsis", android: "more_vert", web: "more_vert" }}
          size={20}
          tintColor="#687078"
        />
      </Pressable>
    </View>
  );
}

export const ShoppingItemRow = memo(ShoppingItemRowComponent);

const styles = StyleSheet.create({
  row: {
    minHeight: 64,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E8E9E8",
  },
  itemPressable: {
    minHeight: 64,
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: "#B9C0C4",
    alignItems: "center",
    justifyContent: "center",
  },
  checked: { borderColor: "#2588D9", backgroundColor: "#2588D9" },
  check: { color: "#FFFFFF", fontSize: 13, fontWeight: "700" },
  itemDetails: { flex: 1, minWidth: 0, gap: 2 },
  name: { color: "#40464B", fontSize: 14, fontWeight: "600" },
  description: { color: "#777F85", fontSize: 12 },
  quantity: { color: "#858C92", fontSize: 13 },
  purchased: { color: "#9AA0A5", textDecorationLine: "line-through" },
  menuButton: {
    width: 48,
    height: 64,
    alignItems: "center",
    justifyContent: "center",
  },
});
