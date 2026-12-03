import { configureStore, createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit';

import { saveShoppingData } from '@/services/storageService';

import {
  addItem,
  addList,
  clearShoppingData,
  removeItem,
  removeList,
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
    addList,
    addItem,
    editItem,
    toggleItem,
    removeItem,
    removeList,
    clearShoppingData,
  ),
  effect: async (_action, listenerApi) => {
    const userId = listenerApi.getState().user.currentUser?.id;
    if (!userId) return;
    try {
      await saveShoppingData(userId, listenerApi.getState().shopping);
    } catch (error) {
      console.warn('Could not save shopping items locally.', error);
    }
  },
});
