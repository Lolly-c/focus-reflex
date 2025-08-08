import React, { useMemo, useRef } from 'react';
import { Pressable, Animated, Text, Easing, View, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { cn } from '@/utils/classnames';
import { Icon, IconName } from '../Icon';
import { SunkenWrapper } from '@/ui/Wrappers/SunkenWrapper';
import { RaisedWrapper } from '@/ui/Wrappers/RaisedWrapper';

type ButtonVariant = 'default' | 'danger' | 'warning' | 'secondary' | 'gradient';
type ThemeType = 'light' | 'dark';

type ButtonProps = {
  text: string;
  onPress: () => void;
  variant?: ButtonVariant;
  theme?: ThemeType;
  width?: number;
  height?: number;
  fontSize?: number;
  borderRadius?: number;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  fullWidth?: boolean;
  iconStart?: IconName;
  iconEnd?: IconName;
  iconStartColor?: string;
  iconEndColor?: string;
  classNameText?: string;
  iconSize?: number;
};

export const Button = ({
  text,
  onPress,
  variant = 'default',
  theme = 'dark',
  width = 330,
  height = 84,
  fontSize,
  borderRadius,
  disabled = false,
  loading = false,
  className,
  fullWidth,
  classNameText,
  iconStart,
  iconEnd,
  iconStartColor,
  iconEndColor,
  iconSize = 20,
}: ButtonProps) => {
  const scale = useRef(new Animated.Value(1)).current;
  const isPressedDisabled = disabled || loading;

  const calculatedFontSize = fontSize || Math.round(height * 0.22);
  const calculatedRadius = borderRadius || Math.round(height / 2);
  const horizontalPadding = Math.round(height * 0.25);
  const gapSmall = Math.round(height * 0.1);
  const gapLarge = Math.round(height * 0.14);

  const twoIcons = !!iconStart && !!iconEnd;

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

  const { bgColor, textColor, defaultIconColor } = useMemo(() => {
    switch (variant) {
      case 'danger':
        return { bgColor: '#FF3B30CC', textColor: '#FFFFFF', defaultIconColor: '#FFFFFF' };
      case 'warning':
        return {
          bgColor: '#FFFFFF10',
          textColor: theme === 'light' ? '#F59E0B' : '#FFCC00',
          defaultIconColor: '#FFCC00',
        };
      case 'secondary':
        return {
          bgColor: '#FFFFFF10',
          textColor: theme === 'light' ? '#757E95' : '#ffffff',
          defaultIconColor: theme === 'light' ? '#007AFF' : '#4A9EFF',
        };
      case 'gradient':
        return {
          bgColor: '#2C2F36',
          textColor: theme === 'light' ? '#007AFF' : '#4A9EFF',
          defaultIconColor: theme === 'light' ? '#007AFF' : '#4A9EFF',
        };
      default:
        return {
          bgColor: '#FFFFFF10',
          textColor: theme === 'light' ? '#007AFF' : '#4A9EFF',
          defaultIconColor: theme === 'light' ? '#007AFF' : '#4A9EFF',
        };
    }
  }, [variant, theme]);

  const disabledClass = disabled ? 'opacity-50' : '';

  const content = (
    <View
      className={cn('w-full flex-row items-center', disabledClass)}
      style={{ paddingHorizontal: horizontalPadding }}
    >
      <View style={{ width: iconSize + gapLarge }} className="items-center">
        {iconStart && (
          <Icon name={iconStart} size={iconSize} color={iconStartColor || defaultIconColor} />
        )}
      </View>

      <View
        className={cn('flex-1', twoIcons ? 'items-start' : 'items-center')}
        style={{ paddingLeft: twoIcons ? gapSmall : 0 }}
      >
        {loading ? (
          <ActivityIndicator color={textColor} />
        ) : (
          <Text
            className={cn(classNameText)}
            style={{
              fontSize: calculatedFontSize,
              fontWeight: '600',
              color: textColor,
            }}
          >
            {text}
          </Text>
        )}
      </View>

      <View style={{ width: iconSize + gapLarge }} className="items-center">
        {iconEnd && (
          <Icon name={iconEnd} size={iconSize} color={iconEndColor || defaultIconColor} />
        )}
      </View>
    </View>
  );

  const WrapperWithShadow = ({
    pressed,
    children,
  }: {
    pressed: boolean;
    children: React.ReactNode;
  }) => {
    const Wrapper = pressed ? SunkenWrapper : RaisedWrapper;
    return (
      <Wrapper
        width={width}
        height={height}
        borderRadius={calculatedRadius}
        theme={variant === 'danger' ? 'dark' : theme}
        level={1}
        className={cn(fullWidth && '!w-full', className)}
        style={{
          backgroundColor: bgColor,
          opacity: 0.9,
        }}
      >
        {children}
      </Wrapper>
    );
  };

  const renderButton = (pressed: boolean) => {
    if (variant === 'gradient') {
      return (
        <WrapperWithShadow pressed={pressed}>
          <LinearGradient
            colors={['#FFFFFF66', 'rgba(0,0,0,0)']}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={{
              width: fullWidth ? '100%' : width,
              height,
              borderRadius: calculatedRadius,
              padding: 1.2,
            }}
          >
            <View
              className="flex-1 flex-row items-center"
              style={{
                backgroundColor: bgColor,
                borderRadius: calculatedRadius,
              }}
            >
              {content}
            </View>
          </LinearGradient>
        </WrapperWithShadow>
      );
    }
    return <WrapperWithShadow pressed={pressed}>{content}</WrapperWithShadow>;
  };

  return (
    <Pressable
      disabled={isPressedDisabled}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      className={cn(fullWidth && 'w-full')}
    >
      {({ pressed }) => (
        <Animated.View style={{ transform: [{ scale }] }}>{renderButton(pressed)}</Animated.View>
      )}
    </Pressable>
  );
};
