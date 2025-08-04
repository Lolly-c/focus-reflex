import React, { useState } from 'react';
import { Pressable } from 'react-native';
import Animated from 'react-native-reanimated';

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
  const { animatedStyle, handlePressIn, handlePressOut } = useIconButtonAnimation();
  const [isPressed, setIsPressed] = useState(false);

  const current = themes[theme];

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => {
        setIsPressed(true);
        handlePressIn();
      }}
      onPressOut={() => {
        setIsPressed(false);
        handlePressOut();
      }}
    >
      <Animated.View
        className="items-center justify-center"
        style={[
          animatedStyle,
          {
            height: size,
            width: size,
          },
        ]}
      >
        <IconButtonVariants
          variant={variant}
          theme={theme}
          size={size}
          icon={icon}
          current={current}
          pressed={isPressed}
        />
      </Animated.View>
    </Pressable>
  );
};
