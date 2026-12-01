import AsyncStorage from '@react-native-async-storage/async-storage';

import { STORAGE_KEYS } from '@/constants/storageKeys';
import type { ShoppingItem } from '@/types/shoppingItem';

let pendingWrite: Promise<void> = Promise.resolve();

function migrateShoppingItem(value: unknown): ShoppingItem | null {
  if (typeof value !== 'object' || value === null) return null;
  const item = value as Partial<ShoppingItem> & { isCompleted?: unknown };
  const purchased = typeof item.purchased === 'boolean' ? item.purchased : item.isCompleted;
  if (
    typeof item.id !== 'string' ||
    typeof item.name !== 'string' ||
    typeof item.quantity !== 'number' ||
    !Number.isFinite(item.quantity) ||
    typeof purchased !== 'boolean'
  ) {
    return null;
  }

  return {
    id: item.id,
    name: item.name,
    quantity: item.quantity,
    purchased,
  };
}

export async function loadShoppingItems(): Promise<ShoppingItem[]> {
  const serializedItems = await AsyncStorage.getItem(STORAGE_KEYS.shoppingItems);
  if (!serializedItems) return [];

  const storedItems: unknown = JSON.parse(serializedItems);
  if (!Array.isArray(storedItems)) return [];
  return storedItems
    .map(migrateShoppingItem)
    .filter((item): item is ShoppingItem => item !== null);
}

export function saveShoppingItems(items: ShoppingItem[]): Promise<void> {
  const serializedItems = JSON.stringify(items);
  const nextWrite = pendingWrite
    .catch(() => undefined)
    .then(() => AsyncStorage.setItem(STORAGE_KEYS.shoppingItems, serializedItems));
  pendingWrite = nextWrite;
  return nextWrite;
}
