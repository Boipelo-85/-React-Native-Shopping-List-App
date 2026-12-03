import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { ShoppingItem } from "@/types/shoppingItem";
import type { ShoppingList } from "@/types/shoppingList";

export interface ShoppingState {
  lists: Record<string, ShoppingList>;
  items: Record<string, ShoppingItem>;
}

//Declaring list and items section
const initialState: ShoppingState = {
  lists: {},
  items: {},
};

//Shopping slice section
const shoppingSlice = createSlice({
  name: "shopping",
  initialState,
  reducers: {
    hydrateShoppingData(state, action: PayloadAction<ShoppingState>) {
      state.lists = action.payload.lists;
      state.items = action.payload.items;
    },
    addList(state, action: PayloadAction<ShoppingList>) {
      state.lists[action.payload.id] = action.payload;
    },
    removeList(state, action: PayloadAction<string>) {
      delete state.lists[action.payload];
      for (const [itemId, item] of Object.entries(state.items)) {
        if (item.listId === action.payload) delete state.items[itemId];
      }
    },
    addItem(state, action: PayloadAction<ShoppingItem>) {
      state.items[action.payload.id] = action.payload;
    },
    editItem(
      state,
      action: PayloadAction<{
        id: string;
        name: string;
        description: string;
        quantity: number;
      }>,
    ) {
      const item = state.items[action.payload.id];
      if (item) {
        item.name = action.payload.name;
        item.description = action.payload.description;
        item.quantity = action.payload.quantity;
      }
    },
    toggleItem(state, action: PayloadAction<string>) {
      const item = state.items[action.payload];
      if (item) {
        item.purchased = !item.purchased;
      }
    },
    removeItem(state, action: PayloadAction<string>) {
      delete state.items[action.payload];
    },
    clearShoppingData(state) {
      state.lists = {};
      state.items = {};
    },
  },
});

//Export section
export const {
  hydrateShoppingData,
  addList,
  removeList,
  addItem,
  editItem,
  toggleItem,
  removeItem,
  clearShoppingData,
} = shoppingSlice.actions;

export default shoppingSlice.reducer;
