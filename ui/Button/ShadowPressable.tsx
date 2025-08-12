import React, { PropsWithChildren, useRef } from 'react';
import { Pressable, Animated, Text, ViewStyle } from 'react-native';

import { RaisedWrapper, SunkenWrapper } from '@/ui';
import { useThemeSwitcher } from '@/context/ThemeContext';
import { cn } from '@/utils/classnames';

type ShadowPressableProps = {
  onPress?: () => void;
  style?: ViewStyle;
  children?: React.ReactNode;
  className?: string;
} & PropsWithChildren;

export const ShadowPressable: React.FC<ShadowPressableProps> = ({
  onPress,
  style,
  children,
  className,
}) => {
  const { theme } = useThemeSwitcher();
  const scale = useRef(new Animated.Value(1)).current;

  const WrapperWithShadow = ({
    pressed,
    children,
  }: {
    pressed: boolean;
    children: React.ReactNode;
    className?: string;
  }) => {
    const Wrapper = pressed ? SunkenWrapper : RaisedWrapper;
    return (
      <Wrapper
        borderRadius={20}
        theme={theme}
        level={1}
        className={cn('!w-full !p-4', className)}
        style={{
          opacity: 0.9,
        }}
      >
        {children}
      </Wrapper>
    );
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => {
        Animated.spring(scale, {
          toValue: 0.96,
          useNativeDriver: true,
        }).start();
      }}
      onPressOut={() => {
        Animated.spring(scale, {
          toValue: 1,
          friction: 3,
          useNativeDriver: true,
        }).start();
      }}
    >
      {({ pressed }) => (
        <Animated.View style={[{ transform: [{ scale }], width: '100%' }, style]}>
          <WrapperWithShadow className={className} pressed={pressed}>
            {children}
          </WrapperWithShadow>
        </Animated.View>
      )}
    </Pressable>
  );
};
