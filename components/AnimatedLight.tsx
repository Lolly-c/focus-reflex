import { Light, LightState } from '@/ui';
import { getRandomBgColor } from '@/utils/colors';
import { useEffect } from 'react';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

type AnimatedLightProps = {
  x?: number;
  y?: number;
  state: LightState;
  trigger: number;
};
export const AnimatedLight = ({ x, y, state, trigger }: AnimatedLightProps) => {
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    scale.value = withTiming(1, { duration: 300 });
    opacity.value = withTiming(1, { duration: 300 });

    return () => {
      scale.value = 0.9;
      opacity.value = 0.9;
    };
  }, [trigger]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[{ position: 'absolute', left: x, top: y }, animatedStyle]}>
      <Light state={state} randomBg={getRandomBgColor()} />
    </Animated.View>
  );
};
