import { useEffect, useMemo } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { parseISO, format } from 'date-fns';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { Button, GradientScreenWrapper } from '@/ui';
import { ReactionChart, ScreenHeader } from '@/components';
import { useRapidFire, useSaveRapidFire } from '@/hooks/useGamesResults';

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

  const { data: statsData, isLoading } = useRapidFire(5);
  const { mutate: saveGame } = useSaveRapidFire();

  useEffect(() => {
    const dataSave = {
      score: Number(result),
      lastGameAverageTime: isHardMode === 'true' ? null : Number(avgReactionTime),
      hardMode:
        isHardMode === 'true'
          ? {
              score: Number(result),
              lastGameAverageTime: Number(avgReactionTime),
            }
          : undefined,
    };
    saveGame(dataSave);
  }, [result, saveGame]);

  const gameData = useMemo(
    () =>
      isLoading
        ? []
        : (statsData?.filter((item) => item?.score != null).map((item) => +item.score!) ?? []),
    [isLoading, statsData],
  );

  const gameDataHard = useMemo(
    () =>
      isLoading
        ? []
        : (statsData
            ?.filter((item) => item?.hardMode?.score != null)
            .map((item) => +item.hardMode?.score!) ?? []),
    [isLoading, statsData],
  );
  const bestValue = Math.max(...gameData);
  const bestHardValue = Math.max(...gameDataHard);

  const days = statsData?.map((item) => format(parseISO(item.date), 'EEE'));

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
          {gameDataHard?.length || gameData?.length ? (
            <>
              <Text className=" text-xl font-bold dark:text-white">Your streak progress:</Text>
              {isHardMode === 'true' ? (
                <Text className="text-3xl font-[900] text-primary-500">
                  {bestHardValue <= 0 ? 0 : bestHardValue || 10}{' '}
                </Text>
              ) : (
                <Text className="text-3xl font-[900] text-primary-500">
                  {bestValue <= 0 ? 0 : bestValue || 10}{' '}
                </Text>
              )}
              <View className="py-16">
                <ReactionChart
                  data={isHardMode === 'true' ? gameDataHard : gameData}
                  theme={theme}
                  toFixed={0}
                  daysLabels={days}
                />
              </View>
            </>
          ) : (
            <View className="mb-40 flex-1 items-center justify-center">
              <ActivityIndicator size="large" color={'#2FB8FF'} />
            </View>
          )}
          <Button text="Start Over" onPress={goBack} theme={theme} fullWidth fontSize={24} />
        </View>
      </View>
    </GradientScreenWrapper>
  );
};
