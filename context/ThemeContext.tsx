import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useColorScheme as useNativeColorScheme } from 'nativewind';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Theme = 'light' | 'dark';

type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType>({
  theme: 'light',
  toggleTheme: () => {},
});

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const nativewind = useNativeColorScheme();
  const systemTheme = nativewind.colorScheme as Theme;

  const [theme, setTheme] = useState<Theme>(systemTheme);

  useEffect(() => {
    AsyncStorage.getItem('theme').then((storedTheme) => {
      if (storedTheme === 'light' || storedTheme === 'dark') {
        setTheme(storedTheme);
        nativewind.setColorScheme(storedTheme);
      } else {
        setTheme(systemTheme);
        nativewind.setColorScheme(systemTheme);
      }
    });
  }, [systemTheme]);

  useEffect(() => {
    nativewind.setColorScheme(theme);
    AsyncStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
};

export const useThemeSwitcher = () => useContext(ThemeContext);
