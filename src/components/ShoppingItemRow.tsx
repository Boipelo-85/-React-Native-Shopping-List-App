import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SymbolView } from 'expo-symbols';
import type { ShoppingItem } from '@/types/shoppingItem';

interface ShoppingItemRowProps {
  item: ShoppingItem;
  onToggle: (id: string) => void;
  onOpenMenu: (item: ShoppingItem) => void;
}

function ShoppingItemRowComponent({ item, onToggle, onOpenMenu }: ShoppingItemRowProps) {
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityLabel={`Mark ${item.name} as ${item.purchased ? 'not purchased' : 'purchased'}`}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: item.purchased }}
        onPress={() => onToggle(item.id)}
        style={styles.itemPressable}>
        <View style={[styles.checkbox, item.purchased && styles.checked]}>
          {item.purchased ? <Text style={styles.check}>✓</Text> : null}
        </View>
        <Text numberOfLines={1} style={[styles.name, item.purchased && styles.purchased]}>{item.name}</Text>
        <Text style={[styles.quantity, item.purchased && styles.purchased]}>× {item.quantity}</Text>
      </Pressable>
      {item.purchased ? (
        <Pressable accessibilityLabel={`Options for ${item.name}`} accessibilityRole="button" onPress={() => onOpenMenu(item)} style={styles.menuButton}>
          <SymbolView name={{ ios: 'ellipsis', android: 'more_vert', web: 'more_vert' }} size={20} tintColor="#687078" />
        </Pressable>
      ) : null}
    </View>
  );
}

export const ShoppingItemRow = memo(ShoppingItemRowComponent);

const styles = StyleSheet.create({
  row: { minHeight: 48, flexDirection: 'row', alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#E8E9E8' },
  itemPressable: { minHeight: 48, flex: 1, flexDirection: 'row', alignItems: 'center', gap: 9 },
  checkbox: { width: 22, height: 22, borderRadius: 6, borderWidth: 1.5, borderColor: '#B9C0C4', alignItems: 'center', justifyContent: 'center' },
  checked: { borderColor: '#2588D9', backgroundColor: '#2588D9' },
  check: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  name: { flex: 1, color: '#40464B', fontSize: 14 },
  quantity: { color: '#858C92', fontSize: 13 },
  purchased: { color: '#9AA0A5', textDecorationLine: 'line-through' },
  menuButton: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
});
