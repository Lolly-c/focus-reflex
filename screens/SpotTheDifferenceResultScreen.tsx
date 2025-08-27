import { useEffect, useMemo } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { parseISO, format } from 'date-fns';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { Button, GradientScreenWrapper } from '@/ui';
import { ReactionChart, ScreenHeader } from '@/components';
import { useSaveSpotTheDifference, useSpotTheDifference } from '@/hooks/useGamesResults';

export const SpotTheDifferenceResultScreen = () => {
  const { theme } = useThemeSwitcher();
  const router = useRouter();

  const { result = 1.93, average = 1 } = useLocalSearchParams<{
    result?: string;
    average?: string;
  }>();

  const { data: statsData, isLoading } = useSpotTheDifference(5);
  const { mutate: saveGame } = useSaveSpotTheDifference();

  useEffect(() => {
    saveGame({ score: Number(result), lastGameAverageTime: Number(average) });
  }, [result, saveGame]);

  const gameData = useMemo(
    () =>
      isLoading
        ? []
        : (statsData
            ?.filter((item) => item?.last_game_average_time != null)
            .map((item) => +item.last_game_average_time!) ?? []),
    [isLoading, statsData],
  );

  const bestValue = Math.max(...gameData);

  const days = statsData?.map((item) => format(parseISO(item.date), 'EEE'));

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
          {gameData?.length ? (
            <>
              <Text className=" text-xl font-bold dark:text-white">Your reaction progress:</Text>
              <Text className="text-3xl font-[900] text-primary-500">{bestValue || 0}s</Text>
              <View className="py-16">
                <ReactionChart
                  data={gameData}
                  theme={theme}
                  toFixed={2}
                  daysLabels={days}
                  reverse
                />
              </View>
            </>
          ) : (
            <View className="mb-40 flex-1 items-center justify-center">
              <ActivityIndicator size="large" color={'#2FB8FF'} />
            </View>
          )}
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
