import React, { useCallback, useRef, useState } from 'react';
import { Text, View } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { TouchableWithoutFeedback } from '@gorhom/bottom-sheet';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { GradientScreenWrapper } from '@/ui';
import { LightRow, ScreenHeader } from '@/components';
import { useStopwatch } from '@/hooks/useStopwatch';
import type { LightState } from '@/ui';

export const ReactionTestScreen = () => {
  const { theme } = useThemeSwitcher();
  const [lights, setLights] = useState<LightState[]>(Array(5).fill('idle'));
  const [canTap, setCanTap] = useState(false);
  const [isFalseStart, setIsFalseStart] = useState(false);
  const router = useRouter();

  const { time, start, stop, reset } = useStopwatch();

  const timeoutsRef = useRef<number[]>([]);

  const clearAllTimeouts = () => {
    timeoutsRef.current.forEach((t) => clearTimeout(t));
    timeoutsRef.current = [];
  };

  const startSequence = () => {
    clearAllTimeouts();
    stop();
    reset();
    setIsFalseStart(false);
    setCanTap(false);
    setLights(Array(5).fill('idle'));

    const step = (idx: number) => {
      setLights((prev) => {
        const next = [...prev];
        next[idx] = 'ready';
        return next;
      });

      if (idx < 4) {
        const t = setTimeout(() => step(idx + 1), 1000);
        timeoutsRef.current.push(t);
      } else {
        const delay = Math.random() * 2000 + 1000;
        const t = setTimeout(() => {
          setLights(Array(5).fill('idle'));
          setCanTap(true);
          start();
        }, delay);
        timeoutsRef.current.push(t);
      }
    };

    step(0);
  };

  const handleTap = () => {
    if (isFalseStart) {
      clearAllTimeouts();
      stop();
      reset();
      setLights(Array(5).fill('idle'));
      setIsFalseStart(false);
      setCanTap(false);

      const t = setTimeout(() => startSequence(), 300);
      timeoutsRef.current.push(t);
      return;
    }

    if (canTap) {
      stop();
      setCanTap(false);
      router.push({
        pathname: '/reaction/result',
        params: { result: time.toString() },
      });
      return;
    }

    clearAllTimeouts();
    stop();
    reset();
    setIsFalseStart(true);
    setLights(Array(5).fill('fail'));
  };

  useFocusEffect(
    useCallback(() => {
      const t = setTimeout(() => {
        startSequence();
      }, 1000);
      timeoutsRef.current.push(t);

      return () => clearAllTimeouts();
    }, []),
  );

  return (
    <GradientScreenWrapper theme={theme} scrollable={false}>
      <ScreenHeader title="Reaction Test" theme={theme} className="mb-10" />

      <TouchableWithoutFeedback onPressIn={handleTap} className="w-full">
        <View className="relative h-screen max-h-screen w-full justify-center px-8 pb-64">
          {isFalseStart ? (
            <View className="absolute top-4 !w-screen pb-64">
              <Text className="  !w-screen px-16 text-center text-4xl font-bold leading-[3rem] text-interactive-danger-dark">
                FALSE START!
              </Text>
              <Text className=" mb-4 !w-screen px-16 text-center text-2xl font-bold leading-[3rem] dark:text-white">
                Tap to try again
              </Text>
            </View>
          ) : (
            <Text className="absolute top-4 mb-4 !w-screen px-16 text-center text-4xl font-bold leading-[3rem] text-primary-500">
              {canTap ? 'TAP NOW!' : 'Wait for ALL lights to turn OFF'}
            </Text>
          )}
          <LightRow stateArray={lights} />
        </View>
      </TouchableWithoutFeedback>
    </GradientScreenWrapper>
  );
};
