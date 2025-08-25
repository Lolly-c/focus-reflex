export const randInt = (n: number) => Math.floor(Math.random() * n);

export const sample = <T>(arr: T[]): T => arr[randInt(arr.length)];

export const sampleExcept = <T>(arr: T[], not: T): T => {
  const pool = arr.filter((x) => x !== not);
  return sample(pool);
};

export const pickTwoDistinctIdx = (size: number) => {
  const a = randInt(size);
  let b = randInt(size);
  while (b === a) b = randInt(size);
  return [a, b] as const;
};

export const pickTwoDistinctFrom = <T>(arr: T[], not: T): [T, T] => {
  const pool = arr.filter((x) => x !== not);
  const first = sample(pool);
  const secondPool = pool.filter((x) => x !== first);
  return [first, sample(secondPool)] as const;
};
