import { Text, View, ActivityIndicator } from 'react-native';
import { useEffect, useMemo } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { parseISO, subDays, format } from 'date-fns';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { Button, GradientScreenWrapper } from '@/ui';
import { ReactionChart, ScreenHeader } from '@/components';
import {
  useReactionTest,
  useSaveReactionTest,
  useReactionTestStats,
} from '@/hooks/useGamesResults';

export const ReactionResultScreen = () => {
  const { theme } = useThemeSwitcher();
  const router = useRouter();

  const { data, isLoading, refetch } = useReactionTest(5);
  const { mutate: saveReaction } = useSaveReactionTest();
  const {
    data: statsData,
    isLoading: statsLoading,
    refetch: statsRefetch,
  } = useReactionTestStats();
  const { result } = useLocalSearchParams<{ result?: string }>();

  useEffect(() => {
    if (result) {
      saveReaction(
        { time: Number(result) },
        {
          onSuccess: () => {
            refetch();
            statsRefetch();
          },
        },
      );
    } else {
      refetch();
      statsRefetch();
    }
  }, [result, saveReaction, refetch, statsRefetch]);

  const gameData = useMemo(
    () =>
      isLoading ? [] : (data?.filter((item) => item?.time != null).map((item) => item.time) ?? []),
    [isLoading, data],
  );

  const statsGameData = useMemo(
    () =>
      statsLoading
        ? []
        : (statsData?.filter((item) => item?.time != null).map((item) => item.time) ?? []),
    [statsLoading, statsData],
  );

  const buildDaysLabels = (): string[] => {
    if (!statsData?.length) return [];

    const valid = statsData.filter((item) => item.time != null);
    if (valid.length === 0) return [];

    if (valid.length === 1) {
      const onlyItem = valid[0];
      const date = parseISO(onlyItem.date);
      const prevDate = subDays(date, 1);
      return [format(prevDate, 'EEE'), onlyItem.dayName];
    }

    return valid.map((item) => item.dayName);
  };

  const bestTime = useMemo(() => {
    if (gameData.length > 0) {
      return Math.round(Math.min(...gameData) * 100) / 100;
    }
    return result ? Math.round(Number(result) * 100) / 100 : 0;
  }, [gameData, result]);

  return (
    <GradientScreenWrapper theme={theme} scrollable={false}>
      <ScreenHeader title="Reaction Test" theme={theme} className="mb-10" />

      <View className="h-screen max-h-screen w-full justify-between px-8 pb-64">
        <View>
          <Text className="text-center text-xl font-[900] dark:text-white">Your reaction:</Text>
          <Text className="text-center text-[52px] font-[900] text-primary-500">{result}s</Text>
        </View>

        <View className="pt-6">
          {statsGameData.length > 0 ? (
            <>
              <Text className="text-xl font-bold dark:text-white">Your reaction progress:</Text>
              <Text className="text-3xl font-[900] text-primary-500">{bestTime}s</Text>

              <View className="py-16">
                <ReactionChart
                  data={statsGameData as number[]}
                  theme={theme}
                  reverse
                  toFixed={2}
                  daysLabels={buildDaysLabels()}
                  pointYOffset={12}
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
