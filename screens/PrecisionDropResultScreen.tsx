import { useEffect, useMemo } from 'react';
import { Text, View } from 'react-native';
import { parseISO, format } from 'date-fns';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { Button, GradientScreenWrapper } from '@/ui';
import { ReactionChart, ScreenHeader } from '@/components';
import { usePrecisionDrop, useSavePrecisionDrop } from '@/hooks/useGamesResults';
import { ActivityIndicator } from 'react-native';

export const PrecisionDropResultScreen = () => {
  const { theme } = useThemeSwitcher();
  const router = useRouter();

  const { data: statsData, isLoading } = usePrecisionDrop(5);
  const { mutate: saveGame } = useSavePrecisionDrop();

  const { result = 10 } = useLocalSearchParams<{
    result?: string;
  }>();

  useEffect(() => {
    saveGame({ score: Number(result) });
  }, [result, saveGame]);

  const goBack = () => {
    router.replace('/precision-drop/game');
  };

  const gameData = useMemo(
    () =>
      isLoading
        ? []
        : (statsData?.filter((item) => item?.score != null).map((item) => item.score) ?? []),
    [isLoading, statsData],
  );

  const bestValue = Math.max(...gameData);

  const days = statsData?.map((item) => format(parseISO(item.date), 'EEE'));

  return (
    <GradientScreenWrapper theme={theme} scrollable={false}>
      <ScreenHeader title="Precision Drop" theme={theme} className="mb-10" onLeftPress={goBack} />

      <View className="h-screen max-h-screen w-full justify-between px-8 pb-64">
        <View>
          <Text className="text-center text-xl font-[900] dark:text-white">Final Streak:</Text>
          <Text className="text-center text-[52px] font-[900] text-primary-500">{result}</Text>
        </View>

        <View className="pt-6">
          {gameData?.length ? (
            <>
              <Text className=" text-xl font-bold dark:text-white">Your streak progress:</Text>
              <Text className="text-3xl font-[900] text-primary-500">{bestValue || 10}</Text>
              <View className="py-16">
                <ReactionChart data={gameData} theme={theme} toFixed={0} daysLabels={days} />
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
