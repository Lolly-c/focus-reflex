import { Text, View } from 'react-native';

import { useThemeSwitcher } from '@/context/ThemeContext';
import { Button, GradientScreenWrapper } from '@/ui';
import { ScreenHeader, Avatar } from '@/componens';

export const ProfileScreen = () => {
  const { theme } = useThemeSwitcher();

  return (
    <GradientScreenWrapper theme={theme}>
      <ScreenHeader title="Profile" theme={theme} />
      <View className="mb-6 items-center justify-center">
        <Avatar theme={theme} />
      </View>

      <View className="mb-12">
        <Text className="text-3xl font-bold text-light-gray-500 dark:text-white">
          Change Avatar
        </Text>
      </View>

      <View className="mb-28 w-full px-10">
        <Button
          text="Statistics"
          onPress={() => {}}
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

      <View className="mb-8 px-10">
        <Text className="text-center text-xl font-bold text-light-gray-500 dark:text-white">
          Date Joined: <Text className="text-primary-500">January 10, 2024</Text>
        </Text>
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
  );
};
