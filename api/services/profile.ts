import { Profile } from '../../hooks/useProfile';
import { apiClient } from '../clients';

export const getProfile = async (): Promise<Profile> => {
  const { data } = await apiClient.get<{ success: boolean; data: Profile }>('/user/profile', {
    headers: {
      'Cache-Control': 'no-cache',
      Pragma: 'no-cache',
    },
  });
  return data.data;
};

export const updateProfile = async (payload: Partial<Profile>): Promise<Profile> => {
  const { data } = await apiClient.patch<{ success: boolean; data: Profile }>(
    '/user/profile',
    payload,
    {
      headers: {
        'Cache-Control': 'no-cache',
        Pragma: 'no-cache',
      },
    },
  );
  return data.data;
};

export const uploadAvatar = async (file: {
  uri: string;
  name: string;
  type: string;
}): Promise<string> => {
  const formData = new FormData();
  formData.append('avatar', {
    uri: file.uri,
    name: file.name,
    type: file.type,
  } as any);
  try {
    const { data } = await apiClient.post<{ success: boolean; avatar_url: string }>(
      '/user/profile/avatar',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Cache-Control': 'no-cache',
          Pragma: 'no-cache',
        },
        timeout: 30000,
      },
    );
    return data.avatar_url;
  } catch (error) {
    console.error('Avatar upload error:', error);
    throw error;
  }
};

export const deleteAvatar = async (): Promise<void> => {
  try {
    await apiClient.delete('/user/profile/avatar');
  } catch (error) {
    console.error('Failed to delete avatar:', error);
    throw error;
  }
};
