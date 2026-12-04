import { AppText as Text } from '@/components/AppText';
import { AppTextInput as TextInput } from '@/components/AppText';
import { SymbolView } from "expo-symbols";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FlatList, Modal, Pressable, ScrollView, StyleSheet, type TextStyle, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AddItemForm } from "@/components/AddItemForm";
import { AddListForm } from "@/components/AddListForm";
import { DeleteConfirmation } from "@/components/DeleteConfirmation";
import { DeleteListConfirmation } from "@/components/DeleteListConfirmation";
import { EditItemModal } from "@/components/EditItemModal";
import { EmptyState } from "@/components/EmptyState";
import { FeedbackToast, type FeedbackKind } from "@/components/FeedbackToast";
import { ItemMenu } from "@/components/ItemMenu";
import { ShoppingListCard } from "@/components/ShoppingListCard";
import { useAppDispatch, useAppSelector } from "@/hooks/reduxHooks";
import {
    addItem,
    addList,
    editItem,
    removeItem,
    removeList,
    toggleItem,
} from "@/store/shoppingSlice";
import type { ShoppingItem } from "@/types/shoppingItem";
import type { ShoppingList } from "@/types/shoppingList";

interface Toast {
  id: number;
  message: string;
  kind: FeedbackKind;
}

interface HomeScreenProps {
  screenTitle?: string;
  manageLists?: boolean;
}

export default function HomeScreen({
  screenTitle = "Home",
  manageLists = false,
}: HomeScreenProps) {
  const dispatch = useAppDispatch();
  const listsById = useAppSelector((state) => state.shopping.lists);
  const itemsById = useAppSelector((state) => state.shopping.items);
  const currentUser = useAppSelector((state) => state.user.currentUser);
  const lists = useMemo(() => Object.values(listsById), [listsById]);
  const allItems = useMemo(() => Object.values(itemsById), [itemsById]);
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [showListForm, setShowListForm] = useState(false);
  const [isAddItemOpen, setIsAddItemOpen] = useState(false);
  const [selectedListId, setSelectedListId] = useState<string | undefined>();
  const [menuItem, setMenuItem] = useState<ShoppingItem | null>(null);
  const [editingItem, setEditingItem] = useState<ShoppingItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<ShoppingItem | null>(null);
  const [deletingList, setDeletingList] = useState<ShoppingList | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const nextToastId = useRef(0);

  const showToast = useCallback(
    (message: string, kind: FeedbackKind = "success") => {
      nextToastId.current += 1;
      setToast({ id: nextToastId.current, message, kind });
    },
    [],
  );

  useEffect(() => {
    if (!toast) return;
    const id = toast.id;
    const timeout = setTimeout(
      () => setToast((active) => (active?.id === id ? null : active)),
      toast.kind === "error" ? 4200 : 2600,
    );
    return () => clearTimeout(timeout);
  }, [toast]);

  const createList = useCallback(
    (name: string) => {
      const existing = Object.values(listsById).find(
        (list) => list.name.toLocaleLowerCase() === name.toLocaleLowerCase(),
      );
      if (existing) {
        showToast("A list with that name already exists.", "error");
        return existing.id;
      }
      const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      dispatch(addList({ id, name }));
      showToast("List created");
      return id;
    },
    [dispatch, listsById, showToast],
  );

  const visibleLists = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return lists
      .map((list) => {
        const listItems = allItems.filter((item) => item.listId === list.id);
        const nameMatches = list.name.toLocaleLowerCase().includes(normalized);
        const matchingItems =
          normalized && !nameMatches
            ? listItems.filter((item) =>
                `${item.name} ${item.description}`
                  .toLocaleLowerCase()
                  .includes(normalized),
              )
            : listItems;
        return { list, items: matchingItems, nameMatches };
      })
      .filter(
        ({ items, nameMatches }) =>
          !normalized || nameMatches || items.length > 0,
      );
  }, [allItems, lists, query]);

  const add = useCallback(
    (item: {
      listId: string;
      name: string;
      description: string;
      quantity: number;
    }) => {
      dispatch(
        addItem({
          id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
          ...item,
          purchased: false,
        }),
      );
      setIsAddItemOpen(false);
      showToast("Item added");
    },
    [dispatch, showToast],
  );

  const openAddItem = useCallback((listId?: string) => {
    setSelectedListId(listId);
    setIsAddItemOpen(true);
  }, []);

  const toggle = useCallback(
    (id: string) => dispatch(toggleItem(id)),
    [dispatch],
  );

  const saveEdit = useCallback(
    (changes: { name: string; description: string; quantity: number }) => {
      if (!editingItem) return;
      dispatch(editItem({ id: editingItem.id, ...changes }));
      setEditingItem(null);
      showToast("Item updated");
    },
    [dispatch, editingItem, showToast],
  );

  const confirmRemove = useCallback(() => {
    if (!deletingItem) return;
    dispatch(removeItem(deletingItem.id));
    setDeletingItem(null);
    showToast("Item removed");
  }, [deletingItem, dispatch, showToast]);

  const confirmRemoveList = useCallback(() => {
    if (!deletingList) return;
    dispatch(removeList(deletingList.id));
    setDeletingList(null);
    showToast("List and its items removed");
  }, [deletingList, dispatch, showToast]);

  const listHeader = manageLists ? (
    <View style={styles.listManagement}>
      {showListForm ? (
        <AddListForm
          onCreate={(name) => {
            createList(name);
            setShowListForm(false);
          }}
        />
      ) : null}
      <Pressable
        accessibilityRole="button"
        onPress={() => setShowListForm((showing) => !showing)}
        style={styles.addListButton}
      >
        <Text style={styles.addListButtonText}>
          {showListForm ? "Cancel" : "+ Add list"}
        </Text>
      </Pressable>
    </View>
  ) : null;

  const listFooter = (
    <View style={styles.footer}>
      {query.trim() && visibleLists.length === 0 ? (
        <Text style={styles.noMatches}>
          No lists or items match your search.
        </Text>
      ) : null}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.container}>
        <View style={styles.topBar}>
          <Text style={styles.screenTitle}>{screenTitle}</Text>
          {screenTitle === "Home" && currentUser ? (
            <Text style={styles.greeting}>Hello, {currentUser.name} {currentUser.surname}</Text>
          ) : null}
        </View>
        <View style={[styles.searchBar, searchFocused && styles.searchBarFocused]}>
          <SymbolView
            name={{ ios: "magnifyingglass", android: "search", web: "search" }}
            size={18}
            tintColor="#8A9098"
          />
          <TextInput
            accessibilityLabel="Search lists and items"
            onChangeText={setQuery}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            placeholder="Search lists and items"
            placeholderTextColor="#9BA1A6"
            returnKeyType="search"
            style={[
              styles.searchInput,
              { outlineStyle: "none" } as unknown as TextStyle,
            ]}
            value={query}
          />
          {query ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              onPress={() => setQuery("")}
              style={styles.clearSearch}
            >
              <Text style={styles.clearSearchText}>×</Text>
            </Pressable>
          ) : null}
        </View>

        <FlatList
          contentContainerStyle={styles.listContent}
          data={visibleLists}
          keyExtractor={({ list }) => list.id}
          ListEmptyComponent={query.trim() ? undefined : <EmptyState onAddItem={() => openAddItem()} />}
          ListFooterComponent={listFooter}
          ListHeaderComponent={listHeader ?? undefined}
          renderItem={({ item }) => (
            <ShoppingListCard
              list={item.list}
              items={item.items}
              onToggle={toggle}
              onOpenMenu={setMenuItem}
              onAddItem={openAddItem}
              onRemoveList={manageLists ? () => setDeletingList(item.list) : undefined}
            />
          )}
          showsVerticalScrollIndicator={false}
          style={styles.list}
        />
      </View>

      {toast ? (
        <FeedbackToast
          kind={toast.kind}
          message={toast.message}
          onDismiss={() => setToast(null)}
        />
      ) : null}

      <Modal
        animationType="fade"
        onRequestClose={() => setIsAddItemOpen(false)}
        transparent
        visible={isAddItemOpen}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add an item</Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Close add item form"
                onPress={() => setIsAddItemOpen(false)}
                style={styles.closeButton}
              >
                <Text style={styles.closeText}>×</Text>
              </Pressable>
            </View>
            {isAddItemOpen ? (
              <ScrollView
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
              >
                <AddItemForm
                  key={selectedListId ?? "no-list"}
                  lists={lists}
                  initialListId={selectedListId}
                  onAdd={add}
                  onCreateList={createList}
                  onError={(message) => showToast(message, "error")}
                />
              </ScrollView>
            ) : null}
          </View>
        </View>
      </Modal>

      <ItemMenu
        visible={menuItem !== null}
        itemName={menuItem?.name ?? ""}
        onClose={() => setMenuItem(null)}
        onEdit={() => {
          setEditingItem(menuItem);
          setMenuItem(null);
        }}
        onRemove={() => {
          setDeletingItem(menuItem);
          setMenuItem(null);
        }}
      />
      <EditItemModal
        item={editingItem}
        onCancel={() => setEditingItem(null)}
        onSave={saveEdit}
      />
      <DeleteConfirmation
        itemName={deletingItem?.name ?? null}
        onCancel={() => setDeletingItem(null)}
        onConfirm={confirmRemove}
      />
      <DeleteListConfirmation
        listName={deletingList?.name ?? null}
        itemCount={deletingList ? allItems.filter((item) => item.listId === deletingList.id).length : 0}
        onCancel={() => setDeletingList(null)}
        onConfirm={confirmRemoveList}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F2F6FB" },
  container: {
    flex: 1,
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    paddingHorizontal: 14,
    paddingTop: 3,
  },
  topBar: {
    minHeight: 48,
    justifyContent: "center",
    paddingHorizontal: 5,
    marginBottom: 9,
  },
  screenTitle: { color: "#292E33", fontSize: 20, fontWeight: "700" },
  greeting: { color: "#707A87", fontSize: 13, marginTop: 1 },
  searchBar: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    marginBottom: 14,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E1E8F0",
  },
  searchBarFocused: { borderColor: "#2588D9" },
  searchInput: {
    flex: 1,
    minHeight: 44,
    paddingVertical: 0,
    color: "#292E33",
    fontSize: 14,
  },
  clearSearch: {
    width: 40,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
  },
  clearSearchText: { color: "#747C83", fontSize: 24 },
  list: { flex: 1, overflow: "visible" },
  listContent: { gap: 12, paddingBottom: 16 },
  listManagement: {
    gap: 10,
    padding: 14,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
  },
  addListButton: {
    minHeight: 42,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#DDE2E5",
    borderRadius: 12,
  },
  addListButtonText: { color: "#2588D9", fontSize: 14, fontWeight: "700" },
  footer: { gap: 12 },
  noMatches: {
    paddingVertical: 16,
    color: "#8B9298",
    textAlign: "center",
    fontSize: 13,
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: "center",
    padding: 18,
    backgroundColor: "rgba(17, 24, 39, 0.42)",
  },
  modal: {
    width: "100%",
    maxWidth: 520,
    maxHeight: "90%",
    alignSelf: "center",
    padding: 18,
    borderRadius: 22,
    backgroundColor: "#F2F6FB",
  },
  modalHeader: {
    minHeight: 38,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  modalTitle: { color: "#292E33", fontSize: 18, fontWeight: "700" },
  closeButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  closeText: { color: "#687078", fontSize: 28 },
});
