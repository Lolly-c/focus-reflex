import { useRef, useState, useEffect, useId } from 'react';
import { Text, View, Alert, ActivityIndicator } from 'react-native';
import BottomSheet from '@gorhom/bottom-sheet';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { Button, GradientScreenWrapper, GlassModal } from '@/ui';
import { ScreenHeader, Avatar, StatisticModal } from '@/components';
import { useImagePicker } from '@/hooks/useImagePicker';
import { useProfile, useUploadAvatar } from '@/hooks/useProfile';

export const ProfileScreen = () => {
  const id = useId();
  const bottomSheetRef = useRef<BottomSheet>(null);
  const [isOpenModal, setIsOpenModal] = useState(false);

  const dateNow = new Date().toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const { theme } = useThemeSwitcher();
  const { image, pickImage, setImage } = useImagePicker();

  const { data, isLoading, refetch: refetchProfile, isRefetching } = useProfile();
  const { mutate: uploadAvatarMutation, isPending: isLoadingAvatar } = useUploadAvatar();

  const dateJoined = data?.created_at
    ? new Date(data.created_at).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '...';

  const handleUploadAvatar = () => {
    if (image) {
      uploadAvatarMutation({
        uri: image,
        name: `avatar-${dateNow}.jpg`,
        type: 'image/jpeg',
      });
    }
  };

  useEffect(() => {
    handleUploadAvatar();
  }, [image]);

  useEffect(() => {
    refetchProfile();
  }, []);

  if (isLoading) {
    return (
      <GradientScreenWrapper theme={theme}>
        <ScreenHeader title="Profile" theme={theme} />
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color={'#2FB8FF'} />
        </View>
      </GradientScreenWrapper>
    );
  }

  const toggleBottomSheet = () => {
    setIsOpenModal(true);
    bottomSheetRef.current?.snapToIndex?.(0);
  };

  return (
    <>
      <GradientScreenWrapper theme={theme} onRefresh={refetchProfile}>
        <ScreenHeader title="Profile" theme={theme} />
        <View className="mb-6 items-center justify-center">
          <Avatar
            theme={theme}
            imageUrl={image || `${data?.avatar_url}?t=${Date.now()}`}
            onPress={pickImage}
            isLoading={isLoadingAvatar || isRefetching}
          />
        </View>

        <View className="mb-12">
          <Text className="text-3xl font-bold text-light-gray-500 dark:text-white">
            Change Avatar
          </Text>
        </View>

        <View className="mb-28 w-full px-10">
          <Button
            text="Statistics"
            onPress={toggleBottomSheet}
            variant="secondary"
            theme={theme}
            iconStart="Statistics"
            iconEnd="ChevronRight"
            iconEndColor="#757E95"
            height={64}
            iconSize={20}
            fontSize={20}
            fullWidth
          />
        </View>

        <View className="mb-8 flex-row items-center gap-2 px-10">
          <Text className="text-center text-xl font-bold text-light-gray-500 dark:text-white">
            Date Joined:
          </Text>
          <Text className="text-xl font-semibold text-primary-500">{dateJoined}</Text>
        </View>

        <View className="w-full px-10">
          <Button
            text="Manage Subscription"
            onPress={() => {}}
            variant="warning"
            theme={theme}
            fullWidth
            fontSize={24}
          />
        </View>
      </GradientScreenWrapper>

      <GlassModal
        ref={bottomSheetRef}
        snapPoints={['40%', '70%']}
        openIndex={1}
        isOpen={isOpenModal}
        onClose={() => setIsOpenModal(false)}
      >
        <StatisticModal
          normalHighScore={45}
          normalAverage={150}
          hardHighScore={45}
          hardAverage={150}
        />
      </GlassModal>
    </>
  );
};
