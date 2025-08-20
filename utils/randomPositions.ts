import { LIGHT_SIZE, PADDING } from '@/constants/rapidFireConstant';
import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

type Position = { x: number; y: number };
export const generatePositions = (count: number): Position[] => {
  const positions: Position[] = [];
  while (positions.length < count) {
    const x = Math.random() * (SCREEN_WIDTH - LIGHT_SIZE - PADDING * 2) + PADDING;
    const y = Math.random() * (SCREEN_HEIGHT - LIGHT_SIZE - 300);

    const overlap = positions.some(
      (pos) => Math.abs(pos.x - x) < LIGHT_SIZE * 1.2 && Math.abs(pos.y - y) < LIGHT_SIZE * 1.2,
    );

    if (!overlap) {
      positions.push({ x, y });
    }
  }
  return positions;
};
