import { Ionicons } from '@expo/vector-icons';

import { useThemeSwitcher } from '../hooks/useColorScheme';
import { ToggleSwitch } from '../ui/ToggleSwitch';

export const ThemeSwitch = () => {
  const { theme, toggleTheme } = useThemeSwitcher();

  const isEnabled = theme === 'light';

  return (
    <ToggleSwitch
      theme={theme}
      isEnabled={isEnabled}
      onPress={toggleTheme}
      iconEnabled={
        <Ionicons name={isEnabled ? 'sunny-outline' : 'moon-outline'} size={28} color="gray" />
      }
      iconDisabled={
        <Ionicons name={isEnabled ? 'sunny-outline' : 'moon-outline'} size={28} color="gray" />
      }
    />
  );
};
