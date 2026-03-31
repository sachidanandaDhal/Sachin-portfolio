import { create } from "zustand"

interface Store {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

export const useStore = create<Store>((set) => ({
  theme: "light",
  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === "light" ? "dark" : "light",
    })),
}));
