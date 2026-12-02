/* eslint-disable react/prop-types */
import { createContext, useContext, useState } from "react";
const ThemeContext = createContext();
const allowed = ["paper", "parchment", "sage"];
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      const stored = localStorage.getItem("portfolio-paper-tone");
      return allowed.includes(stored) ? stored : "paper";
    } catch {
      return "paper";
    }
  });
  function changeTheme(next) {
    if (!allowed.includes(next)) return;
    setTheme(next);
    try {
      localStorage.setItem("portfolio-paper-tone", next);
    } catch {
      /* Appearance still works without browser storage. */
    }
  }
  return (
    <ThemeContext.Provider value={{ theme, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
// This module intentionally exports the provider and its associated hook together.
function useTheme() {
  return useContext(ThemeContext);
}
// eslint-disable-next-line react-refresh/only-export-components
export { useTheme, ThemeProvider };
