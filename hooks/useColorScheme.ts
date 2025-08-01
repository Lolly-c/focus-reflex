import { useEffect, useState } from 'react';
import { useColorScheme as useNativeColorScheme } from 'nativewind';

export const useThemeSwitcher = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const { setColorScheme } = useNativeColorScheme();

  useEffect(() => {
    setColorScheme(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return { theme, toggleTheme };
};
