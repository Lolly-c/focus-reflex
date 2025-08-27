import { CellModel, Direction } from '@/screens/SpotTheDifferenceGameScreen';
import { sample, sampleExcept, pickTwoDistinctIdx, pickTwoDistinctFrom } from './gameHelpers';

const GRID_CELLS = 16;
export const DIRECTIONS: Direction[] = ['up', 'right', 'down', 'left'];
export const COLORS = ['#60D2FA', '#2FB8FF', '#c4fe62', '#F1C40F', '#E67E22', '#c85d67', '#3E6DD5'];

const makeBoard = (base: Omit<CellModel, 'id' | 'isOdd'>, size = GRID_CELLS) =>
  Array.from({ length: size }, (_, i) => ({ ...base, id: `cell-${i}`, isOdd: false }));

export const tpl_arrowsTwoSameOdd = (): CellModel[] => {
  const baseDir = sample(DIRECTIONS);
  const oddDir = sampleExcept(DIRECTIONS, baseDir);
  const board = makeBoard({ shape: 'arrow', direction: baseDir, color: '#60D2FA' });
  const [i1, i2] = pickTwoDistinctIdx(board.length);
  [i1, i2].forEach(
    (i) => (board[i] = { ...board[i], id: `odd-${i}`, direction: oddDir, isOdd: true }),
  );
  return board;
};

export const tpl_arrowsTwoDifferentOdd = (): CellModel[] => {
  const baseDir = sample(DIRECTIONS);
  const [odd1, odd2] = pickTwoDistinctFrom(DIRECTIONS, baseDir);
  const board = makeBoard({ shape: 'arrow', direction: baseDir, color: '#60D2FA' });
  const [i1, i2] = pickTwoDistinctIdx(board.length);
  board[i1] = { ...board[i1], id: `odd-${i1}`, direction: odd1, isOdd: true };
  board[i2] = { ...board[i2], id: `odd-${i2}`, direction: odd2, isOdd: true };
  return board;
};

export const tpl_colorDecoy_arrows = (): CellModel[] => {
  const baseDir = sample(DIRECTIONS);
  const oddDir = sampleExcept(DIRECTIONS, baseDir);
  const board = makeBoard({ shape: 'arrow', direction: baseDir, color: '#60D2FA' });
  board.forEach((c, i) => (board[i] = { ...c, color: sample(COLORS) }));
  const [i1, i2] = pickTwoDistinctIdx(board.length);
  [i1, i2].forEach(
    (i) =>
      (board[i] = {
        ...board[i],
        id: `odd-${i}`,
        direction: oddDir,
        isOdd: true,
        color: sample(COLORS),
      }),
  );
  return board;
};

export const tpl_arrowsThreeSameOneOdd = (): CellModel[] => {
  const baseDir = sample(DIRECTIONS);
  const oppositeDir = DIRECTIONS[(DIRECTIONS.indexOf(baseDir) + 2) % DIRECTIONS.length];
  const board = makeBoard({ shape: 'arrow', direction: baseDir, color: sample(COLORS) });
  const i = Math.floor(Math.random() * board.length);
  board[i] = { ...board[i], id: `odd-${i}`, direction: oppositeDir, isOdd: true };
  return board;
};

export const ROUND_TEMPLATES: Array<() => CellModel[]> = [
  tpl_arrowsTwoSameOdd,
  tpl_arrowsTwoDifferentOdd,
  tpl_colorDecoy_arrows,
  tpl_arrowsThreeSameOneOdd,
];
