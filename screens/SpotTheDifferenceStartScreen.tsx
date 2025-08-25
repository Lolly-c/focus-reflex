import { Text, View } from 'react-native';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { Button, GradientScreenWrapper } from '@/ui';
import { ScreenHeader } from '@/components';
import { useRouter } from 'expo-router';

export const SpotTheDifferenceStartScreen = () => {
  const { theme } = useThemeSwitcher();
  const router = useRouter();

  return (
    <GradientScreenWrapper theme={theme} scrollable={false}>
      <ScreenHeader title="Spot the Difference" theme={theme} className="mb-10 px-0" />

      <View className="h-screen max-h-screen w-full justify-between px-8 pb-64">
        <Text className="text-center text-xl font-bold text-warning-400">
          Find the cells that are different from the others as quickly as possible.{' '}
        </Text>

        <View className="w-full">
          <Button
            text="Start Game"
            onPress={() => router.push('/spot-difference/game')}
            theme={theme}
            fullWidth
            fontSize={24}
          />
        </View>
      </View>
    </GradientScreenWrapper>
  );
};
