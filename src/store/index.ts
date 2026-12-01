import { configureStore, createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit';

import { saveShoppingItems } from '@/services/storageService';

import {
  addItem,
  clearShoppingItems,
  removeItem,
  setShoppingItems,
  toggleItem,
  editItem,
} from './shoppingSlice';
import shoppingReducer from './shoppingSlice';
import userReducer from './userSlice';

const shoppingPersistenceMiddleware = createListenerMiddleware();

export const store = configureStore({
  reducer: {
    user: userReducer,
    shopping: shoppingReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(shoppingPersistenceMiddleware.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

const startAppListening = shoppingPersistenceMiddleware.startListening.withTypes<
  RootState,
  AppDispatch
>();

startAppListening({
  matcher: isAnyOf(
    setShoppingItems,
    addItem,
    editItem,
    toggleItem,
    removeItem,
    clearShoppingItems,
  ),
  effect: async (_action, listenerApi) => {
    try {
      await saveShoppingItems(listenerApi.getState().shopping.items);
    } catch (error) {
      console.warn('Could not save shopping items locally.', error);
    }
  },
});
