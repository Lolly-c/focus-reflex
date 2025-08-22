import { memo } from 'react';
import { View } from 'react-native';

import { DotType } from '@/screens/PrecisionDropGameScreen';

type DotProps = {
  dot: DotType;
};

export const DotView = memo(({ dot }: DotProps) => {
  const color = dot.status === 'hit' ? 'bg-red-500' : 'bg-gray-500 dark:bg-white';
  return (
    <View
      className={`absolute rounded-full ${color}`}
      style={{
        width: dot.r * 2,
        height: dot.r * 2,
        left: dot.x - dot.r,
        top: dot.y - dot.r,
      }}
    />
  );
});
