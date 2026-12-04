export const STORAGE_KEYS = {
  legacyShoppingItems: "@shopping-list-app/shopping-items/v1",
  currentUser: "@shopping-list-app/current-user/v1",
} as const;

export const getShoppingItemsStorageKey = (userId: string) =>
  `@shopping-list-app/users/${encodeURIComponent(userId)}/shopping-items/v1`;
