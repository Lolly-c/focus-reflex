import { apiClient } from '../clients';

// ==== Types ====

export type ReactionTestResult = {
  id: string;
  user_id: string;
  time: number;
  date: string;
  created_at: string;
};

export type ReactionTestStat = {
  time: number | null;
  date: string;
  dayName: string;
  timeInSeconds: number | null;
};

export type RapidFireResult = {
  id: string;
  user_id: string;
  score?: number | null;
  lastGameAverageTime?: number | null;
  hardMode?: {
    score?: number | null;
    lastGameAverageTime?: number | null;
  };
  date: string;
  created_at: string;
};

export type PrecisionDropResult = {
  id: string;
  user_id: string;
  score: number;
  date: string;
  created_at: string;
};

export type SpotTheDifferenceResult = {
  id: string;
  user_id: string;
  score: number;
  last_game_average_time?: number | null;
  date: string;
  created_at: string;
};

// ==== Reaction Test API ====

export const saveReactionTest = async (payload: { time: number }): Promise<ReactionTestResult> => {
  const { data } = await apiClient.post<{ success: boolean; data: ReactionTestResult }>(
    '/games/reaction-test',
    payload,
  );
  return data.data;
};

export const getReactionTest = async (limit = 10, offset = 0): Promise<ReactionTestResult[]> => {
  const { data } = await apiClient.get<{ success: boolean; data: ReactionTestResult[] }>(
    `/games/reaction-test?limit=${limit}&offset=${offset}`,
  );
  return data.data;
};

export const getReactionTestStats = async (): Promise<ReactionTestStat[]> => {
  const { data } = await apiClient.get<{ success: boolean; data: ReactionTestStat[] }>(
    '/games/reaction-test/stats',
  );
  return data.data;
};

// ==== Rapid Fire API ====

export const saveRapidFire = async (payload: {
  score?: number | null;
  lastGameAverageTime?: number | null;
  hardMode?: { score?: number; lastGameAverageTime?: number };
}): Promise<RapidFireResult> => {
  const { data } = await apiClient.post<{ success: boolean; data: RapidFireResult }>(
    '/games/rapid-fire',
    payload,
  );
  return data.data;
};

export const getRapidFire = async (limit = 10, offset = 0): Promise<RapidFireResult[]> => {
  const { data } = await apiClient.get<{ success: boolean; data: RapidFireResult[] }>(
    `/games/rapid-fire?limit=${limit}&offset=${offset}`,
  );
  return data.data;
};

// ==== Precision Drop API ====

export const savePrecisionDrop = async (payload: {
  score: number;
}): Promise<PrecisionDropResult> => {
  const { data } = await apiClient.post<{ success: boolean; data: PrecisionDropResult }>(
    '/games/precision-drop',
    payload,
  );
  return data.data;
};

export const getPrecisionDrop = async (limit = 10, offset = 0): Promise<PrecisionDropResult[]> => {
  const { data } = await apiClient.get<{ success: boolean; data: PrecisionDropResult[] }>(
    `/games/precision-drop?limit=${limit}&offset=${offset}`,
  );
  return data.data;
};

// ==== Spot the Difference API ====

export const saveSpotTheDifference = async (payload: {
  score: number;
  lastGameAverageTime?: number;
}): Promise<SpotTheDifferenceResult> => {
  const { data } = await apiClient.post<{ success: boolean; data: SpotTheDifferenceResult }>(
    '/games/spot-the-difference',
    payload,
  );
  return data.data;
};

export const getSpotTheDifference = async (
  limit = 10,
  offset = 0,
): Promise<SpotTheDifferenceResult[]> => {
  const { data } = await apiClient.get<{ success: boolean; data: SpotTheDifferenceResult[] }>(
    `/games/spot-the-difference?limit=${limit}&offset=${offset}`,
  );
  return data.data;
};
