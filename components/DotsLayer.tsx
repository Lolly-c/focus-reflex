import { memo } from 'react';

import { DotType } from '@/screens/PrecisionDropGameScreen';
import { DotView } from './DotView';

type DotsLayerProps = {
  dots: DotType[];
};

export const DotsLayer = memo(({ dots }: DotsLayerProps) => {
  return (
    <>
      {dots.map((d) => (
        <DotView key={d.id} dot={d} />
      ))}
    </>
  );
});
