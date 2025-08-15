import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import { cn } from '../../utils/classnames';

type ShadowLevel = 1 | 2 | 3 | 4;

type SunkenWrapperProps = {
  children?: React.ReactNode;
  level?: ShadowLevel;
  size?: number;
  width?: number;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
  className?: string;
  theme?: 'light' | 'dark';
};

const shadowMap: Record<ShadowLevel, string> = {
  1: 'inset 2px 2px 4px rgba(0, 0, 0, 0.25), inset -1px -1px 4px rgba(255, 255, 255, 0.1)',
  2: 'inset 6px 6px 12px rgba(0, 0, 0, 0.25), inset -2px -2px 10px rgba(255, 255, 255, 0.1)',
  3: 'inset 10px 10px 20px rgba(0, 0, 0, 0.25), inset -4px -4px 12px rgba(255, 255, 255, 0.1)',
  4: 'inset 6px 6px 12px rgba(0, 0, 0, 0.4), inset -6px -6px 12px rgba(255, 255, 255, 0.1)',
};

const shadowLightMap: Record<ShadowLevel, string> = {
  1: 'inset 2px 2px 4px 0px #BDC8DFB2, inset -2px -2px 4px 0px #FFFFFFB2',
  2: 'inset 6px 6px 12px 0px #BDC8DFB2, inset -6px -6px 12px 0px #FFFFFFB2',
  3: 'inset 10px 10px 20px 0px #BDC8DFB2, inset -10px -10px 20px 0px #FFFFFFB2',
  4: 'inset 6px 6px 12px 0px #BDC8DFB2, inset -6px -6px 12px 0px #FFFFFFB2',
};

export const SunkenWrapper = ({
  children,
  level = 2,
  size,
  width,
  height,
  borderRadius = 20,
  style,
  className,
  theme,
}: SunkenWrapperProps) => {
  const boxStyle: ViewStyle = {
    width: size ?? width,
    height: size ?? height,
    borderRadius,
    boxShadow: theme === 'dark' ? shadowMap[level] : shadowLightMap[level],
  };

  return (
    <View
      style={[styles.container, boxStyle, style]}
      className={cn('bg-light-background dark:bg-dark-background', className)}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
