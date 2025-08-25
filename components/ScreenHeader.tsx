import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';

import { Icon, IconButton, IconName, RaisedWrapper, SunkenWrapper } from '@/ui';
import { cn } from '@/utils/classnames';

type ScreenHeaderProps = {
  title: string;
  theme: 'light' | 'dark';
  showLeftButton?: boolean;
  leftIconName?: IconName;
  onLeftPress?: () => void;
  showRightButton?: boolean;
  rightIconName?: IconName;
  onRightPress?: () => void;
  className?: string;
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
  className,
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
    <View style={{ marginVertical: 80 }} className={cn('w-full px-4', className)}>
      <View className="flex-row items-center justify-between px-5">
        {showLeftButton ? (
          renderButton(leftIconName, onLeftPress ?? (() => router.back()))
        ) : (
          <View style={{ width: 60 }} />
        )}

        <Text className="text-wrap  text-center text-3xl font-bold text-dark-gray-500 dark:text-white">
          {title}
        </Text>

        {showRightButton && rightIconName && onRightPress ? (
          renderButton(rightIconName, onRightPress)
        ) : (
          <View style={{ width: 60 }} />
        )}
      </View>
    </View>
  );
};
