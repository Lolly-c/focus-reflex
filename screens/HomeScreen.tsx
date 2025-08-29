import { useCallback, useMemo, useRef, useState } from 'react';
import { View } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import BottomSheet from '@gorhom/bottom-sheet';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { GradientScreenWrapper, AccordionCard, GlassModal } from '@/ui';
import {
  ScreenHeader,
  StatisticModal,
  ReactionChart,
  HighRateModal,
  GamesGrid,
  GameScoreCard,
} from '@/components';
import {
  useRapidFire,
  useReactionTest,
  useReactionTestStats,
  useSpotTheDifference,
} from '@/hooks/useGamesResults';
import { safeMax } from '@/utils/math';
import { buildDaysLabels, extractAverageTimes, extractScores } from '@/utils/games';

export const HomeScreen = () => {
  const { theme } = useThemeSwitcher();
  const router = useRouter();

  const {
    data: rapidFireData,
    isLoading: rapidFireLoading,
    refetch: rapidFireRefetch,
  } = useRapidFire();

  const {
    data: spotTheDifferenceData,
    isLoading: spotTheDifferenceLoading,
    refetch: spotTheDifferenceRefetch,
  } = useSpotTheDifference();

  const { data: reactionData, isLoading: reactionLoading, refetch } = useReactionTest(5);
  const {
    data: statsData,
    refetch: statsRefetch,
    isLoading: statsLoading,
  } = useReactionTestStats();

  const bottomSheetRef = useRef<BottomSheet>(null);
  const bottomSheetHighRateRef = useRef<BottomSheet>(null);

  const [isOpenModal, setIsOpenModal] = useState(false);
  const [isOpenHighRateModal, setIsOpenHighRateModal] = useState(false);
  const [isOpenChart, setOpenChart] = useState(false);

  const statsGameData = useMemo(
    () =>
      statsLoading
        ? [1]
        : (statsData?.filter((item) => item?.time != null).map((item) => item.time) ?? [1]),
    [statsLoading, statsData],
  );

  const reactionGameData = useMemo(
    () =>
      reactionLoading
        ? []
        : (reactionData?.filter((item) => item?.time != null).map((item) => item.time) ?? []),
    [reactionLoading, reactionData],
  );

  const bestReactionTime = useMemo(
    () => (reactionGameData.length ? Math.min(...reactionGameData) : 0),
    [reactionGameData],
  );

  const handleOpenBottomSheet = (target: 'rapid' | 'spot') => {
    if (target === 'rapid') {
      setIsOpenModal(true);
      bottomSheetRef.current?.snapToIndex?.(0);
      bottomSheetHighRateRef.current?.close?.();
    } else {
      setIsOpenHighRateModal(true);
      bottomSheetHighRateRef.current?.snapToIndex?.(0);
      bottomSheetRef.current?.close?.();
    }
  };

  useFocusEffect(
    useCallback(() => {
      refetch();
      statsRefetch();
      rapidFireRefetch();
      spotTheDifferenceRefetch();
    }, [refetch, statsRefetch, rapidFireRefetch, spotTheDifferenceRefetch]),
  );

  const rapidFireScores = useMemo(
    () => (rapidFireLoading ? [] : extractScores(rapidFireData)),
    [rapidFireLoading, rapidFireData],
  );

  const rapidFireHardScores = useMemo(
    () => (rapidFireLoading ? [] : extractScores(rapidFireData, true)),
    [rapidFireLoading, rapidFireData],
  );

  const rapidFireAvg = useMemo(
    () => (rapidFireLoading ? [] : extractAverageTimes(rapidFireData)),
    [rapidFireLoading, rapidFireData],
  );

  const rapidFireHardAvg = useMemo(
    () => (rapidFireLoading ? [] : extractAverageTimes(rapidFireData, true)),
    [rapidFireLoading, rapidFireData],
  );

  const spotTheDifferenceScores = useMemo(
    () => (spotTheDifferenceLoading ? [] : extractScores(spotTheDifferenceData)),
    [spotTheDifferenceLoading, spotTheDifferenceData],
  );

  const bestRapidFire = safeMax(rapidFireScores);
  const bestRapidFireHard = safeMax(rapidFireHardScores);
  const bestSpotTheDifference = safeMax(spotTheDifferenceScores);

  return (
    <>
      <GradientScreenWrapper theme={theme}>
        <ScreenHeader
          title="Focus Reaction"
          theme={theme}
          onLeftPress={() => router.push('/profile')}
          leftIconName="User"
          showRightButton
          rightIconName="Setting"
          onRightPress={() => router.push('/settings')}
          className="mb-10"
        />

        <View className="px-4">
          <AccordionCard
            theme={theme}
            open={isOpenChart}
            setOpen={setOpenChart}
            title="Your reaction:"
            subTitle={reactionGameData?.length ? `${bestReactionTime.toFixed(2)}s` : '-'}
            heightCollapse={200}
          >
            <View className="pt-6">
              <ReactionChart
                data={statsGameData.length ? (statsGameData as number[]) : [0, 2, 6, 4, 5]}
                theme={theme}
                toFixed={2}
                daysLabels={buildDaysLabels(statsData)}
                reverse
                pointYOffset={12}
              />
            </View>
          </AccordionCard>
        </View>

        <View className="flex-row flex-wrap px-4 pt-2">
          <GameScoreCard
            iconName="Flash"
            title="Rapid Fire"
            score={bestRapidFire}
            onPress={() => handleOpenBottomSheet('rapid')}
          />
          <GameScoreCard
            iconName="Cube"
            title="Spot the Difference"
            score={bestSpotTheDifference}
            onPress={() => handleOpenBottomSheet('spot')}
          />
        </View>

        <GamesGrid router={router} theme={theme} />
      </GradientScreenWrapper>

      <GlassModal
        ref={bottomSheetHighRateRef}
        snapPoints={['20%', '50%']}
        openIndex={1}
        isOpen={isOpenHighRateModal}
        onClose={() => setIsOpenHighRateModal(false)}
      >
        <HighRateModal
          highScore={bestSpotTheDifference || '-'}
          average={spotTheDifferenceData?.[0]?.last_game_average_time || '-'}
        />
      </GlassModal>

      <GlassModal
        ref={bottomSheetRef}
        snapPoints={['40%', '70%']}
        openIndex={1}
        isOpen={isOpenModal}
        onClose={() => setIsOpenModal(false)}
      >
        <StatisticModal
          normalHighScore={bestRapidFire || '-'}
          normalAverage={rapidFireAvg[0] || '-'}
          hardHighScore={bestRapidFireHard || '-'}
          hardAverage={rapidFireHardAvg[0] || '-'}
        />
      </GlassModal>
    </>
  );
};
