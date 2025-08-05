import React from 'react';
import { View, ViewProps } from 'react-native';

import User from '../assets/icons/user-icon.svg';
import Setting from '../assets/icons/settings-icon.svg';

const icons = {
  User,
  Setting,
};

export type IconName = keyof typeof icons;

type IconProps = {
  name: IconName;
  size?: number;
  color?: string;
} & ViewProps;

export const Icon = ({ name, size = 24, color = 'black', style, ...rest }: IconProps) => {
  const SvgIcon = icons[name];
  if (!SvgIcon) return null;

  return (
    <View style={[{ width: size, height: size }, style]} {...rest}>
      <SvgIcon
        width={size}
        height={size}
        fill={color}
        key={`${name}-${color}-${size}`}
        color={color}
      />
    </View>
  );
};
