import { PropsWithChildren, useState } from 'react';
import { Text, View } from 'react-native';
import Animated, { useSharedValue, withTiming, useAnimatedStyle } from 'react-native-reanimated';

import { RaisedWrapper, SunkenWrapper } from './Wrappers';
import { Icon } from './Icon';
import { IconButton } from './Button';
import { cn } from '@/utils/classnames';

type Props = {
  theme: 'light' | 'dark';
  open?: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  title?: string;
  subTitle?: string;
  children?: React.ReactNode;
  className?: string;
  heightCollapse?: number;
} & PropsWithChildren;

export const AccordionCard = ({
  theme,
  open,
  setOpen,
  title,
  subTitle,
  children,
  className,
  heightCollapse = 150,
}: Props) => {
  const height = useSharedValue(0);

  const toggle = () => {
    setOpen((prev) => !prev);
    height.value = withTiming(open ? 0 : heightCollapse, { duration: 300 });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    height: height.value,
    opacity: height.value / 150,
  }));

  return (
    <SunkenWrapper
      theme={theme}
      className={cn('!w-full !px-4 !py-10 dark:!bg-[#202122]', className)}
      borderRadius={40}
    >
      <View className="flex w-full flex-row items-center justify-between px-10">
        <View className="gap-2">
          <Text className="text-xl font-bold dark:text-white">{title}</Text>
          <Text className="text-3xl font-extrabold text-primary-500">{subTitle}</Text>
        </View>

        <SunkenWrapper level={1} size={60} borderRadius={80} theme={theme}>
          <IconButton
            onPress={toggle}
            theme={theme}
            icon={
              <Icon
                name={open ? 'ChevronUp' : 'ChevronDown'}
                size={24}
                color={theme === 'light' ? '#757E95' : '#EBEBF599'}
              />
            }
            size={59}
            variant="subtle"
          />
        </SunkenWrapper>
      </View>

      <Animated.View style={[{ overflow: 'hidden' }, animatedStyle]}>
        <View style={{ paddingTop: 16 }}>{children}</View>
      </Animated.View>
    </SunkenWrapper>
  );
};
