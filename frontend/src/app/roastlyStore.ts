import { create, type StateCreator } from "zustand";

import { devtools, persist } from "zustand/middleware";

interface RoastlyStoreState extends ThemeState, AuthState { }

interface ThemeState {
  mode: "light" | "dark",
  toggleTheme: () => void
}

interface User {
  name: string
  email: string
}

interface AuthState {
  accessToken: string | null
  isAuthenticated: boolean
  user: User | null
  setAuth: (userData: User, token: string) => void
  updateAccessToken: (token: string) => void
  logout: () => void
  isInitializing: boolean
  setIsInitializing: (value: boolean) => void
}

const roastlyStore: StateCreator<RoastlyStoreState> = (set) => ({
  // states
  mode: "dark",
  accessToken: null,
  isAuthenticated: false,
  user: null,
  isInitializing: true,

  // actions
  toggleTheme: () => set((state) => ({ mode: state.mode === "dark" ? "light" : "dark" })),
  setAuth: (userData: User, token: string) => set(({ user: userData, accessToken: token, isAuthenticated: true })),
  updateAccessToken: (token: string) => set(({ accessToken: token })),
  logout: () => set(({ user: null, accessToken: null, isAuthenticated: false })),
  setIsInitializing: (value) => set({isInitializing: value})
});

export const useRoastlyStore = create<RoastlyStoreState>()(
  devtools(
    persist(roastlyStore, {
      name: "theme",
      partialize: (state) => ({ mode: state.mode })
    }),
  ),
);