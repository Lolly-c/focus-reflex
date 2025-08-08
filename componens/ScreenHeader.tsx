import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';

import { Icon, IconButton, IconName, RaisedWrapper, SunkenWrapper } from '@/ui';

type ScreenHeaderProps = {
  title: string;
  theme: 'light' | 'dark';
  showLeftButton?: boolean;
  leftIconName?: IconName;
  onLeftPress?: () => void;
  showRightButton?: boolean;
  rightIconName?: IconName;
  onRightPress?: () => void;
};

export const ScreenHeader = ({
  title,
  theme,
  showLeftButton = true,
  leftIconName = 'ArrowLeft',
  onLeftPress,
  showRightButton = false,
  rightIconName,
  onRightPress,
}: ScreenHeaderProps) => {
  const router = useRouter();

  const renderButton = (iconName: IconName, onPress: () => void) => (
    <RaisedWrapper level={3} size={60} borderRadius={100} theme={theme}>
      <SunkenWrapper level={1} size={60} borderRadius={80} theme={theme}>
        <IconButton
          onPress={onPress}
          theme={theme}
          icon={
            <Icon name={iconName} size={24} color={theme === 'light' ? '#757E95' : '#EBEBF599'} />
          }
          size={60}
        />
      </SunkenWrapper>
    </RaisedWrapper>
  );

  return (
    <View className="my-20 w-full">
      <View className="flex-row items-center justify-between px-5">
        {/* Ліва кнопка */}
        {showLeftButton ? (
          renderButton(leftIconName, onLeftPress ?? (() => router.push('/')))
        ) : (
          <View style={{ width: 60 }} />
        )}

        {/* Заголовок */}
        <Text className="text-center text-3xl font-bold text-black dark:text-white">{title}</Text>

        {/* Права кнопка */}
        {showRightButton && rightIconName && onRightPress ? (
          renderButton(rightIconName, onRightPress)
        ) : (
          <View style={{ width: 60 }} />
        )}
      </View>
    </View>
  );
};
