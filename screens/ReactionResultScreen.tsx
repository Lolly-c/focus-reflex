import { Text, View } from 'react-native';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { Button, GradientScreenWrapper } from '@/ui';
import { LightRow, ReactionChart, ScreenHeader } from '@/components';
import { useLocalSearchParams, useRouter } from 'expo-router';

export const ReactionResultScreen = () => {
  const { theme } = useThemeSwitcher();
  const router = useRouter();

  const { result = 1.93 } = useLocalSearchParams<{
    result?: string;
  }>();

  return (
    <GradientScreenWrapper theme={theme} scrollable={false}>
      <ScreenHeader title="Reaction Test" theme={theme} className="mb-10" />

      <View className="h-screen max-h-screen w-full justify-between px-8 pb-64">
        <View>
          <Text className="text-center text-xl font-[900] dark:text-white">Your reaction:</Text>
          <Text className="text-center text-[52px] font-[900] text-primary-500">{result}s</Text>
        </View>

        <View className="pt-6">
          <Text className=" text-xl font-bold dark:text-white">Your reaction progress:</Text>
          <Text className="text-3xl font-[900] text-primary-500">2s</Text>
          <View className="py-16">
            <ReactionChart data={[0, 0.2, 0.6, 1, +result || 0.5]} theme={theme} reverse />
          </View>

          <Button
            text="Start Over"
            onPress={() => router.back()}
            theme={theme}
            fullWidth
            fontSize={24}
          />
        </View>
      </View>
    </GradientScreenWrapper>
  );
};
