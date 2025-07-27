import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AuthStore, User } from "../types/user.type";
import { VALID_CREDENTIALS } from "../enums/user.enum";

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      user: null,
      loading: false,
      error: null,

      login: async (username: string, password: string) => {
        set({ loading: true, error: null });

        await new Promise((resolve) => setTimeout(resolve, 1000));

        if (
          username === VALID_CREDENTIALS.username &&
          password === VALID_CREDENTIALS.password
        ) {
          const user: User = {
            username: VALID_CREDENTIALS.username,
            name: VALID_CREDENTIALS.name,
          };

          set({
            isAuthenticated: true,
            user,
            loading: false,
            error: null,
          });

          return true;
        } else {
          set({
            loading: false,
            error: "Invalid username or password",
          });

          return false;
        }
      },

      logout: () => {
        set({
          isAuthenticated: false,
          user: null,
          error: null,
        });
      },

      clearError: () => {
        set({ error: null });
      },

      setLoading: (loading: boolean) => {
        set({ loading });
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
      }),
    }
  )
);
