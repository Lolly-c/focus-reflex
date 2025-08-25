import { Text, View } from 'react-native';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { Button, GradientScreenWrapper } from '@/ui';
import { ReactionChart, ScreenHeader } from '@/components';
import { useLocalSearchParams, useRouter } from 'expo-router';

export const SpotTheDifferenceResultScreen = () => {
  const { theme } = useThemeSwitcher();
  const router = useRouter();

  const { result = 1.93, average = 1 } = useLocalSearchParams<{
    result?: string;
    average?: string;
  }>();

  return (
    <GradientScreenWrapper theme={theme} scrollable={false}>
      <ScreenHeader title="Spot the Difference" theme={theme} className="mb-10" />

      <View className="h-screen max-h-screen w-full justify-between px-8 pb-64">
        <View>
          <Text className="text-center text-xl font-[900] dark:text-white">Your score:</Text>
          <Text className="text-center text-[52px] font-[900] text-primary-500">{result}</Text>
        </View>

        {average && (
          <View>
            <Text className="text-center text-xl font-[900] dark:text-white">
              Your average time:
            </Text>
            <Text className="text-center text-[52px] font-[900] text-primary-500">{average}s</Text>
          </View>
        )}

        <View className="pt-6">
          <Text className=" text-xl font-bold dark:text-white">Your reaction progress:</Text>
          <Text className="text-3xl font-[900] text-primary-500">2s</Text>
          <View className="py-16">
            <ReactionChart
              data={[2, 1.9, 1.6, 2.2, +average || 0.5]}
              theme={theme}
              pointYOffset={15}
              reverse
            />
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
