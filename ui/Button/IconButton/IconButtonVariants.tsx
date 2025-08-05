import React from 'react';
import { View, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import type { ThemeConfig } from './types';

type IconButtonVariantProps = {
  variant: 'default' | 'flat' | 'subtle';
  theme: 'light' | 'dark';
  size: number;
  icon: ReactNode;
  current: ThemeConfig;
  pressed: boolean;
};

export const IconButtonVariants = ({
  variant,
  theme,
  size,
  icon,
  current,
  pressed,
}: IconButtonVariantProps) => {
  if (pressed) {
    return (
      <View
        className="items-center justify-center rounded-full"
        style={{
          height: size,
          width: size,
          borderRadius: size / 2,
          boxShadow: current.pressed.boxShadow.join(', '),
        }}
      >
        <LinearGradient
          colors={current.pressed.backgroundGradient}
          start={{ x: 0.1, y: 0.1 }}
          end={{ x: 0.9, y: 0.9 }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            borderRadius: size / 2,
          }}
        />
        <View className="z-10">{icon}</View>
      </View>
    );
  }

  if (variant === 'flat') {
    return (
      <View
        className="items-center justify-center rounded-full bg-light-background dark:bg-dark-background"
        style={{
          height: size,
          width: size,
          borderRadius: size / 2,
        }}
      >
        <View className="z-10">{icon}</View>
      </View>
    );
  }

  if (variant === 'subtle') {
    return (
      <LinearGradient
        colors={current.normal.subtleOuter}
        start={{ x: 0.1, y: 0.1 }}
        end={{ x: 0.9, y: 0.9 }}
        style={{
          height: size,
          width: size,
          borderRadius: size / 2,
          padding: 1.5,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.35,
          shadowRadius: 10,
          elevation: Platform.OS === 'android' ? 5 : 0,
          borderColor: current.normal.subtleBorder,
          borderWidth: 1.5,
        }}
      >
        <LinearGradient
          colors={current.normal.subtleInner}
          start={{ x: 0.2, y: 0.2 }}
          end={{ x: 0.8, y: 0.6 }}
          style={{
            flex: 1,
            borderRadius: (size - 3) / 2,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <View className="z-10">{icon}</View>
        </LinearGradient>
      </LinearGradient>
    );
  }

  // Default variant
  return (
    <View
      className="relative items-center justify-center rounded-full"
      style={{
        height: size,
        width: size,
        borderRadius: size / 2,
        boxShadow: current.normal.boxShadow.join(', '),
      }}
    >
      <LinearGradient
        colors={current.normal.borderGradient}
        start={{ x: 0.2, y: 0.2 }}
        end={{ x: 0.8, y: 0.8 }}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          borderRadius: size / 2,
        }}
      >
        <View
          className="m-[2px] items-center justify-center rounded-full"
          style={{
            flex: 1,
            borderRadius: (size - 4) / 2,
          }}
        >
          <LinearGradient
            colors={current.normal.backgroundGradient}
            start={{ x: 0.1, y: 0.1 }}
            end={{ x: 0.9, y: 0.9 }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              borderRadius: (size - 4) / 2,
            }}
          />
          <View className="z-10">{icon}</View>
        </View>
      </LinearGradient>
    </View>
  );
}; 