import { AppText as Text } from "@/components/AppText";
import { Modal, Pressable, StyleSheet, View } from "react-native";

interface ItemMenuProps {
  visible: boolean;
  itemName: string;
  onClose: () => void;
  onEdit: () => void;
  onRemove: () => void;
}

export function ItemMenu({
  visible,
  itemName,
  onClose,
  onEdit,
  onRemove,
}: ItemMenuProps) {
  return (
    <Modal
      animationType="fade"
      transparent
      visible={visible}
      onRequestClose={onClose}
    >
      <Pressable
        accessibilityLabel="Close item options"
        onPress={onClose}
        style={styles.backdrop}
      >
        <View style={styles.menu}>
          <Text numberOfLines={1} style={styles.heading}>
            {itemName}
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={onEdit}
            style={styles.option}
          >
            <Text style={styles.optionText}>Edit</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={onRemove}
            style={styles.option}
          >
            <Text style={styles.removeText}>Remove</Text>
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 16,
    paddingBottom: 28,
    backgroundColor: "rgba(22, 28, 34, 0.28)",
  },
  menu: {
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    padding: 8,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
  },
  heading: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    color: "#858C92",
    fontSize: 13,
  },
  option: {
    minHeight: 48,
    justifyContent: "center",
    paddingHorizontal: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#ECEDEF",
  },
  optionText: { color: "#30363C", fontSize: 16, fontWeight: "600" },
  removeText: { color: "#B42318", fontSize: 16, fontWeight: "600" },
});
