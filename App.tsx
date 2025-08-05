import { Text, View } from 'react-native';
import { Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { useThemeSwitcher } from './hooks/useColorScheme';
import { gradients } from './theme/gradients';
import './global.css';

export default function App() {
  const { theme, toggleTheme } = useThemeSwitcher();

  const gradient = gradients[theme];

  return (
    <View className="flex-1 items-center justify-center bg-light-background dark:bg-dark-background">
      <LinearGradient
        colors={gradient.colors}
        start={gradient.start}
        end={gradient.end}
        className="h-32 w-32 items-center justify-center rounded-2xl"
      >
        <Text className="rounded-2xl p-6 font-bold text-white">{theme}</Text>
      </LinearGradient>

      <Pressable onPress={toggleTheme}>
        <Text className="text-center text-black dark:text-white">
          Theme: {theme === 'light' ? '☀️' : '🌙'}
        </Text>
      </Pressable>
    </View>
  );
}
