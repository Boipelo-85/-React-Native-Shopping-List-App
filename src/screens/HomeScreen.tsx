import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';

import { AddItemForm } from '@/components/AddItemForm';
import { DeleteConfirmation } from '@/components/DeleteConfirmation';
import { EditItemModal } from '@/components/EditItemModal';
import { EmptyState } from '@/components/EmptyState';
import { FeedbackToast, type FeedbackKind } from '@/components/FeedbackToast';
import { ItemMenu } from '@/components/ItemMenu';
import { ShoppingItemRow } from '@/components/ShoppingItemRow';
import { useAppDispatch, useAppSelector } from '@/hooks/reduxHooks';
import { addItem, editItem, removeItem, toggleItem } from '@/store/shoppingSlice';
import type { ShoppingItem } from '@/types/shoppingItem';

interface Toast { id: number; message: string; kind: FeedbackKind }
interface HomeScreenProps { screenTitle?: string; showChores?: boolean }

const chores = [
  { id: 'laundry', name: 'Laundry', icon: '🧺', assignee: 'B' },
  { id: 'dog', name: 'Walk the dog', icon: '🐕', assignee: 'M' },
  { id: 'plants', name: 'Water the plants', icon: '🪴', assignee: 'T' },
];

export default function HomeScreen({ screenTitle = 'Home', showChores = true }: HomeScreenProps) {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.shopping.items);
  const [query, setQuery] = useState('');
  const [menuItem, setMenuItem] = useState<ShoppingItem | null>(null);
  const [editingItem, setEditingItem] = useState<ShoppingItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<ShoppingItem | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const nextToastId = useRef(0);

  const showToast = useCallback((message: string, kind: FeedbackKind = 'success') => {
    nextToastId.current += 1;
    setToast({ id: nextToastId.current, message, kind });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = toast.id;
    const timeout = setTimeout(() => setToast((active) => active?.id === id ? null : active), toast.kind === 'error' ? 4200 : 2600);
    return () => clearTimeout(timeout);
  }, [toast]);

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return normalized ? items.filter((item) => item.name.toLocaleLowerCase().includes(normalized)) : items;
  }, [items, query]);

  const add = useCallback((name: string, quantity: number) => {
    dispatch(addItem({ id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, name, quantity, purchased: false }));
    showToast('Item added');
  }, [dispatch, showToast]);

  const toggle = useCallback((id: string) => dispatch(toggleItem(id)), [dispatch]);
  const saveEdit = useCallback((changes: { name: string; quantity: number }) => {
    if (!editingItem) return;
    dispatch(editItem({ id: editingItem.id, ...changes }));
    setEditingItem(null);
    showToast('Item updated');
  }, [dispatch, editingItem, showToast]);
  const confirmRemove = useCallback(() => {
    if (!deletingItem) return;
    dispatch(removeItem(deletingItem.id));
    setDeletingItem(null);
    showToast('Item removed');
  }, [deletingItem, dispatch, showToast]);

  const choresCard = showChores && !query.trim() ? (
    <View style={styles.choresCard}>
      <View style={styles.listHeading}>
        <SymbolView name={{ ios: 'house', android: 'home', web: 'home' }} size={17} tintColor="#7B838C" />
        <Text style={styles.listTitle}>Chores</Text>
        <Text style={styles.countBadge}>{chores.length}</Text>
        <View style={styles.spacer} />
        <SymbolView name={{ ios: 'chevron.down', android: 'keyboard_arrow_down', web: 'keyboard_arrow_down' }} size={17} tintColor="#333940" />
      </View>
      {chores.map((chore, index) => <View key={chore.id} style={[styles.choreRow, index === chores.length - 1 && styles.lastRow]}>
        <View style={styles.checkbox} />
        <Text style={styles.choreIcon}>{chore.icon}</Text>
        <Text style={styles.choreName}>{chore.name}</Text>
        <View style={[styles.avatar, { backgroundColor: ['#C88962', '#758A72', '#827599'][index] }]}><Text style={styles.avatarText}>{chore.assignee}</Text></View>
      </View>)}
      <Pressable accessibilityRole="button" style={styles.choreAdd} onPress={() => showToast('Chores are a visual preview for now.', 'error')}>
        <Text style={styles.addItemText}>＋ Add item</Text>
      </Pressable>
    </View>
  ) : null;

  const listFooter = (
    <View>
      <View style={styles.addArea}><AddItemForm onAdd={add} onError={(message) => showToast(message, 'error')} /></View>
      {choresCard}
      {query.trim() && filteredItems.length === 0 ? <Text style={styles.noMatches}>No items match your search.</Text> : null}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.topBar}>
          <Text style={styles.screenTitle}>{screenTitle}</Text>
          <Pressable accessibilityRole="button" accessibilityLabel="Notifications" style={styles.notificationButton} onPress={() => showToast('You’re all caught up.')}>
            <SymbolView name={{ ios: 'bell', android: 'notifications_none', web: 'notifications_none' }} size={19} tintColor="#454C52" />
          </Pressable>
        </View>
        <View style={styles.searchBar}>
          <SymbolView name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }} size={18} tintColor="#8A9098" />
          <TextInput accessibilityLabel="Search shopping items" onChangeText={setQuery} placeholder="Search items" placeholderTextColor="#9BA1A6" returnKeyType="search" style={styles.searchInput} value={query} />
          {query ? <Pressable accessibilityRole="button" accessibilityLabel="Clear search" onPress={() => setQuery('')} style={styles.clearSearch}><Text style={styles.clearSearchText}>×</Text></Pressable> : null}
        </View>

        <FlatList
          contentContainerStyle={styles.listContent}
          data={filteredItems}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={query.trim() ? undefined : <EmptyState />}
          ListFooterComponent={listFooter}
          ListHeaderComponent={<View style={styles.cardHeading}>
            <SymbolView name={{ ios: 'basket', android: 'shopping_basket', web: 'shopping_basket' }} size={17} tintColor="#7B838C" />
            <Text style={styles.listTitle}>Groceries</Text>
            <Text style={styles.countBadge}>{items.length}</Text>
            <View style={styles.spacer} />
            <SymbolView name={{ ios: 'chevron.down', android: 'keyboard_arrow_down', web: 'keyboard_arrow_down' }} size={17} tintColor="#333940" />
          </View>}
          renderItem={({ item }) => <ShoppingItemRow item={item} onToggle={toggle} onOpenMenu={setMenuItem} />}
          showsVerticalScrollIndicator={false}
          style={styles.list}
        />
      </View>

      {toast ? <FeedbackToast kind={toast.kind} message={toast.message} onDismiss={() => setToast(null)} /> : null}
      <ItemMenu visible={menuItem !== null} itemName={menuItem?.name ?? ''} onClose={() => setMenuItem(null)} onEdit={() => { setEditingItem(menuItem); setMenuItem(null); }} onRemove={() => { setDeletingItem(menuItem); setMenuItem(null); }} />
      <EditItemModal item={editingItem} onCancel={() => setEditingItem(null)} onSave={saveEdit} />
      <DeleteConfirmation itemName={deletingItem?.name ?? null} onCancel={() => setDeletingItem(null)} onConfirm={confirmRemove} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F6F5F1' },
  container: { flex: 1, width: '100%', maxWidth: 720, alignSelf: 'center', paddingHorizontal: 14, paddingTop: 3 },
  topBar: { minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 5, marginBottom: 9 },
  screenTitle: { color: '#292E33', fontSize: 20, fontWeight: '700' },
  notificationButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 22, backgroundColor: '#FFFFFF', elevation: 2 },
  searchBar: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, marginBottom: 14, borderRadius: 16, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#ECEBE7' },
  searchInput: { flex: 1, minHeight: 44, paddingVertical: 0, color: '#292E33', fontSize: 14 },
  clearSearch: { width: 40, height: 44, justifyContent: 'center', alignItems: 'center' },
  clearSearchText: { color: '#747C83', fontSize: 24 },
  list: { flex: 1, overflow: 'visible', backgroundColor: '#FFFFFF', borderRadius: 24 },
  listContent: { paddingBottom: 12 },
  cardHeading: { minHeight: 42, flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 14, paddingTop: 8, borderTopLeftRadius: 24, borderTopRightRadius: 24, backgroundColor: '#FFFFFF' },
  listHeading: { minHeight: 36, flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 14 },
  listTitle: { color: '#353A40', fontSize: 15, fontWeight: '600' },
  countBadge: { paddingHorizontal: 5, paddingVertical: 1, borderRadius: 7, backgroundColor: '#F0F1F0', color: '#8B9298', fontSize: 10 },
  spacer: { flex: 1 },
  addArea: { paddingHorizontal: 14, paddingBottom: 8, borderBottomLeftRadius: 24, borderBottomRightRadius: 24, backgroundColor: '#FFFFFF', marginBottom: 12 },
  choresCard: { paddingTop: 9, paddingBottom: 8, paddingHorizontal: 14, borderRadius: 24, backgroundColor: '#FFFFFF' },
  choreRow: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#E8E9E8' },
  lastRow: { borderBottomWidth: 0 },
  checkbox: { width: 22, height: 22, borderRadius: 6, borderWidth: 1.5, borderColor: '#BEC3C5' },
  choreIcon: { fontSize: 14 },
  choreName: { flex: 1, color: '#41464B', fontSize: 14 },
  avatar: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  choreAdd: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start', paddingRight: 12 },
  addItemText: { color: '#8A9098', fontSize: 12 },
  noMatches: { paddingVertical: 16, color: '#8B9298', textAlign: 'center', fontSize: 13 },
});
