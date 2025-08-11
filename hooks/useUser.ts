import { useQuery, useMutation } from '@tanstack/react-query';
import { getUser, updateAvatar } from '@/api/services/users';

export const useUser = () => {
  return useQuery({
    queryKey: ['user'],
    queryFn: getUser,
  });
};

export const useUpdateAvatar = () => {
  return useMutation({
    mutationFn: updateAvatar,
  });
};
