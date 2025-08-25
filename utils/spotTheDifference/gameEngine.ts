import { ROUND_TEMPLATES, tpl_arrowsTwoSameOdd } from './gameTemplates';
import { sample } from './gameHelpers';
import { CellModel } from '@/screens/SpotTheDifferenceGameScreen';

export const generateRound = (): CellModel[] => {
  const factory = sample(ROUND_TEMPLATES);
  const board = factory();
  const oddCount = board.filter((c) => c.isOdd).length;
  if (oddCount !== 2) return tpl_arrowsTwoSameOdd();
  return board;
};
