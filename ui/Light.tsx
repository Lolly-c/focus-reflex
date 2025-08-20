import React from 'react';
import { View } from 'react-native';
export type LightState = 'idle' | 'waiting' | 'ready' | 'success' | 'fail' | 'random';

type LightProps = {
  state: LightState;
  className?: string;
  randomBg?: string;
};

export const Light = ({ state, className, randomBg }: LightProps) => {
  const stateStyle = {
    idle: '!bg-dark-gray-950',
    waiting: '!bg-red-300',
    ready: '!bg-primary-500',
    success: '!bg-primary-500',
    fail: '!bg-interactive-danger-dark',
    random: randomBg ?? 'bg-primary-500',
  }[state];

  return (
    <View
      className={`mx-2 h-14 w-14 rounded-full ${stateStyle} ${className}`}
      style={{
        backgroundColor: state === 'random' ? randomBg : '',
      }}
    />
  );
};
