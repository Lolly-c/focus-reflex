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

export const tpl_arrowsWithShapesOdd = (): CellModel[] => {
  const baseDir = sample(DIRECTIONS);
  const board = makeBoard({ shape: 'arrow', direction: baseDir, color: '#60D2FA' });
  const [i1, i2] = pickTwoDistinctIdx(board.length);
  board[i1] = { id: `odd-${i1}`, shape: 'circle', isOdd: true, color: '#E74C3C' };
  board[i2] = { id: `odd-${i2}`, shape: 'square', isOdd: true, color: '#E74C3C' };
  return board;
};

export const tpl_allCirclesTwoSquares = (): CellModel[] => {
  const baseColor = '#60D2FA';
  const board = makeBoard({ shape: 'circle', color: baseColor });
  const [i1, i2] = pickTwoDistinctIdx(board.length);
  [i1, i2].forEach(
    (i) => (board[i] = { id: `odd-${i}`, shape: 'square', isOdd: true, color: baseColor }),
  );
  return board;
};

export const tpl_allSquaresArrowAndCircle = (): CellModel[] => {
  const baseColor = '#60D2FA';
  const board = makeBoard({ shape: 'square', color: baseColor });
  const [i1, i2] = pickTwoDistinctIdx(board.length);
  board[i1] = {
    id: `odd-${i1}`,
    shape: 'arrow',
    direction: sample(DIRECTIONS),
    isOdd: true,
    color: baseColor,
  };
  board[i2] = { id: `odd-${i2}`, shape: 'circle', isOdd: true, color: baseColor };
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

export const tpl_squaresWithOneArrowAndOneCircle = (): CellModel[] => {
  const board = makeBoard({ shape: 'square', color: sample(COLORS) });
  const [i1, i2] = pickTwoDistinctIdx(board.length);
  board[i1] = {
    id: `odd-${i1}`,
    shape: 'arrow',
    direction: sample(DIRECTIONS),
    isOdd: true,
    color: sample(COLORS),
  };
  board[i2] = {
    id: `odd-${i2}`,
    shape: 'circle',
    isOdd: true,
    color: sample(COLORS),
  };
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

export const tpl_arrowAndShapeOdd = (): CellModel[] => {
  const baseDir = sample(DIRECTIONS);
  const board = makeBoard({ shape: 'arrow', direction: baseDir, color: sample(COLORS) });

  const [i1, i2] = pickTwoDistinctIdx(board.length);

  board[i1] = {
    ...board[i1],
    id: `odd-${i1}`,
    direction: sampleExcept(DIRECTIONS, baseDir),
    isOdd: true,
    color: sample(COLORS),
  };

  const shape = Math.random() > 0.5 ? 'circle' : 'square';
  board[i2] = {
    id: `odd-${i2}`,
    shape,
    isOdd: true,
    color: sample(COLORS),
  };

  return board;
};

export const tpl_oppositeArrowAndShapeOdd = (): CellModel[] => {
  const baseDir = sample(DIRECTIONS);
  const oppositeDir = DIRECTIONS[(DIRECTIONS.indexOf(baseDir) + 2) % DIRECTIONS.length];
  const board = makeBoard({ shape: 'arrow', direction: baseDir, color: sample(COLORS) });

  const [i1, i2] = pickTwoDistinctIdx(board.length);

  board[i1] = {
    ...board[i1],
    id: `odd-${i1}`,
    direction: oppositeDir,
    isOdd: true,
    color: sample(COLORS),
  };

  const shape = Math.random() > 0.5 ? 'circle' : 'square';
  board[i2] = {
    id: `odd-${i2}`,
    shape,
    isOdd: true,
    color: sample(COLORS),
  };

  return board;
};
export const ROUND_TEMPLATES: Array<() => CellModel[]> = [
  tpl_arrowsTwoSameOdd,
  tpl_arrowsTwoDifferentOdd,
  tpl_arrowsWithShapesOdd,
  tpl_allCirclesTwoSquares,
  tpl_allSquaresArrowAndCircle,
  tpl_colorDecoy_arrows,
  tpl_squaresWithOneArrowAndOneCircle,
  tpl_arrowAndShapeOdd,
  tpl_oppositeArrowAndShapeOdd,
];
