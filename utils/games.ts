import { parseISO, subDays, format } from 'date-fns';

type ScoreItem = { score?: number | string | null; hardMode?: { score?: number | string | null } };
type AverageItem = {
  lastGameAverageTime?: number | string | null;
  hardMode?: { lastGameAverageTime?: number | string | null };
};
type StatsItem = { time?: number | null; date: string; dayName: string };

export const extractScores = (data?: ScoreItem[], isHard = false): number[] => {
  if (!data?.length) return [];
  return data
    .map((item) => {
      if (isHard) return item.hardMode?.score != null ? +item.hardMode.score : null;
      return item.score != null ? +item.score : null;
    })
    .filter((n): n is number => n != null);
};

export const extractAverageTimes = (data?: AverageItem[], isHard = false): number[] => {
  if (!data?.length) return [];
  return data
    .map((item) => {
      if (isHard)
        return item.hardMode?.lastGameAverageTime != null
          ? +item.hardMode.lastGameAverageTime
          : null;
      return item.lastGameAverageTime != null ? +item.lastGameAverageTime : null;
    })
    .filter((n): n is number => n != null);
};

export const buildDaysLabels = (statsData?: StatsItem[]): string[] => {
  if (!statsData?.length) return [];

  const valid = statsData.filter((item) => item.time != null);
  if (!valid.length) return [];

  if (valid.length === 1) {
    const date = parseISO(valid[0].date);
    return [format(subDays(date, 1), 'EEE'), valid[0].dayName];
  }

  return valid.map((item) => item.dayName);
};
