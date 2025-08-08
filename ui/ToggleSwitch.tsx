import React, { useEffect } from 'react';
import { Pressable, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';

import { SunkenWrapper } from './Wrappers/SunkenWrapper';
import { RaisedWrapper } from './Wrappers/RaisedWrapper';

type ToggleSwitchProps = {
  theme: 'light' | 'dark';
  isEnabled: boolean;
  onPress: (enabled: boolean) => void;
  iconEnabled: React.ReactNode;
  iconDisabled: React.ReactNode;
};

export const ToggleSwitch = ({
  theme,
  isEnabled,
  onPress,
  iconEnabled,
  iconDisabled,
}: ToggleSwitchProps) => {
  const translateX = useSharedValue(isEnabled ? 40 : 0);

  useEffect(() => {
    translateX.value = withTiming(isEnabled ? 40 : 0, {
      duration: 300,
      easing: Easing.out(Easing.ease),
    });
  }, [isEnabled]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const handlePress = () => {
    onPress(!isEnabled);
  };

  return (
    <Pressable onPress={handlePress} className="!h-[60px] !w-[110px] rounded-full p-1">
      <SunkenWrapper
        level={4}
        borderRadius={30}
        theme={theme}
        className="flex !h-[60px] !w-[100px] flex-row items-center justify-between px-3"
      >
        <Text className="top-4.5 absolute left-3.5 text-xl font-semibold text-dark-text-secondary">
          On
        </Text>

        <Text className="top-4.5 absolute right-3.5 text-xl font-semibold text-dark-text-secondary">
          Off
        </Text>

        <Animated.View
          style={[
            {
              position: 'absolute',
              top: 8,
              left: 8,
            },
            animatedStyle,
          ]}
        >
          <RaisedWrapper level={1} size={44} borderRadius={100} theme={theme}>
            <Text style={{ fontSize: 20 }}>{isEnabled ? iconEnabled : iconDisabled}</Text>
          </RaisedWrapper>
        </Animated.View>
      </SunkenWrapper>
    </Pressable>
  );
};
