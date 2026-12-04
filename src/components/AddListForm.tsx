import { AppText as Text } from "@/components/AppText";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { ShoppingInput } from "@/components/ShoppingInput";

//Add liost form section
interface AddListFormProps {
  onCreate: (name: string) => void;
}

//Form for the add list system section
export function AddListForm({ onCreate }: AddListFormProps) {
  const [name, setName] = useState("");

  //Submit function section
  const submit = () => {
    const trimmedName = name.trim();
    if (!trimmedName) return;
    onCreate(trimmedName);
    setName("");
  };

  return (
    <View style={styles.container}>
      <ShoppingInput
        accessibilityLabel="New shopping list name"
        autoCapitalize="words"
        onChangeText={setName}
        onSubmitEditing={submit}
        placeholder="List name, such as Groceries"
        value={name}
      />
      <Pressable
        accessibilityRole="button"
        onPress={submit}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonText}>Create list</Text>
      </Pressable>
    </View>
  );
}

//Styling for the list form
const styles = StyleSheet.create({
  container: { gap: 10 },
  button: {
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "#2588D9",
  },
  buttonText: { color: "#FFFFFF", fontSize: 14, fontWeight: "700" },
  pressed: { opacity: 0.7 },
});
