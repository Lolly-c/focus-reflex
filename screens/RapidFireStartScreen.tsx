import { Text, View } from 'react-native';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { Button, GradientScreenWrapper } from '@/ui';
import { ScreenHeader } from '@/components';
import { useRouter } from 'expo-router';

export const RapidFireStartScreen = () => {
  const { theme } = useThemeSwitcher();
  const router = useRouter();

  return (
    <GradientScreenWrapper theme={theme} scrollable={false}>
      <ScreenHeader
        title="Rapid Fire"
        theme={theme}
        className="mb-10"
        onLeftPress={() => router.push('/')}
      />

      <View className="h-screen max-h-screen w-full justify-between px-8 pb-64">
        <View>
          <Text className="text-center text-xl font-bold text-warning-400">
            Tap the red circle as quickly as possible.
          </Text>
          <Text className="mt-4 text-center text-xl font-bold text-warning-400">
            The game gets faster as your streak increases. Game ends if you miss or tap the wrong
            circle.
          </Text>
        </View>

        <View className="w-full gap-4">
          <Button
            text="Start Game"
            onPress={() => router.push('/rapid-fire/game')}
            theme={theme}
            fullWidth
            fontSize={24}
          />
          <Button
            text="Try Hard Mode"
            variant="danger"
            onPress={() =>
              router.push({
                pathname: '/rapid-fire/game',
                params: { isHardMode: 'true' },
              })
            }
            theme={theme}
            fullWidth
            fontSize={24}
          />
        </View>
      </View>
    </GradientScreenWrapper>
  );
};
