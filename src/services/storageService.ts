import AsyncStorage from "@react-native-async-storage/async-storage";

import {
    getShoppingItemsStorageKey,
    STORAGE_KEYS,
} from "@/constants/storageKeys";
import type { ShoppingState } from "@/store/shoppingSlice";
import type { ShoppingItem } from "@/types/shoppingItem";
import type { ShoppingList } from "@/types/shoppingList";
import type { User } from "@/types/user";

//Declarinf the write system section
let pendingWrite: Promise<void> = Promise.resolve();

//Initializing the record section variables
function setRecordValue<T>(record: Record<string, T>, key: string, value: T) {
  Object.defineProperty(record, key, {
    value,
    enumerable: true,
    configurable: true,
    writable: true,
  });
}

function migrateList(value: unknown): ShoppingList | null {
  if (typeof value !== "object" || value === null) return null;
  const list = value as Partial<ShoppingList>;
  if (typeof list.id !== "string" || typeof list.name !== "string") return null;
  return { id: list.id, name: list.name };
}

function migrateItem(
  value: unknown,
):
  | (Omit<ShoppingItem, "listId"> & { listId?: string; category?: string })
  | null {
  if (typeof value !== "object" || value === null) return null;
  const item = value as Partial<ShoppingItem> & {
    isCompleted?: unknown;
    category?: unknown;
  };

  const purchased =
    typeof item.purchased === "boolean" ? item.purchased : item.isCompleted;
  if (
    typeof item.id !== "string" ||
    typeof item.name !== "string" ||
    (item.description !== undefined && typeof item.description !== "string") ||
    typeof item.quantity !== "number" ||
    !Number.isFinite(item.quantity) ||
    (item.listId !== undefined && typeof item.listId !== "string") ||
    (item.category !== undefined && typeof item.category !== "string") ||
    typeof purchased !== "boolean"
  )
    return null;

  return {
    id: item.id,
    listId: item.listId,
    name: item.name,
    description: item.description ?? "",
    quantity: item.quantity,
    category: typeof item.category === "string" ? item.category : undefined,
    purchased,
  };
}

//Storing the data services
function toShoppingData(value: unknown): ShoppingState {
  const lists: Record<string, ShoppingList> = {};
  const items: Record<string, ShoppingItem> = {};
  let rawLists: unknown[] = [];
  let rawItems: unknown[];

  if (Array.isArray(value)) {
    rawItems = value;
  } else if (typeof value === "object" && value !== null) {
    const data = value as { lists?: unknown; items?: unknown };
    if (data.items && typeof data.items === "object") {
      rawItems = Array.isArray(data.items)
        ? data.items
        : Object.values(data.items);
      rawLists =
        data.lists && typeof data.lists === "object"
          ? Array.isArray(data.lists)
            ? data.lists
            : Object.values(data.lists)
          : [];
    } else {
      rawItems = Object.values(value);
    }
  } else {
    return { lists, items };
  }

  for (const rawList of rawLists) {
    const list = migrateList(rawList);
    if (list) setRecordValue(lists, list.id, list);
  }

  for (const rawItem of rawItems) {
    const item = migrateItem(rawItem);
    if (!item) continue;

    let listId = item.listId;
    if (!listId || !lists[listId]) {
      const listName = item.category?.trim() || "Groceries";
      let list = Object.values(lists).find(
        (candidate) =>
          candidate.name.toLocaleLowerCase() === listName.toLocaleLowerCase(),
      );
      if (!list) {
        list = {
          id: `legacy-${encodeURIComponent(listName.toLocaleLowerCase())}`,
          name: listName,
        };
        setRecordValue(lists, list.id, list);
      }
      listId = list.id;
    }

    setRecordValue(items, item.id, {
      id: item.id,
      listId,
      name: item.name,
      description: item.description,
      quantity: item.quantity,
      purchased: item.purchased,
    });
  }

  return { lists, items };
}

//Storage section using async function
export async function loadShoppingData(userId: string): Promise<ShoppingState> {
  const userDataKey = getShoppingItemsStorageKey(userId);
  const serializedData =
    (await AsyncStorage.getItem(userDataKey)) ??
    (await AsyncStorage.getItem(STORAGE_KEYS.legacyShoppingItems));
  if (!serializedData) return { lists: {}, items: {} };

  //Initializing the data to the shopping data section
  const data = toShoppingData(JSON.parse(serializedData));
  if ((await AsyncStorage.getItem(userDataKey)) === null) {
    await saveShoppingData(userId, data);
    await AsyncStorage.removeItem(STORAGE_KEYS.legacyShoppingItems);
  }
  return data;
}

//Declaring and save shopping data section
export function saveShoppingData(
  userId: string,
  data: ShoppingState,
): Promise<void> {
  const serializedData = JSON.stringify(data);
  const nextWrite = pendingWrite
    .catch(() => undefined)
    .then(() =>
      AsyncStorage.setItem(getShoppingItemsStorageKey(userId), serializedData),
    );
  pendingWrite = nextWrite;
  return nextWrite;
}

export async function initializeShoppingDataForUser(
  userId: string,
): Promise<void> {
  await saveShoppingData(userId, { lists: {}, items: {} });
  await AsyncStorage.removeItem(STORAGE_KEYS.legacyShoppingItems);
}

export async function loadCurrentUser(): Promise<User | null> {
  const serializedUser = await AsyncStorage.getItem(STORAGE_KEYS.currentUser);
  if (!serializedUser) return null;

  const value: unknown = JSON.parse(serializedUser);
  if (typeof value !== "object" || value === null) return null;
  const user = value as Partial<User>;
  if (
    typeof user.id !== "string" ||
    typeof user.name !== "string" ||
    typeof user.surname !== "string" ||
    typeof user.email !== "string"
  )
    return null;

  return {
    id: user.id,
    name: user.name,
    surname: user.surname,
    email: user.email,
    photo: typeof user.photo === "string" ? user.photo : undefined,
    accessToken:
      typeof user.accessToken === "string" ? user.accessToken : undefined,
    passwordSalt: typeof user.passwordSalt === "string" ? user.passwordSalt : undefined,
    passwordHash: typeof user.passwordHash === "string" ? user.passwordHash : undefined,
  };
}

export async function saveCurrentUser(user: User | null): Promise<void> {
  if (!user) {
    await AsyncStorage.removeItem(STORAGE_KEYS.currentUser);
    return;
  }
  await AsyncStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(user));
}
