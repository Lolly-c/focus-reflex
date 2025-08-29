import { useRef, useState, useEffect, useMemo, useCallback } from 'react';
import { Text, View, ActivityIndicator } from 'react-native';
import BottomSheet from '@gorhom/bottom-sheet';

import { safeMax } from '@/utils/math';
import { useRapidFire } from '@/hooks/useGamesResults';
import { useImagePicker } from '@/hooks/useImagePicker';
import { useThemeSwitcher } from '@/context/ThemeContext';
import { Button, GradientScreenWrapper, GlassModal } from '@/ui';
import { useProfile, useUploadAvatar } from '@/hooks/useProfile';
import { extractAverageTimes, extractScores } from '@/utils/games';
import { ScreenHeader, Avatar, StatisticModal } from '@/components';

export const ProfileScreen = () => {
  const {
    data: rapidFireData,
    isLoading: rapidFireLoading,
    refetch: rapidFireRefetch,
  } = useRapidFire();

  const bottomSheetRef = useRef<BottomSheet>(null);
  const [isOpenModal, setIsOpenModal] = useState(false);

  const { theme } = useThemeSwitcher();
  const { image, pickImage } = useImagePicker();

  const { data, isLoading, refetch: refetchProfile } = useProfile();
  const { mutate: uploadAvatarMutation } = useUploadAvatar();

  const toggleBottomSheet = () => {
    setIsOpenModal(true);
    bottomSheetRef.current?.snapToIndex?.(0);
  };

  const handleUploadAvatar = useCallback(() => {
    if (image) {
      uploadAvatarMutation({
        uri: image,
        name: `avatar.jpg`,
        type: 'image/jpeg',
      });
    }
  }, [image]);

  const rapidFireScores = useMemo(
    () => (rapidFireLoading ? [] : extractScores(rapidFireData)),
    [rapidFireLoading, rapidFireData],
  );

  const rapidFireHardScores = useMemo(
    () => (rapidFireLoading ? [] : extractScores(rapidFireData, true)),
    [rapidFireLoading, rapidFireData],
  );

  const rapidFireAvg = useMemo(
    () => (rapidFireLoading ? [] : extractAverageTimes(rapidFireData)),
    [rapidFireLoading, rapidFireData],
  );

  const rapidFireHardAvg = useMemo(
    () => (rapidFireLoading ? [] : extractAverageTimes(rapidFireData, true)),
    [rapidFireLoading, rapidFireData],
  );

  const bestRapidFire = safeMax(rapidFireScores);
  const bestRapidFireHard = safeMax(rapidFireHardScores);

  const dateJoined = useMemo(
    () =>
      data?.created_at
        ? new Date(data.created_at).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })
        : '...',
    [data?.created_at],
  );

  const avatarUrl = useMemo(() => {
    if (image || data?.avatar_url) {
      return image || `${data?.avatar_url}?t=${Date.now()}`;
    }
  }, [image, data?.avatar_url]);

  useEffect(() => {
    handleUploadAvatar();
  }, [image]);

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

  return (
    <>
      <GradientScreenWrapper theme={theme} onRefresh={refetchProfile}>
        <ScreenHeader title="Profile" theme={theme} />
        <View className="mb-6 items-center justify-center">
          <Avatar theme={theme} imageUrl={avatarUrl} onPress={pickImage} isLoading={isLoading} />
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
          normalHighScore={bestRapidFire || '-'}
          normalAverage={rapidFireAvg[0] || '-'}
          hardHighScore={bestRapidFireHard || '-'}
          hardAverage={rapidFireHardAvg[0] || '-'}
        />
      </GlassModal>
    </>
  );
};
