import { View, Text } from 'react-native';

export const PauseOverlay = () => (
  <View className="absolute inset-0 items-center justify-center">
    <View className="rounded-2xl bg-black/25 p-10">
      <Text className="text-2xl font-bold text-white">Paused</Text>
    </View>
  </View>
);
