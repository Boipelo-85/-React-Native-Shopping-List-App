import {
    AppText as Text,
    AppTextInput as TextInput,
} from "@/components/AppText";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";

import { QuantityInput } from "@/components/QuantityInput";
import { ShoppingInput } from "@/components/ShoppingInput";
import type { ShoppingList } from "@/types/shoppingList";

//Add Item prop section.
interface AddItemFormProps {
  lists: ShoppingList[];
  initialListId?: string;
  onAdd: (item: {
    listId: string;
    name: string;
    description: string;
    quantity: number;
  }) => void;
  onCreateList: (name: string) => string;
  onError: (message: string) => void;
}

//Adding an item form section
export function AddItemForm({
  lists,
  initialListId,
  onAdd,
  onCreateList,
  onError,
}: AddItemFormProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [selectedListId, setSelectedListId] = useState(
    initialListId ?? lists[0]?.id ?? "",
  );
  const [showNewList, setShowNewList] = useState(lists.length === 0);
  const [newListName, setNewListName] = useState("");

  const createList = () => {
    const trimmedName = newListName.trim();
    if (!trimmedName) return onError("Enter a name for the list.");
    const existingList = lists.find(
      (list) =>
        list.name.toLocaleLowerCase() === trimmedName.toLocaleLowerCase(),
    );
    const listId = existingList?.id ?? onCreateList(trimmedName);
    setSelectedListId(listId);
    setNewListName("");
    setShowNewList(false);
  };

  const submit = () => {
    const trimmedName = name.trim();
    const trimmedDescription = description.trim();
    if (!trimmedName) return onError("Enter a title or item name.");
    if (!trimmedDescription) return onError("Enter a description.");
    if (!Number.isInteger(quantity) || quantity < 1)
      return onError("Quantity must be at least 1.");
    if (!selectedListId) return onError("Choose a list or create a new one.");

    onAdd({
      listId: selectedListId,
      name: trimmedName,
      description: trimmedDescription,
      quantity,
    });
    setName("");
    setDescription("");
    setQuantity(1);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionLabel}>Add to list</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listChoices}
      >
        {lists.map((list) => (
          <Pressable
            key={list.id}
            accessibilityRole="radio"
            accessibilityState={{ selected: selectedListId === list.id }}
            onPress={() => setSelectedListId(list.id)}
            style={[
              styles.listChoice,
              selectedListId === list.id && styles.listChoiceSelected,
            ]}
          >
            <Text
              style={[
                styles.listChoiceText,
                selectedListId === list.id && styles.listChoiceTextSelected,
              ]}
            >
              {list.name}
            </Text>
          </Pressable>
        ))}
        <Pressable
          onPress={() => setShowNewList((visible) => !visible)}
          style={styles.newListChoice}
        >
          <Text style={styles.newListText}>+ New list</Text>
        </Pressable>
      </ScrollView>
      {showNewList ? (
        <View style={styles.newListRow}>
          <ShoppingInput
            accessibilityLabel="New list name"
            autoCapitalize="words"
            onChangeText={setNewListName}
            onSubmitEditing={createList}
            placeholder="List name, such as Groceries"
            value={newListName}
          />
          <Pressable
            accessibilityRole="button"
            onPress={createList}
            style={styles.createListButton}
          >
            <Text style={styles.createListText}>Create</Text>
          </Pressable>
        </View>
      ) : null}
      <ShoppingInput
        accessibilityLabel="New shopping item title or name"
        autoCapitalize="sentences"
        onChangeText={setName}
        placeholder="Title or item name"
        value={name}
      />
      <TextInput
        accessibilityLabel="New shopping item description"
        multiline
        onChangeText={setDescription}
        placeholder="Description or content"
        placeholderTextColor="#9299A5"
        style={[styles.input, styles.descriptionInput]}
        value={description}
      />
      <View style={styles.quantityField}>
        <Text style={styles.sectionLabel}>Quantity</Text>
        <QuantityInput value={quantity} onChange={setQuantity} />
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={submit}
        style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
      >
        <Text style={styles.addText}>Add item</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 10, paddingVertical: 8 },
  sectionLabel: { color: "#5B6269", fontSize: 13, fontWeight: "600" },
  listChoices: { gap: 8, paddingVertical: 2 },
  listChoice: {
    minHeight: 38,
    justifyContent: "center",
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#D9DDE0",
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
  },
  listChoiceSelected: { borderColor: "#2588D9", backgroundColor: "#EAF4FC" },
  listChoiceText: { color: "#596168", fontSize: 13 },
  listChoiceTextSelected: { color: "#176CAF", fontWeight: "700" },
  newListChoice: {
    minHeight: 38,
    justifyContent: "center",
    paddingHorizontal: 10,
  },
  newListText: { color: "#2588D9", fontSize: 13, fontWeight: "600" },
  newListRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  createListButton: {
    minHeight: 42,
    justifyContent: "center",
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: "#EAF4FC",
  },
  createListText: { color: "#176CAF", fontSize: 13, fontWeight: "700" },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: "#D3DCE7",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: "#20242B",
    backgroundColor: "#FFFFFF",
    fontSize: 16,
  },
  descriptionInput: { minHeight: 72, textAlignVertical: "top" },
  quantityField: { gap: 6 },
  addButton: {
    minHeight: 46,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2588D9",
  },
  addText: { color: "#FFFFFF", fontWeight: "700", fontSize: 15 },
  pressed: { opacity: 0.7 },
});
