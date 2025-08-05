import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { cn } from '../../utils/classnames';

type ShadowLevel = 1 | 2 | 3 | 4;

type RaisedWrapperProps = {
  children: React.ReactNode;
  level?: ShadowLevel;
  size?: number;
  width?: number;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
  className?: string;
  theme?: 'light' | 'dark';
  variant?: 'shadow' | 'gradient';
  shadowColor?: string; // новий пропс
};

const buildShadow = (level: ShadowLevel, color: string, inverseColor: string): string => {
  const offset = [2, 6, 10, 6][level - 1];
  const blur = [4, 12, 20, 12][level - 1];
  return `${offset}px ${offset}px ${blur}px 0px ${color}, -${offset}px -${offset}px ${blur}px 0px ${inverseColor}`;
};

const defaultDark = { base: '#00000040', inverse: '#FFFFFF20' };
const defaultLight = { base: '#BDC8DFB2', inverse: '#FFFFFFB2' };

const gradientDark = ['#2F3339', '#15181C'];
const gradientLight = ['#D9DAE3', '#F4F5F8'];

export const RaisedWrapper = ({
  children,
  level = 2,
  size,
  width,
  height,
  borderRadius = 20,
  style,
  className,
  theme = 'dark',
  variant = 'shadow',
  shadowColor,
}: RaisedWrapperProps) => {
  const base = shadowColor ?? (theme === 'dark' ? defaultDark.base : defaultLight.base);
  const inverse = theme === 'dark' ? defaultDark.inverse : defaultLight.inverse;

  const boxStyle: ViewStyle = {
    width: size ?? width,
    height: size ?? height,
    borderRadius,
    overflow: 'hidden',
    boxShadow: buildShadow(level, base, inverse),
  };

  return (
    <View
      style={[styles.container, boxStyle, style]}
      className={cn('bg-light-background dark:bg-dark-background', className)}
    >
      {variant === 'gradient' && (
        <LinearGradient
          colors={(theme === 'dark' ? gradientDark : gradientLight) as [string, string]}
          start={theme === 'dark' ? { x: 0.8, y: 0.2 } : { x: 0.1, y: 0.1 }}
          end={theme === 'dark' ? { x: 0.2, y: 0.8 } : { x: 0.9, y: 0.9 }}
          style={[StyleSheet.absoluteFillObject, { borderRadius }]}
        />
      )}
      <View style={{ zIndex: 1 }}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
