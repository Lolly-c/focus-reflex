import { Text, View } from 'react-native';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { Button, GradientScreenWrapper } from '@/ui';
import { ReactionChart, ScreenHeader } from '@/components';
import { useLocalSearchParams, useRouter } from 'expo-router';

export const RapidFireResultScreen = () => {
  const { theme } = useThemeSwitcher();
  const router = useRouter();

  const {
    result = 20,
    isHardMode,
    reason,
    avgReactionTime,
  } = useLocalSearchParams<{
    result?: string;
    isHardMode?: 'true' | 'false';
    reason?: 'time' | 'miss';
    avgReactionTime?: string;
  }>();

  const goBack = () => {
    router.replace('/rapid-fire');
  };

  return (
    <GradientScreenWrapper theme={theme} scrollable={false}>
      <ScreenHeader title="Rapid Fire" theme={theme} className="mb-10" onLeftPress={goBack} />

      <View className="h-screen max-h-screen w-full justify-between px-8 pb-64">
        <View>
          {reason ? (
            <Text className="text-center text-xl font-bold text-interactive-danger-light">
              {reason === 'time' ? 'You ran out of time!' : 'You clicked the wrong circle!'}
            </Text>
          ) : null}
          {isHardMode === 'true' ? (
            <Text className="text-center text-3xl font-[900] text-interactive-danger-dark">
              Hard Mode
            </Text>
          ) : null}
          <Text className="text-center text-xl font-[900] dark:text-white">Final Streak:</Text>
          <Text className="text-center text-[52px] font-[900] text-primary-500">{result}</Text>

          <Text className="text-center text-xl font-[900] dark:text-white">
            Average Reaction Time:
          </Text>
          <Text className="text-center text-[52px] font-[900] text-primary-500">
            {avgReactionTime}s
          </Text>
        </View>

        <View className="pt-6">
          <Text className=" text-xl font-bold dark:text-white">Your streak progress:</Text>
          <Text className="text-3xl font-[900] text-primary-500">10</Text>
          <View className="py-16">
            <ReactionChart data={[5, 10, 8, 14, +result || 0.5]} theme={theme} toFixed={0} />
          </View>

          <Button text="Start Over" onPress={goBack} theme={theme} fullWidth fontSize={24} />
        </View>
      </View>
    </GradientScreenWrapper>
  );
};
