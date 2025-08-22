import { View } from 'react-native';

type BlocksLayerProps = {
  width: number;
  pattern: 0 | 1;
  numSegments: number;
  blockHeight: number;
};

export const BlocksLayer = ({ width, pattern, numSegments, blockHeight }: BlocksLayerProps) => {
  if (width === 0) return null;
  const segmentWidth = width / numSegments;
  const blocks = [];

  for (let s = 0; s < numSegments; s++) {
    if (s % 2 !== pattern) continue;
    blocks.push(
      <View
        key={s}
        className="absolute rounded-full bg-[#FF9500]"
        style={{
          left: s * segmentWidth + 4,
          width: segmentWidth + 4,
          height: blockHeight * 0.7,
          bottom: blockHeight * 0.3,
        }}
      />,
    );
  }

  return (
    <View className="absolute bottom-0 left-0 right-0" style={{ height: blockHeight }}>
      {blocks}
    </View>
  );
};
