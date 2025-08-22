import { Text, View } from 'react-native';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { Button, GradientScreenWrapper } from '@/ui';
import { ScreenHeader } from '@/components';
import { useRouter } from 'expo-router';

export const PrecisionDropStartScreen = () => {
  const { theme } = useThemeSwitcher();
  const router = useRouter();

  return (
    <GradientScreenWrapper theme={theme} scrollable={false}>
      <ScreenHeader
        title="Precision Drop"
        theme={theme}
        className="mb-10"
        onLeftPress={() => router.push('/')}
      />

      <View className="h-screen max-h-screen w-full justify-between px-8 pb-64">
        <View>
          <Text className="text-center text-xl font-bold text-warning-400">
            Tap to toggle the alternating block pattern. Guide the falling dots through the gaps.
          </Text>
          <Text className="mt-4 text-center text-xl font-bold text-warning-400">
            Game ends if a dot hits a block.
          </Text>
        </View>
        <View className="w-full">
          <Button
            text="Start Game"
            onPress={() => router.push('/precision-drop/game')}
            theme={theme}
            fullWidth
            fontSize={24}
          />
        </View>
      </View>
    </GradientScreenWrapper>
  );
};
