import { useCallback } from "react";
import { STORAGE_KEYS } from "../constants";
import { isBoolean } from "../lib/guards";
import { useLocalStorageState } from "./useLocalStorageState";

export const useTheme = () => {
  const [isDarkMode, setIsDarkMode] = useLocalStorageState<boolean>(
    STORAGE_KEYS.theme,
    true,
    isBoolean,
  );

  const toggleTheme = useCallback(() => {
    setIsDarkMode((prev) => !prev);
  }, [setIsDarkMode]);

  return {
    isDarkMode,
    toggleTheme,
  };
};
