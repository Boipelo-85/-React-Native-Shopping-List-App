import { useEffect, useRef, useState } from 'react';
import { Link } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DeleteConfirmation } from '@/components/DeleteConfirmation';
import { EditItemModal } from '@/components/EditItemModal';
import { EmptyState } from '@/components/EmptyState';
import { FeedbackToast, type FeedbackKind } from '@/components/FeedbackToast';
import { QuantityInput } from '@/components/QuantityInput';
import { ShoppingInput } from '@/components/ShoppingInput';
import { ShoppingItemCard } from '@/components/ShoppingItemCard';
import { useAppDispatch, useAppSelector } from '@/hooks/reduxHooks';
import {
  addShoppingItem,
  removeShoppingItem,
  toggleShoppingItem,
  updateShoppingItem,
} from '@/store/shoppingSlice';
import type { ShoppingItem } from '@/types/shoppingItem';

interface ToastState {
  id: number;
  message: string;
  kind: FeedbackKind;
}

export default function ShoppingListScreen() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.shopping.items);
  const [newItemName, setNewItemName] = useState('');
  const [newItemQuantity, setNewItemQuantity] = useState(1);
  const [editingItem, setEditingItem] = useState<ShoppingItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<ShoppingItem | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const nextToastId = useRef(0);

  const showToast = (message: string, kind: FeedbackKind = 'success') => {
    nextToastId.current += 1;
    setToast({ id: nextToastId.current, message, kind });
  };

  useEffect(() => {
    if (!toast) return;

    const toastId = toast.id;
    const timeout = setTimeout(
      () => setToast((current) => (current?.id === toastId ? null : current)),
      toast.kind === 'error' ? 4200 : 2800,
    );
    return () => clearTimeout(timeout);
  }, [toast]);

  const addItem = () => {
    const name = newItemName.trim();
    if (!name) {
      showToast('Please enter an item name.', 'error');
      return;
    }
    if (!Number.isInteger(newItemQuantity) || newItemQuantity < 1) {
      showToast('Quantity must be at least 1.', 'error');
      return;
    }

    dispatch(
      addShoppingItem({
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        name,
        quantity: newItemQuantity,
        isCompleted: false,
      }),
    );
    setNewItemName('');
    setNewItemQuantity(1);
    showToast(`${name} added to your list.`);
  };

  const saveEdit = (changes: { name: string; quantity: number }) => {
    if (!editingItem) return;
    dispatch(updateShoppingItem({ id: editingItem.id, changes }));
    setEditingItem(null);
    showToast(`${changes.name} updated.`);
  };

  const confirmDelete = () => {
    if (!deletingItem) return;
    const deletedName = deletingItem.name;
    dispatch(removeShoppingItem(deletingItem.id));
    setDeletingItem(null);
    showToast(`${deletedName} removed from your list.`);
  };

  const remainingCount = items.filter((item) => !item.isCompleted).length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <Text style={styles.eyebrow}>YOUR LIST</Text>
            <Link href="/register" style={styles.registerLink}>
              Sign up
            </Link>
          </View>
          <Text style={styles.title}>Shopping list</Text>
          <Text style={styles.subtitle}>
            {items.length === 0
              ? 'Keep everything you need in one place.'
              : `${remainingCount} ${remainingCount === 1 ? 'item' : 'items'} left to get`}
          </Text>
        </View>

        <View style={styles.addCard}>
          <Text style={styles.sectionTitle}>Add an item</Text>
          <View style={styles.inputRow}>
            <ShoppingInput
              autoCapitalize="sentences"
              onChangeText={setNewItemName}
              onSubmitEditing={addItem}
              placeholder="What do you need?"
              value={newItemName}
            />
            <QuantityInput value={newItemQuantity} onChange={setNewItemQuantity} />
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={addItem}
            style={({ pressed }) => [
              styles.addButton,
              pressed && styles.pressed,
            ]}>
            <Text style={styles.addButtonText}>Add to list</Text>
          </Pressable>
        </View>

        <View style={styles.listHeader}>
          <Text style={styles.sectionTitle}>Items</Text>
          <Text style={styles.itemCount}>{items.length}</Text>
        </View>

        <FlatList
          contentContainerStyle={items.length === 0 ? styles.emptyList : styles.list}
          data={items}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={<EmptyState />}
          renderItem={({ item }) => (
            <ShoppingItemCard
              item={item}
              onDelete={() => setDeletingItem(item)}
              onEdit={() => setEditingItem(item)}
              onToggle={() => dispatch(toggleShoppingItem(item.id))}
            />
          )}
          showsVerticalScrollIndicator={false}
        />
      </View>

      {toast ? (
        <FeedbackToast
          kind={toast.kind}
          message={toast.message}
          onDismiss={() => setToast(null)}
        />
      ) : null}
      <EditItemModal item={editingItem} onCancel={() => setEditingItem(null)} onSave={saveEdit} />
      <DeleteConfirmation
        itemName={deletingItem?.name ?? null}
        onCancel={() => setDeletingItem(null)}
        onConfirm={confirmDelete}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F6F7F9',
  },
  container: {
    flex: 1,
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  header: {
    marginBottom: 20,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eyebrow: {
    color: '#2667E8',
    fontSize: 12,
    letterSpacing: 1.2,
    fontWeight: '700',
  },
  registerLink: {
    color: '#2667E8',
    fontSize: 13,
    fontWeight: '600',
  },
  title: {
    color: '#20242B',
    fontSize: 30,
    lineHeight: 38,
    fontWeight: '800',
    marginTop: 4,
  },
  subtitle: {
    color: '#6B7280',
    fontSize: 15,
    marginTop: 4,
  },
  addCard: {
    gap: 12,
    padding: 16,
    marginBottom: 22,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  sectionTitle: {
    color: '#20242B',
    fontSize: 17,
    fontWeight: '700',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  addButton: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#2667E8',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.7,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  itemCount: {
    minWidth: 24,
    paddingHorizontal: 7,
    paddingVertical: 3,
    overflow: 'hidden',
    borderRadius: 20,
    backgroundColor: '#E7EDFC',
    color: '#2667E8',
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '700',
  },
  list: {
    gap: 10,
    paddingBottom: 16,
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
  },
});
