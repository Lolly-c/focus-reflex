import { useEffect, useState } from 'react';
import { useColorScheme as useNativeColorScheme } from 'nativewind';
import { useColorScheme } from 'react-native';

export const useThemeSwitcher = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const { setColorScheme } = useNativeColorScheme();

  const colorScheme = useColorScheme();

  useEffect(() => {
    setColorScheme(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return { theme: colorScheme as 'light' | 'dark', toggleTheme };
};
