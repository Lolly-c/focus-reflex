import { useState } from 'react';
import { View, Pressable, Text, LayoutChangeEvent } from 'react-native';
import { useRouter } from 'expo-router';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { GradientScreenWrapper } from '@/ui';
import { ScreenHeader, DotsLayer, PauseOverlay, CountdownOverlay, BlocksLayer } from '@/components';
import { BLOCK_HEIGHT, NUM_SEGMENTS, usePrecisionDropGame } from '@/hooks/usePrecisionDropGame';

export type DotType = {
  id: string;
  x: number;
  y: number;
  r: number;
  status: 'falling' | 'hit' | 'scored';
  passedGate: boolean;
};
export const PrecisionDropGameScreen = () => {
  const { theme } = useThemeSwitcher();
  const router = useRouter();

  const [field, setField] = useState({ width: 0, height: 0 });

  const { dots, pattern, setPattern, score, gameOver, paused, countdown, onPause } =
    usePrecisionDropGame(field.width, field.height);

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setField({ width, height });
  };

  const togglePattern = () => {
    if (paused || gameOver || countdown !== null) return;
    setPattern(pattern === 0 ? 1 : 0);
  };

  return (
    <GradientScreenWrapper theme={theme} scrollable={false}>
      <ScreenHeader
        title="Precision Drop"
        theme={theme}
        className="mb-4"
        rightIconName={paused && !gameOver ? 'Play' : 'Pause'}
        onRightPress={onPause}
        onLeftPress={() => router.replace('/precision-drop')}
        showRightButton
      />

      <View className="left-4 top-5">
        <View className="w-full flex-row justify-between px-5 pr-10">
          <View className="flex-row items-end justify-start gap-2">
            <Text className="text-xl font-bold dark:text-white">Streak: </Text>
            <Text className="text-3xl font-[900] text-primary-500">{score}</Text>
          </View>
          <View className="flex-row items-center justify-center gap-2">
            <Text className="text-xl font-bold dark:text-white">Pattern:</Text>
            <View className="flex-row items-end justify-start gap-1">
              <View className="h-3 w-4 rounded-sm bg-primary-500" />
              <View className="h-3 w-3 rounded-full border-2 border-primary-500" />
              <View className="h-3 w-4 rounded-sm bg-primary-500" />
              <View className="h-3 w-3 rounded-full border-2 border-primary-500" />
              <View className="h-3 w-4 rounded-sm bg-primary-500" />
              <View className="h-3 w-3 rounded-full border-2 border-primary-500" />
            </View>
          </View>
        </View>
      </View>

      <Pressable className="flex-1" onLayout={onLayout} onPress={togglePattern}>
        <DotsLayer dots={dots} />

        <BlocksLayer
          width={field.width}
          pattern={pattern}
          numSegments={NUM_SEGMENTS}
          blockHeight={BLOCK_HEIGHT}
        />

        {paused && !gameOver && <PauseOverlay />}
        {countdown !== null && <CountdownOverlay countdown={countdown} />}
      </Pressable>
    </GradientScreenWrapper>
  );
};
