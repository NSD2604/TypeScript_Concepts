// ThemeContext.ts
import { createContext } from "react";

export type ThemeContextType = {
    theme: "light" | "dark";
    toggleTheme: () => void;
};

// context created but not provided here
export const ThemeContext = createContext<ThemeContextType | null>(null);
