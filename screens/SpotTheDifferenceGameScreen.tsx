import { useCallback, useEffect, useMemo, useState } from 'react';
import { View, Pressable, Text } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { GradientScreenWrapper, Icon } from '@/ui';
import { ScreenHeader } from '@/components';
import { useStopwatch } from '@/hooks/useStopwatch';
import { generateRound } from '@/utils/spotTheDifference/gameEngine';

export type Shape = 'arrow' | 'circle' | 'square';
export type Direction = 'up' | 'down' | 'left' | 'right';

export type CellModel = {
  id: string;
  shape: Shape;
  direction?: Direction;
  color?: string;
  isOdd: boolean;
};

export const SpotTheDifferenceGameScreen = () => {
  const { theme } = useThemeSwitcher();
  const router = useRouter();
  const { time, start, stop, reset, onPause, isRunning, resume } = useStopwatch();

  const [board, setBoard] = useState<CellModel[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [score, setScore] = useState(0);

  const [gameOver, setGameOver] = useState(false);
  const [wrongCell, setWrongCell] = useState<string | null>(null);

  const [bestTime, setBestTime] = useState<number | null>(null);
  const [reactionTimes, setReactionTimes] = useState<number[]>([]);

  const averageTime =
    reactionTimes.length > 0
      ? (reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length)?.toFixed(2)
      : null;

  const isPaused = !isRunning && !gameOver;

  const handlePress = useCallback(
    (cell: CellModel) => {
      if (gameOver) return;

      if (cell.isOdd) {
        if (!found.includes(cell.id)) {
          const newFound = [...found, cell.id];
          setFound(newFound);

          if (newFound.length === 2) {
            stop();

            setReactionTimes((prev) => {
              const numericTime = Number(time);
              const updated = [...prev, numericTime];
              const minTime = Math.min(...updated);
              setBestTime(minTime);
              return updated;
            });

            setScore((prev) => prev + 1);

            setTimeout(() => {
              setBoard(generateRound());
              setFound([]);
              reset();
              start();
            }, 400);
          }
        }
      } else {
        setTimeout(
          () =>
            router.push({
              pathname: '/spot-difference/result',
              params: {
                result: score,
                average: averageTime,
                bestTime: bestTime,
              },
            }),
          1000,
        );
        setWrongCell(cell.id);
        setGameOver(true);
        stop();
      }
    },
    [bestTime, found, gameOver, reset, router, start, stop, time],
  );

  const restartGame = () => {
    setScore(0);
    setFound([]);
    setWrongCell(null);
    setGameOver(false);
    setBoard(generateRound());

    setReactionTimes([]);
    setBestTime(null);

    reset();
    start();
  };

  const iconNameByDir = useMemo(
    () =>
      ({
        up: 'ArrowUp',
        down: 'ArrowDown',
        left: 'ArrowLeft',
        right: 'ArrowRight',
      }) as const,
    [],
  );

  const pauseToggle = () => {
    if (isRunning) {
      onPause();
    } else {
      resume();
    }
  };

  useEffect(() => {
    setBoard(generateRound());
    reset();
    start();
  }, []);

  useFocusEffect(
    useCallback(() => {
      return () => {
        restartGame();
      };
    }, []),
  );

  return (
    <GradientScreenWrapper theme={theme} scrollable={false}>
      <ScreenHeader
        title="Spot the Difference"
        theme={theme}
        className="mb-6 !px-0"
        rightIconName={isPaused ? 'Play' : 'Pause'}
        onRightPress={pauseToggle}
        showRightButton
      />

      <View className="flex-row justify-between px-10">
        <View className="flex-row items-end justify-start gap-2">
          <Text className="text-xl font-bold dark:text-white">Score: </Text>
          <Text className="text-3xl font-[900] text-primary-500">{score}</Text>
        </View>
        <View className="flex-col items-end justify-start gap-1">
          <View className="flex-row items-end gap-2">
            <Text className="text-xl font-bold dark:text-white">Time:</Text>
            <Text className="text-3xl font-[900] text-primary-500">
              {reactionTimes[reactionTimes.length - 1] || ' - '}s
            </Text>
          </View>
        </View>
      </View>

      <View className="h-[60%] flex-row items-center justify-center pt-10">
        {isPaused ? (
          <View className="absolute inset-0 items-center justify-center">
            <View className="rounded-2xl bg-black/25 p-14">
              <Text className="text-2xl font-bold text-white">Paused</Text>
            </View>
          </View>
        ) : (
          <View className="max-w-96 flex-row flex-wrap justify-center gap-5">
            {board.map((cell) => {
              const isFound = found.includes(cell.id);
              const isOdd = cell.isOdd;
              const isWrong = wrongCell === cell.id;
              const isHighlighted = isWrong || (gameOver && isOdd);

              let bgClass = 'dark:bg-gray-800/50 bg-gray-800/10 ';
              if (isFound) bgClass = 'opacity-0';
              if (isWrong) bgClass = 'bg-interactive-danger-light';
              if (gameOver && isOdd) bgClass = 'bg-red-300';

              return (
                <Pressable
                  key={cell.id}
                  onPress={() => handlePress(cell)}
                  className={`h-20 w-20 items-center justify-center rounded-lg p-2 ${bgClass}`}
                >
                  {cell.shape === 'arrow' && cell.direction && (
                    <Icon
                      name={iconNameByDir[cell.direction]}
                      size={22}
                      color={isHighlighted ? '#FFFFFF' : (cell.color ?? '#2FB8FF')}
                    />
                  )}

                  {cell.shape === 'circle' && (
                    <View
                      className="h-7 w-7 rounded-full"
                      style={{
                        backgroundColor: isHighlighted ? '#FFFFFF' : (cell.color ?? '#2FB8FF'),
                      }}
                    />
                  )}

                  {cell.shape === 'square' && (
                    <View
                      className="h-7 w-7 rounded-sm"
                      style={{
                        backgroundColor: isHighlighted ? '#FFFFFF' : (cell.color ?? '#2FB8FF'),
                      }}
                    />
                  )}
                </Pressable>
              );
            })}
          </View>
        )}
      </View>
    </GradientScreenWrapper>
  );
};
