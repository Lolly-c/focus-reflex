import React from 'react';
import { Pressable, Animated } from 'react-native';
import { IconButtonProps } from './types';
import { themes } from './themeConfig';
import { useIconButtonAnimation } from './useIconButtonAnimation';
import { IconButtonVariants } from './IconButtonVariants';

export const IconButton = ({
  onPress,
  theme = 'dark',
  icon,
  size = 80,
  variant = 'default',
}: IconButtonProps) => {
  const { scaleAnim, handlePressIn, handlePressOut } = useIconButtonAnimation();
  const current = themes[theme];

  return (
    <Pressable onPress={onPress} onPressIn={handlePressIn} onPressOut={handlePressOut}>
      {({ pressed }) => (
        <Animated.View
          className="items-center justify-center"
          style={{
            transform: [{ scale: scaleAnim }],
            height: size,
            width: size,
          }}
        >
          <IconButtonVariants
            variant={variant}
            theme={theme}
            size={size}
            icon={icon}
            current={current}
            pressed={pressed}
          />
        </Animated.View>
      )}
    </Pressable>
  );
};
