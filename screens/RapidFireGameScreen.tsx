import { useCallback, useEffect, useRef, useState } from 'react';
import { Text, View, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { GRID_SIZE, INITIAL_TIME } from '@/constants/rapidFireConstant';
import { generatePositions } from '@/utils/randomPositions';
import { AnimatedLight } from '@/components/AnimatedLight';
import { useThemeSwitcher } from '@/context/ThemeContext';
import { GradientScreenWrapper, LightState } from '@/ui';
import { ScreenHeader } from '@/components';
import { cn } from '@/utils/classnames';

const LIGHT_SIZE = 55;

type Position = { x: number; y: number };

export const RapidFireGameScreen = () => {
  const { theme } = useThemeSwitcher();
  const router = useRouter();
  const { isHardMode } = useLocalSearchParams<{ isHardMode?: string }>();

  const timerRef = useRef<number | null>(null);
  const roundStartTimeRef = useRef<number | null>(null);
  const totalReactionTimeRef = useRef(0);
  const attemptsRef = useRef(0);
  const streakRef = useRef(0);
  const timeLimitRef = useRef<number>(INITIAL_TIME);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);
  const [timeLimit, setTimeLimit] = useState(INITIAL_TIME);
  const [gameOver, setGameOver] = useState(false);
  const [positions, setPositions] = useState<Position[]>([]);
  const [roundTrigger, setRoundTrigger] = useState(0);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const goToResult = useCallback(
    (reason?: 'time' | 'miss') => {
      setGameOver(true);
      clearTimer();

      const averageReaction =
        attemptsRef.current > 0
          ? (totalReactionTimeRef.current / attemptsRef.current / 1000).toFixed(2)
          : '0.00';

      const resultStreak = streakRef.current.toString();

      setTimeout(
        () =>
          router.push({
            pathname: '/rapid-fire/result',
            params: {
              result: resultStreak,
              isHardMode: isHardMode || 'false',
              reason,
              avgReactionTime: averageReaction.toString(),
            },
          }),
        1000,
      );
    },
    [router, isHardMode, clearTimer],
  );

  const startRound = useCallback(() => {
    clearTimer();

    const randomIndex = Math.floor(Math.random() * GRID_SIZE);
    setActiveIndex(randomIndex);
    setPositions(generatePositions(GRID_SIZE));
    setRoundTrigger((prev) => prev + 1);
    roundStartTimeRef.current = Date.now();

    timerRef.current = setTimeout(() => {
      goToResult('time');
    }, timeLimitRef.current);
  }, [clearTimer, goToResult]);

  const handlePress = useCallback(
    (index: number) => {
      if (gameOver) return;

      clearTimer();

      if (index === activeIndex) {
        const reactionTime = Date.now() - (roundStartTimeRef.current ?? Date.now());
        totalReactionTimeRef.current += reactionTime;
        attemptsRef.current += 1;

        setStreak((prev) => {
          const next = prev + 1;
          streakRef.current = next;
          return next;
        });

        const newLimit = Math.max(500, timeLimitRef.current - 25);
        timeLimitRef.current = newLimit;
        setTimeLimit(newLimit);

        startRound();
      } else {
        setGameOver(true);
        goToResult('miss');
      }
    },
    [activeIndex, gameOver, startRound, clearTimer, goToResult],
  );

  useEffect(() => {
    if (!gameOver) startRound();
    return () => clearTimer();
  }, [gameOver, startRound, clearTimer]);

  const getLightColor: (index: number) => LightState = (index: number) => {
    if (isHardMode === 'true') {
      return index === activeIndex ? 'fail' : streak > 0 ? 'random' : 'idle';
    }
    return index === activeIndex ? 'fail' : gameOver ? 'waiting' : 'idle';
  };

  return (
    <GradientScreenWrapper theme={theme} scrollable={false} isRed={gameOver}>
      <ScreenHeader
        title="Rapid Fire"
        theme={theme}
        className={cn('mb-4', gameOver && '!text-red-500')}
        onLeftPress={() => {
          clearTimer();
          router.replace('/rapid-fire');
        }}
      />

      <View className="flex-row justify-between px-10">
        <View className="flex-row items-end gap-2">
          <Text className="text-xl font-bold dark:text-white">Streak: </Text>
          <Text className="text-3xl font-[900] text-primary-500">{streak}</Text>
        </View>
        <View className="flex-row items-end gap-2">
          <Text className="text-xl font-bold dark:text-white">Time:</Text>
          <Text className="text-3xl font-[900] text-primary-500">
            {(timeLimit / 1000).toFixed(1)}s
          </Text>
        </View>
      </View>

      <View className="flex-1 py-3">
        <View className="absolute left-0 top-10 h-full w-full" pointerEvents="box-none">
          {positions.map((pos, i) => (
            <Pressable
              key={i}
              onPressIn={() => handlePress(i)}
              hitSlop={12}
              pressRetentionOffset={{ top: 8, left: 8, bottom: 8, right: 8 }}
              collapsable={false}
              accessibilityRole="button"
              className="absolute items-center justify-center"
              style={{
                left: pos.x - LIGHT_SIZE / 2,
                top: pos.y - LIGHT_SIZE / 2,
                width: LIGHT_SIZE,
                height: LIGHT_SIZE,
                zIndex: i === activeIndex ? 2 : 1,
              }}
            >
              <AnimatedLight state={getLightColor(i)} trigger={roundTrigger} />
            </Pressable>
          ))}
        </View>
      </View>
    </GradientScreenWrapper>
  );
};

export default RapidFireGameScreen;
