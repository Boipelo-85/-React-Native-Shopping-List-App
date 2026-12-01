import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { ShoppingItem } from '@/types/shoppingItem';

export interface ShoppingState {
  items: ShoppingItem[];
}

const initialState: ShoppingState = {
  items: [],
};

const shoppingSlice = createSlice({
  name: 'shopping',
  initialState,
  reducers: {
    setShoppingItems(state, action: PayloadAction<ShoppingItem[]>) {
      state.items = action.payload;
    },
    addShoppingItem(state, action: PayloadAction<ShoppingItem>) {
      state.items.push(action.payload);
    },
    updateShoppingItem(
      state,
      action: PayloadAction<{ id: string; changes: Partial<Omit<ShoppingItem, 'id'>> }>,
    ) {
      const item = state.items.find(({ id }) => id === action.payload.id);
      if (item) {
        Object.assign(item, action.payload.changes);
      }
    },
    toggleShoppingItem(state, action: PayloadAction<string>) {
      const item = state.items.find(({ id }) => id === action.payload);
      if (item) {
        item.isCompleted = !item.isCompleted;
      }
    },
    removeShoppingItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter(({ id }) => id !== action.payload);
    },
    clearShoppingItems(state) {
      state.items = [];
    },
  },
});

export const {
  setShoppingItems,
  addShoppingItem,
  updateShoppingItem,
  toggleShoppingItem,
  removeShoppingItem,
  clearShoppingItems,
} = shoppingSlice.actions;

export default shoppingSlice.reducer;
