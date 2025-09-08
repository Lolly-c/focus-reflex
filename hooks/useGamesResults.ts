import { useQuery, useMutation } from '@tanstack/react-query';
import {
  getReactionTest,
  saveReactionTest,
  getReactionTestStats,
  getRapidFire,
  saveRapidFire,
  getPrecisionDrop,
  savePrecisionDrop,
  getSpotTheDifference,
  saveSpotTheDifference,
} from '../api/services/games';
import { queryClient } from '../api/queryClient';
import { PushService } from '../api/services/pushService';

// ==== Reaction Test ====
export const useReactionTest = (limit = 10, offset = 0) =>
  useQuery({
    queryKey: ['reaction-test', limit, offset],
    queryFn: () => getReactionTest(limit, offset),
  });

export const useSaveReactionTest = () =>
  useMutation({
    mutationFn: saveReactionTest,
    onSuccess: async (data) => {
      queryClient.invalidateQueries({ queryKey: ['reaction-test'] });
      await PushService.sendGameNotification('reaction-test', 'Great reaction time! Keep practicing to improve.', {
        time: data.time,
        score: data.time,
      });
    },
  });

export const useReactionTestStats = () =>
  useQuery({
    queryKey: ['reaction-test-stats'],
    queryFn: getReactionTestStats,
  });

// ==== Rapid Fire ====
export const useRapidFire = (limit = 10, offset = 0) =>
  useQuery({
    queryKey: ['rapid-fire', limit, offset],
    queryFn: () => getRapidFire(limit, offset),
  });

export const useSaveRapidFire = () =>
  useMutation({
    mutationFn: saveRapidFire,
    onSuccess: async (data) => {
      queryClient.invalidateQueries({ queryKey: ['rapid-fire'] });
      await PushService.sendGameNotification('rapid-fire', 'Great job! New level unlocked.', {
        score: data.score,
        level: data.score,
      });
    },
  });

// ==== Precision Drop ====
export const usePrecisionDrop = (limit = 10, offset = 0) =>
  useQuery({
    queryKey: ['precision-drop', limit, offset],
    queryFn: () => getPrecisionDrop(limit, offset),
  });

export const useSavePrecisionDrop = () =>
  useMutation({
    mutationFn: savePrecisionDrop,
    onSuccess: async (data) => {
      queryClient.invalidateQueries({ queryKey: ['precision-drop'] });
      await PushService.sendGameNotification('precision-drop', 'Great job! New level unlocked.', {
        score: data.score,
        level: data.score,
      });
      
      if (data.score > 50) {
        await PushService.sendAchievementNotification('Seven-day streak', 'You trained 7 days in a row!');
      }
    },
  });

// ==== Spot the Difference ====
export const useSpotTheDifference = (limit = 10, offset = 0) =>
  useQuery({
    queryKey: ['spot-the-difference', limit, offset],
    queryFn: () => getSpotTheDifference(limit, offset),
  });

export const useSaveSpotTheDifference = () =>
  useMutation({
    mutationFn: saveSpotTheDifference,
    onSuccess: async (data) => {
      queryClient.invalidateQueries({ queryKey: ['spot-the-difference'] });
      await PushService.sendGameNotification('spot-the-difference', 'Great job! New level unlocked.', {
        score: data.score,
        level: data.score,
      });
    },
  });
