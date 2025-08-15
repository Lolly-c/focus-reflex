import { useQuery, useMutation } from '@tanstack/react-query';
import { getProfile, updateProfile, uploadAvatar, deleteAvatar } from '../api/services/profile';
import { queryClient } from '../api/queryClient';

export type Profile = {
  user_id: string;
  first_name?: string;
  last_name?: string;
  username?: string;
  age?: number;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
};

export const useProfile = () => {
  return useQuery<Profile>({
    queryKey: ['profile'],
    queryFn: getProfile,
  });
};

export const useUpdateProfile = () => {
  return useMutation({
    mutationFn: updateProfile,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['profile'] }),
  });
};

export const useUploadAvatar = () => {
  return useMutation({
    mutationFn: uploadAvatar,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['profile'] }),
  });
};

export const useDeleteAvatar = () => {
  return useMutation({
    mutationFn: deleteAvatar,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['profile'] }),
  });
};
