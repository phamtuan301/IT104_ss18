import { createContext } from "react";
import React from "react";
type theme = "light" | "dark";
interface ThemeContextType {
    theme: theme;
    toggleTheme: () => void;
}
export const ThemeContext = React.createContext<ThemeContextType>({theme: "light", toggleTheme: () => {}});
export const ThemeProvider = ({children}: {children: React.ReactNode}) => {
    const [theme, setTheme] = React.useState<theme>("light");
    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };
    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    );
};