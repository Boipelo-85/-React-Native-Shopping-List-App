import { AppText as Text } from "@/components/AppText";
import { Modal, Pressable, StyleSheet, View } from "react-native";

//Delete interface section
interface DeleteConfirmationProps {
  itemName: string | null;
  onCancel: () => void;
  onConfirm: () => void;
}

//Confirm section (confirm and cancel)
export function DeleteConfirmation({
  itemName,
  onCancel,
  onConfirm,
}: DeleteConfirmationProps) {
  return (
    <Modal
      animationType="fade"
      onRequestClose={onCancel}
      transparent
      visible={itemName !== null}
    >
      <View style={styles.backdrop}>
        <View style={styles.dialog}>
          <Text style={styles.title}>Remove this item?</Text>
          <Text style={styles.message}>
            {itemName ? `Remove “${itemName}” from your shopping list?` : ""}
          </Text>
          <View style={styles.actions}>
            <Pressable
              accessibilityRole="button"
              onPress={onCancel}
              style={styles.cancelButton}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={onConfirm}
              style={styles.deleteButton}
            >
              <Text style={styles.deleteText}>Remove</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

//Styling section
const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "rgba(17, 24, 39, 0.45)",
  },
  dialog: {
    gap: 14,
    padding: 20,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
  },
  title: {
    color: "#20242B",
    fontSize: 20,
    fontWeight: "700",
  },
  message: {
    color: "#4B5563",
    fontSize: 15,
    lineHeight: 22,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 4,
  },
  cancelButton: {
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: 12,
  },
  cancelText: {
    color: "#4B5563",
    fontWeight: "600",
  },
  deleteButton: {
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: "#B42318",
  },
  deleteText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
});
