import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { User } from "@/types/user";

//User state desclaration section
export interface UserState {
  currentUser: User | null;
}

const initialState: UserState = {
  currentUser: null,
};

//User initialstate values section
const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setCurrentUser(state, action: PayloadAction<User | null>) {
      state.currentUser = action.payload;
    },
    updateCurrentUser(state, action: PayloadAction<Partial<User>>) {
      if (state.currentUser) {
        Object.assign(state.currentUser, action.payload);
      }
    },
    clearCurrentUser(state) {
      state.currentUser = null;
    },
  },
});

//Export section of the function declared above
export const { setCurrentUser, updateCurrentUser, clearCurrentUser } =
  userSlice.actions;
export default userSlice.reducer;
