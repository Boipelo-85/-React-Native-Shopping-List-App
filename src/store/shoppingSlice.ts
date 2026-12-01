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
    hydrateShoppingItems(state, action: PayloadAction<ShoppingItem[]>) {
      state.items = action.payload;
    },
    setShoppingItems(state, action: PayloadAction<ShoppingItem[]>) {
      state.items = action.payload;
    },
    addItem(state, action: PayloadAction<ShoppingItem>) {
      state.items.push(action.payload);
    },
    editItem(
      state,
      action: PayloadAction<{ id: string; name: string; quantity: number }>,
    ) {
      const item = state.items.find(({ id }) => id === action.payload.id);
      if (item) {
        item.name = action.payload.name;
        item.quantity = action.payload.quantity;
      }
    },
    toggleItem(state, action: PayloadAction<string>) {
      const item = state.items.find(({ id }) => id === action.payload);
      if (item) {
        item.purchased = !item.purchased;
      }
    },
    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter(({ id }) => id !== action.payload);
    },
    clearShoppingItems(state) {
      state.items = [];
    },
  },
});

export const {
  hydrateShoppingItems,
  setShoppingItems,
  addItem,
  editItem,
  toggleItem,
  removeItem,
  clearShoppingItems,
} = shoppingSlice.actions;

export default shoppingSlice.reducer;
