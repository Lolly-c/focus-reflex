import { Text, View } from 'react-native';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { Button, GradientScreenWrapper } from '@/ui';
import { ScreenHeader } from '@/components';

export const PrecisionDropStartScreen = () => {
  const { theme } = useThemeSwitcher();

  return (
    <GradientScreenWrapper theme={theme} scrollable={false}>
      <ScreenHeader title="Precision Drop" theme={theme} className="mb-10" />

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
          <Button text="Start Game" onPress={() => {}} theme={theme} fullWidth fontSize={24} />
        </View>
      </View>
    </GradientScreenWrapper>
  );
};
