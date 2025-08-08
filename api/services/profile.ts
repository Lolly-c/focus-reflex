import { apiClient } from '../clients';
import { profileSchema, ProfileData } from '../schemas/profile';

export const getProfile = async (): Promise<ProfileData> => {
  try {
    const res = await apiClient.get('/user/profile');
    return profileSchema.parse(res.data.data);
  } catch (error) {
    console.error('Failed to fetch profile:', error);
    throw error;
  }
};

export const updateProfile = async (data: Partial<ProfileData>): Promise<ProfileData> => {
  try {
    const res = await apiClient.patch('/user/profile', data);
    return profileSchema.parse(res.data.data);
  } catch (error) {
    console.error('Failed to update profile:', error);
    throw error;
  }
};

export const uploadAvatar = async (fileUri: string): Promise<string> => {
  try {
    const formData = new FormData();
    formData.append('avatar', {
      uri: fileUri,
      name: 'avatar.jpg',
      type: 'image/jpeg',
    } as any);

    const res = await apiClient.post('/user/profile/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    return res.data.avatar_url as string;
  } catch (error) {
    console.error('Failed to upload avatar:', error);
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
