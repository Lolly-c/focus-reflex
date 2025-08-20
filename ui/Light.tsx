import React from 'react';
import { View } from 'react-native';
export type LightState = 'idle' | 'waiting' | 'ready' | 'success' | 'fail';

type LightProps = {
  state: LightState;
};

export const Light = ({ state }: LightProps) => {
  const stateStyle = {
    idle: 'bg-dark-gray-950',
    waiting: 'bg-red-300',
    ready: 'bg-primary-500',
    success: 'bg-primary-500',
    fail: 'bg-interactive-danger-dark',
  }[state];

  return <View className={`mx-2 h-14 w-14 rounded-full ${stateStyle}`} />;
};
