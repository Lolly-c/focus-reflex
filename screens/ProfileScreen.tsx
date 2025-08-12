import React, { useCallback, useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import BottomSheet from '@gorhom/bottom-sheet';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { getProfile } from '@/api/services/profile';
import { useThemeSwitcher } from '@/context/ThemeContext';
import { Button, GradientScreenWrapper } from '@/ui';
import { ScreenHeader, Avatar, StatisticModal } from '@/components';
import { useAuth } from '@/context/AuthProvider';
import GlassModal from '@/ui/GlassModal';

export const ProfileScreen = () => {
  const bottomSheetRef = useRef<BottomSheet>(null);

  const { theme } = useThemeSwitcher();
  const { logout } = useAuth();

  const { data, isLoading } = useQuery({
    queryKey: ['profile'],
    queryFn: getProfile,
  });

  const dateJoined = data?.created_at
    ? new Date(data.created_at).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '...';

  const handleSheetChanges = useCallback((index: number) => {
    console.log('handleSheetChanges', index);
  }, []);

  if (isLoading) {
    return (
      <GradientScreenWrapper theme={theme}>
        <ScreenHeader title="Profile" theme={theme} />
        <View className="flex-1 items-center justify-center">
          <Text className="text-lg text-light-gray-500 dark:text-white">Loading...</Text>
        </View>
      </GradientScreenWrapper>
    );
  }

  return (
    <GestureHandlerRootView>
      <GradientScreenWrapper theme={theme}>
        <ScreenHeader title="Profile" theme={theme} />
        <View className="mb-6 items-center justify-center">
          <Avatar theme={theme} imageUrl={data?.avatar_url} />
        </View>

        <View className="mb-12">
          <Text className="text-3xl font-bold text-light-gray-500 dark:text-white">
            Change Avatar
          </Text>
        </View>

        <View className="mb-28 w-full px-10">
          <Button
            text="Statistics"
            onPress={() => bottomSheetRef.current?.snapToIndex(0)}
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
          <Text className="text-primary-500">{dateJoined}</Text>
        </View>

        <View className="w-full px-10">
          <Button
            text="Manage Subscription"
            onPress={logout}
            variant="warning"
            theme={theme}
            fullWidth
            fontSize={24}
          />
        </View>
      </GradientScreenWrapper>
      <GlassModal ref={bottomSheetRef} snapPoints={['40%', '70%']} openIndex={1} isOpen={false}>
        <StatisticModal
          normalHighScore={45}
          normalAverage={150}
          hardHighScore={45}
          hardAverage={150}
        />
      </GlassModal>
    </GestureHandlerRootView>
  );
};
