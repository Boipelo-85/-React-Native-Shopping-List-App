import { AppText as Text } from "@/components/AppText";
import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { ShoppingItemRow } from "@/components/ShoppingItemRow";
import type { ShoppingItem } from "@/types/shoppingItem";
import type { ShoppingList } from "@/types/shoppingList";

//Shopping list cards section
interface ShoppingListCardProps {
  list: ShoppingList;
  items: ShoppingItem[];
  onToggle: (id: string) => void;
  onOpenMenu: (item: ShoppingItem) => void;
  onAddItem: (listId: string) => void;
  onRemoveList?: () => void;
}

//Card items and list section
export function ShoppingListCard({
  list,
  items,
  onToggle,
  onOpenMenu,
  onAddItem,
  onRemoveList,
}: ShoppingListCardProps) {
  const [expanded, setExpanded] = useState(true);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${expanded ? "Collapse" : "Expand"} ${list.name} list`}
          accessibilityState={{ expanded }}
          onPress={() => setExpanded((value) => !value)}
          style={styles.headerContent}
        >
          <Text numberOfLines={1} style={styles.title}>
            {list.name}
          </Text>
          <Text style={styles.count}>{items.length}</Text>
          <View style={styles.spacer} />
          <SymbolView
            name={{
              ios: expanded ? "chevron.down" : "chevron.right",
              android: expanded ? "keyboard_arrow_down" : "chevron_right",
              web: expanded ? "keyboard_arrow_down" : "chevron_right",
            }}
            size={18}
            tintColor="#333940"
          />
        </Pressable>
        {onRemoveList ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Remove ${list.name} list and its items`}
            onPress={onRemoveList}
            hitSlop={8}
            style={styles.removeListButton}
          >
            <SymbolView
              name={{ ios: "trash", android: "delete", web: "delete" }}
              size={15}
              tintColor="#B42318"
            />
            <Text style={styles.removeListText}>Remove</Text>
          </Pressable>
        ) : null}
      </View>
      {expanded ? (
        <>
          {items.map((item) => (
            <ShoppingItemRow
              key={item.id}
              item={item}
              onToggle={onToggle}
              onOpenMenu={onOpenMenu}
            />
          ))}
          <Pressable
            accessibilityRole="button"
            onPress={() => onAddItem(list.id)}
            style={styles.addItem}
          >
            <Text style={styles.addItemText}>+ Add item</Text>
          </Pressable>
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: 14,
    paddingTop: 6,
    paddingBottom: 4,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
  },
  header: { minHeight: 40, flexDirection: "row", alignItems: "center", gap: 8 },
  headerContent: {
    minHeight: 40,
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  removeListButton: {
    minWidth: 78,
    height: 36,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    paddingHorizontal: 9,
    borderRadius: 10,
    backgroundColor: "#FCE9E7",
  },
  removeListText: { color: "#B42318", fontSize: 11, fontWeight: "700" },
  title: { maxWidth: "75%", color: "#353A40", fontSize: 15, fontWeight: "600" },
  count: {
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 7,
    backgroundColor: "#F0F1F0",
    color: "#8B9298",
    fontSize: 10,
  },
  spacer: { flex: 1 },
  addItem: {
    minHeight: 40,
    justifyContent: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 4,
  },
  addItemText: { color: "#8A9098", fontSize: 12 },
});
