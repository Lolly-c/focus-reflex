import { Text, View } from 'react-native';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { Button, GradientScreenWrapper } from '@/ui';
import { LightRow, ScreenHeader } from '@/components';
import { useRouter } from 'expo-router';

export const ReactionStartScreen = () => {
  const { theme } = useThemeSwitcher();
  const router = useRouter();

  return (
    <GradientScreenWrapper theme={theme} scrollable={false}>
      <ScreenHeader title="Reaction Test" theme={theme} className="mb-10" />

      <View className="h-screen max-h-screen w-full justify-between px-8 pb-64">
        <Text className="text-center text-xl font-bold text-warning-400">
          Tap to Start the lights sequence
        </Text>
        <View>
          <LightRow stateArray={Array(5).fill('idle')} />
        </View>

        <View className="w-full">
          <Button
            text="Tap to Start"
            onPress={() => router.push('/reaction/game')}
            theme={theme}
            fullWidth
            fontSize={24}
          />
        </View>
      </View>
    </GradientScreenWrapper>
  );
};
