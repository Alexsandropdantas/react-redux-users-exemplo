import { configureStore, createSlice, type PayloadAction } from "@reduxjs/toolkit";

// Definição dos Tipos
export type User = {
  name: string;
  age: number;
  id: string;
};

type InitialState = {
  users: User[];
};

const initialState: InitialState = {
  users: [],
};

// Criação do Slice
const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    addUser: (state, { payload }: PayloadAction<User>) => {
      state.users.push(payload);
    },
    deleteUser: (state, { payload }: PayloadAction<string>) => {
      state.users = state.users.filter((user) => user.id !== payload);
    },
    resetUsers: (state) => {
      state.users = [];
    },
  },
});

export const { addUser, deleteUser, resetUsers } = userSlice.actions;

export const store = configureStore({
  reducer: {
    user: userSlice.reducer,
  },
});

// Tipos para facilitar o uso no TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;