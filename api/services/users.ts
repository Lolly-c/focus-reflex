import { apiClient } from '../clients';
import { UserData, userSchema } from '../schemas/user';

export const getUser = async (): Promise<UserData> => {
  const res = await apiClient.get('/user/me');
  return userSchema.parse(res.data);
};

export const updateAvatar = async (avatarUrl: string): Promise<UserData> => {
  const res = await apiClient.put('/user/avatar', { avatarUrl });
  return userSchema.parse(res.data);
};
