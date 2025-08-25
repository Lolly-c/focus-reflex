import { useEffect, useState, useCallback, useRef } from 'react';
import { Text, View, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { GRID_SIZE, INITIAL_TIME } from '@/constants/rapidFireConstant';
import { generatePositions } from '@/utils/randomPositions';
import { AnimatedLight } from '@/components/AnimatedLight';
import { useThemeSwitcher } from '@/context/ThemeContext';
import { GradientScreenWrapper, LightState } from '@/ui';
import { ScreenHeader } from '@/components';
import { cn } from '@/utils/classnames';

type Position = { x: number; y: number };

export const RapidFireGameScreen = () => {
  const { theme } = useThemeSwitcher();
  const router = useRouter();
  const { isHardMode } = useLocalSearchParams<{ isHardMode?: string }>();

  const timeoutsRef = useRef<number[]>([]);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);
  const [timeLimit, setTimeLimit] = useState(INITIAL_TIME);
  const [gameOver, setGameOver] = useState(false);
  const [timer, setTimer] = useState<number | null>(null);
  const [positions, setPositions] = useState<Position[]>([]);
  const [roundTrigger, setRoundTrigger] = useState(0);

  const roundStartTimeRef = useRef<number | null>(null);
  const totalReactionTimeRef = useRef(0);
  const attemptsRef = useRef(0);

  const clearAllTimeouts = () => {
    timeoutsRef.current.forEach((t) => clearTimeout(t));
    timeoutsRef.current = [];
  };

  const getLightColor: (index: number) => LightState = (index: number) => {
    if (isHardMode === 'true') {
      return index === activeIndex ? 'fail' : streak > 0 ? 'random' : 'idle';
    }
    return index === activeIndex ? 'fail' : gameOver ? 'waiting' : 'idle';
  };

  const goToResult = useCallback(
    (reason?: 'time' | 'miss') => {
      setGameOver(true);

      const averageReaction =
        attemptsRef.current > 0
          ? (totalReactionTimeRef.current / attemptsRef.current / 1000).toFixed(2)
          : '0.00';

      setTimeout(
        () =>
          router.push({
            pathname: '/rapid-fire/result',
            params: {
              result: streak.toString(),
              isHardMode: isHardMode || 'false',
              reason,
              avgReactionTime: averageReaction.toString(),
            },
          }),
        1000,
      );
    },
    [streak, router, isHardMode],
  );

  const startRound = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * GRID_SIZE);
    setActiveIndex(randomIndex);
    setPositions(generatePositions(GRID_SIZE));

    setRoundTrigger((prev) => prev + 1);

    roundStartTimeRef.current = Date.now();

    if (timer) clearTimeout(timer);
    const newTimer = setTimeout(() => {
      goToResult('time');
    }, timeLimit);

    timeoutsRef.current.push(newTimer);
    setTimer(newTimer);
  }, [timeLimit, timer, goToResult]);

  const handlePress = (index: number) => {
    if (gameOver) return;
    if (index === activeIndex) {
      const reactionTime = Date.now() - (roundStartTimeRef.current ?? Date.now());
      totalReactionTimeRef.current += reactionTime;
      attemptsRef.current += 1;

      setStreak((s) => s + 1);
      setTimeLimit((t) => Math.max(500, t - 25));
    } else {
      setGameOver(true);
      clearAllTimeouts();
      goToResult('miss');
    }
  };

  useEffect(() => {
    if (!gameOver) {
      startRound();
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [streak, gameOver]);

  return (
    <GradientScreenWrapper theme={theme} scrollable={false} isRed={gameOver}>
      <ScreenHeader
        title="Rapid Fire"
        theme={theme}
        className={cn('mb-4', gameOver && '!text-red-500')}
        onLeftPress={() => {
          clearAllTimeouts();
          router.replace('/rapid-fire');
        }}
      />
      <View className="flex-row justify-between px-10">
        <View className="flex-row items-end justify-start gap-2">
          <Text className="text-xl font-bold dark:text-white">Streak: </Text>
          <Text className="text-3xl font-[900] text-primary-500">{streak}</Text>
        </View>
        <View className="flex-row items-end justify-start gap-2">
          <Text className="text-xl font-bold dark:text-white">Time:</Text>
          <Text className="text-3xl font-[900] text-primary-500">
            {(timeLimit / 1000).toFixed(1)}s
          </Text>
        </View>
      </View>
      <View className="flex-1 py-3">
        <View className="absolute left-0 top-10 h-full w-full">
          {positions.map((pos, i) => (
            <Pressable key={i} onPress={() => handlePress(i)}>
              <AnimatedLight x={pos.x} y={pos.y} state={getLightColor(i)} trigger={roundTrigger} />
            </Pressable>
          ))}
        </View>
      </View>
    </GradientScreenWrapper>
  );
};
