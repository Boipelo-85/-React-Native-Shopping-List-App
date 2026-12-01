import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { QuantityInput } from '@/components/QuantityInput';
import { ShoppingInput } from '@/components/ShoppingInput';

interface AddItemFormProps {
  onAdd: (name: string, quantity: number) => void;
  onError: (message: string) => void;
}

export function AddItemForm({ onAdd, onError }: AddItemFormProps) {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState(1);

  const submit = () => {
    const trimmed = name.trim();
    if (!trimmed) return onError('Please enter an item name.');
    if (!Number.isInteger(quantity) || quantity < 1) return onError('Quantity must be at least 1.');
    onAdd(trimmed, quantity);
    setName('');
    setQuantity(1);
  };

  return (
    <View style={styles.container}>
      <View style={styles.fields}>
        <ShoppingInput
          accessibilityLabel="New shopping item name"
          autoCapitalize="sentences"
          onChangeText={setName}
          onSubmitEditing={submit}
          placeholder="Add an item"
          value={name}
        />
        <QuantityInput value={quantity} onChange={setQuantity} />
      </View>
      <Pressable accessibilityRole="button" onPress={submit} style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}>
        <Text style={styles.addText}>Add</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 10, paddingTop: 10, paddingBottom: 8 },
  fields: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  addButton: { minHeight: 46, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: '#2588D9' },
  addText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  pressed: { opacity: 0.7 },
});
