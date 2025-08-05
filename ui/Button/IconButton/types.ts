import type { ReactNode } from 'react';

export type IconButtonProps = {
  onPress: () => void;
  theme?: 'light' | 'dark';
  icon: ReactNode;
  size?: number;
  variant?: 'default' | 'flat' | 'subtle';
};

export type ThemeConfig = {
  normal: {
    backgroundGradient: [string, string];
    borderGradient: [string, string, string];
    subtleOuter: [string, string];
    subtleInner: [string, string, string];
    subtleBorder: string;
    boxShadow: string[];
  };
  pressed: {
    backgroundGradient: [string, string];
    boxShadow: string[];
  };
};

export type Themes = {
  dark: ThemeConfig;
  light: ThemeConfig;
}; 