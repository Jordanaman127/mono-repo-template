import { create } from "zustand";
import * as SecureStore from "expo-secure-store";
import type { Theme } from "@repo/shared";

const THEME_KEY = "project_theme";

interface ThemeStore {
  theme: Theme;
  isHydrated: boolean;
  setTheme: (theme: Theme) => void;
  hydrate: () => Promise<void>;
}

export const useThemeStore = create<ThemeStore>((set) => ({
  theme: "system",
  isHydrated: false,
  setTheme: (theme) => {
    set({ theme });
    SecureStore.setItemAsync(THEME_KEY, theme);
  },
  hydrate: async () => {
    const stored = await SecureStore.getItemAsync(THEME_KEY);
    if (stored === "light" || stored === "dark" || stored === "system") {
      set({ theme: stored, isHydrated: true });
    } else {
      set({ isHydrated: true });
    }
  },
}));
