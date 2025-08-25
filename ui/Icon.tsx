import React from 'react';
import { View, ViewProps } from 'react-native';

import User from '../assets/icons/user-icon.svg';
import Setting from '../assets/icons/settings-icon.svg';
import ArrowLeft from '../assets/icons/arrow-left-icon.svg';
import ArrowRight from '../assets/icons/arrow-right-icon.svg';
import ArrowDown from '../assets/icons/arrow-down-icon.svg';
import ArrowUp from '../assets/icons/arrow-up-icon.svg';
import Chat from '../assets/icons/chat-icon.svg';
import Hand from '../assets/icons/hand-icon.svg';
import Star from '../assets/icons/star-icon.svg';
import Document from '../assets/icons/doc-icon.svg';
import ChevronRight from '../assets/icons/chevron-right-icon.svg';
import Statistics from '../assets/icons/statistics-icon.svg';
import EyeClose from '../assets/icons/eye-close-icon.svg';
import Eye from '../assets/icons/eye-icon.svg';
import Apple from '../assets/icons/apple-icon.svg';
import Google from '../assets/icons/google-icon.svg';
import Facebook from '../assets/icons/facebook-icon.svg';
import Refresh from '../assets/icons/refresh-icon.svg';
import SuccessMark from '../assets/icons/success-mark.svg';
import Flash from '../assets/icons/flash-icon.svg';
import Cube from '../assets/icons/cube-icon.svg';
import ChevronDown from '../assets/icons/chevron-down-icon.svg';
import ChevronUp from '../assets/icons/chevron-up-icon.svg';
import SpotGame from '../assets/icons/spot-game-icon.svg';
import Pause from '../assets/icons/pause-icon.svg';
import Play from '../assets/icons/play-icon.svg';

const icons = {
  User,
  Setting,
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  ArrowUp,
  Chat,
  Hand,
  Star,
  Document,
  ChevronRight,
  Statistics,
  EyeClose,
  Eye,
  Apple,
  Google,
  Facebook,
  Refresh,
  SuccessMark,
  Flash,
  Cube,
  ChevronDown,
  ChevronUp,
  SpotGame,
  Pause,
  Play,
};

export type IconName = keyof typeof icons;

type IconProps = {
  name: IconName;
  size?: number;
  color?: string;
} & ViewProps;

export const Icon = ({ name, size = 24, color, style, ...rest }: IconProps) => {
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
