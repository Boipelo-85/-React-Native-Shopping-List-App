import { AppText as Text } from '@/components/AppText';
import { AppTextInput as TextInput } from '@/components/AppText';
import { useEffect, useState } from "react";
import { Modal, Pressable, StyleSheet, View } from "react-native";

import { QuantityInput } from "@/components/QuantityInput";
import { ShoppingInput } from "@/components/ShoppingInput";
import type { ShoppingItem } from "@/types/shoppingItem";

//Edit section props
interface EditItemModalProps {
  item: ShoppingItem | null;
  onCancel: () => void;
  onSave: (changes: { name: string; description: string; quantity: number }) => void;
}
//Initializing variables section
export function EditItemModal({ item, onCancel, onSave }: EditItemModalProps) {
  const [name, setName] = useState(item?.name ?? "");
  const [description, setDescription] = useState(item?.description ?? "");
  const [quantity, setQuantity] = useState(item?.quantity ?? 1);
  const [validationError, setValidationError] = useState("");

  useEffect(() => {
    setName(item?.name ?? "");
    setDescription(item?.description ?? "");
    setQuantity(item?.quantity ?? 1);
    setValidationError("");
  }, [item]);

  //Validation section
  const save = () => {
    const trimmedName = name.trim();
    const trimmedDescription = description.trim();
    if (!item) return;
    if (!trimmedName) {
      setValidationError("Enter an item name before saving.");
      return;
    }
    if (!trimmedDescription) {
      setValidationError("Enter a description.");
      return;
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
      setValidationError("Quantity must be at least 1.");
      return;
    }
    onSave({ name: trimmedName, description: trimmedDescription, quantity });
  };

  return (
    <Modal
      animationType="fade"
      onRequestClose={onCancel}
      transparent
      visible={item !== null}
    >
      <View style={styles.backdrop}>
        <View style={styles.dialog}>
          <Text style={styles.title}>Edit item</Text>
          <ShoppingInput
            accessibilityLabel="Edit item name"
            autoCapitalize="sentences"
            onChangeText={(value) => {
              setName(value);
              if (value.trim()) setValidationError("");
            }}
            placeholder="Item name"
            value={name}
          />
          <TextInput
            accessibilityLabel="Edit item description"
            multiline
            onChangeText={setDescription}
            placeholder="Description or content"
            placeholderTextColor="#9299A5"
            style={[styles.input, styles.descriptionInput]}
            value={description}
          />
          {validationError ? (
            <Text style={styles.errorText}>{validationError}</Text>
          ) : null}
          <View style={styles.quantityRow}>
            <Text style={styles.label}>Quantity</Text>
            <QuantityInput
              value={quantity}
              onChange={(value) => {
                setQuantity(value);
                setValidationError("");
              }}
            />
          </View>
          {/* Toast section to comfirm */}
          <View style={styles.actions}>
            <Pressable
              accessibilityRole="button"
              onPress={onCancel}
              style={styles.secondaryButton}
            >
              <Text style={styles.secondaryText}>Cancel</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={save}
              style={styles.primaryButton}
            >
              <Text style={styles.primaryText}>Save changes</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "rgba(17, 24, 39, 0.45)",
  },
  dialog: {
    gap: 18,
    padding: 20,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
  },
  title: {
    color: "#20242B",
    fontSize: 20,
    fontWeight: "700",
  },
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
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  label: {
    color: "#20242B",
    fontSize: 15,
    fontWeight: "600",
  },
  errorText: {
    color: "#B42318",
    fontSize: 13,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 2,
  },
  primaryButton: {
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: "#2588D9",
  },
  primaryText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  secondaryButton: {
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: 14,
  },
  secondaryText: {
    color: "#4B5563",
    fontWeight: "600",
  },
});
