import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { defaultThemeId, getThemeById, THEME_STORAGE_KEY, themes } from "../theme/themes";

const ThemeContext = createContext(null);

function applyThemeTokens(theme) {
  const root = document.documentElement;

  Object.entries(theme.tokens).forEach(([tokenName, tokenValue]) => {
    root.style.setProperty(tokenName, tokenValue);
  });

  root.setAttribute("data-theme", theme.id);
  root.setAttribute("data-theme-mode", theme.mode);
  root.style.colorScheme = theme.mode;
}

function getInitialThemeId() {
  try {
    const storedThemeId = localStorage.getItem(THEME_STORAGE_KEY);
    return storedThemeId || defaultThemeId;
  } catch {
    return defaultThemeId;
  }
}

export function ThemeProvider({ children }) {
  const [themeId, setThemeId] = useState(getInitialThemeId);

  const activeTheme = useMemo(() => getThemeById(themeId), [themeId]);

  useEffect(() => {
    applyThemeTokens(activeTheme);
  }, [activeTheme]);

  const changeTheme = useCallback((nextThemeId) => {
    const nextTheme = getThemeById(nextThemeId);

    setThemeId(nextTheme.id);

    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme.id);
    } catch {
      console.warn("Theme preference could not be saved in local storage.");
    }
  }, []);

  const resetTheme = useCallback(() => {
    changeTheme(defaultThemeId);
  }, [changeTheme]);

  const value = useMemo(
    () => ({
      activeTheme,
      themeId: activeTheme.id,
      themes,
      changeTheme,
      resetTheme,
    }),
    [activeTheme, changeTheme, resetTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider.");
  }

  return context;
}