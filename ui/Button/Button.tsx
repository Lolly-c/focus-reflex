import React, { useRef } from 'react';
import { Pressable, Animated, Text, Easing, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SunkenWrapper } from '../Wrrappers/SunkenWrapper';
import { RaisedWrapper } from '../Wrrappers/RaisedWrapper';
import { cn } from '../../utils/classnames';

type ButtonProps = {
  text: string;
  onPress: () => void;
  variant?: 'default' | 'danger' | 'gradient';
  theme?: 'light' | 'dark';
  width?: number;
  height?: number;
  fontSize?: number;
  borderRadius?: number;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  fullWidth?: boolean;
};

export const Button = ({
  text,
  onPress,
  variant = 'default',
  theme = 'dark',
  width = 330,
  height = 84,
  fontSize = 18,
  borderRadius = 160,
  disabled = false,
  loading = false,
  className,
  fullWidth,
}: ButtonProps) => {
  const scale = useRef(new Animated.Value(1)).current;

  const isPressedDisabled = disabled || loading;
  const isDanger = variant === 'danger';
  const isGradient = variant === 'gradient';

  const handlePressIn = () => {
    if (isPressedDisabled) return;
    Animated.timing(scale, {
      toValue: 0.96,
      duration: 80,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    if (isPressedDisabled) return;
    Animated.timing(scale, {
      toValue: 1,
      duration: 150,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  };

  const textColor = isDanger ? '#FFFFFF' : theme === 'light' ? '#007AFF' : '#4A9EFF';

  const bgColor = isDanger ? '#FF3B30CC' : theme === 'light' ? '#F8F9FA' : '#1F2227';

  const disabledStyle: ViewStyle = disabled ? { opacity: 0.5 } : {};

  const content = (
    <Text
      style={{
        fontSize,
        fontWeight: '600',
        color: textColor,
      }}
    >
      {loading ? 'Loading...' : text}
    </Text>
  );

  if (isGradient) {
    return (
      <Pressable
        disabled={isPressedDisabled}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={{ width: fullWidth ? '100%' : undefined }}
      >
        <Animated.View
          style={{
            transform: [{ scale }],
            width: fullWidth ? '100%' : undefined,
            ...disabledStyle,
          }}
        >
          <LinearGradient
            colors={['#FFFFFF66', 'rgba(0,0,0,0)']}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={{
              width: fullWidth ? '100%' : width,
              height,
              borderRadius,
              padding: 1.2,
            }}
          >
            <Animated.View
              className="!w-full flex-1 items-center justify-center"
              style={{
                backgroundColor: bgColor,
                borderRadius,
              }}
            >
              {content}
            </Animated.View>
          </LinearGradient>
        </Animated.View>
      </Pressable>
    );
  }

  return (
    <Pressable
      disabled={isPressedDisabled}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      className={cn(fullWidth && '!w-full')}
    >
      {({ pressed }) => {
        const Wrapper = pressed ? SunkenWrapper : RaisedWrapper;

        return (
          <Animated.View style={{ transform: [{ scale }], ...disabledStyle }}>
            <Wrapper
              width={width}
              height={height}
              borderRadius={borderRadius}
              theme={isDanger ? 'dark' : theme}
              level={1}
              className={cn(
                isDanger
                  ? '!bg-[#FF3B30CC]'
                  : theme === 'light'
                    ? '!bg-light-background'
                    : '!bg-dark-background',
                fullWidth && '!w-full',
                className,
              )}
            >
              {content}
            </Wrapper>
          </Animated.View>
        );
      }}
    </Pressable>
  );
};
