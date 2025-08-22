import { View, Text } from 'react-native';

type CountdownProps = { countdown: number };

export const CountdownOverlay = ({ countdown }: CountdownProps) => (
  <View className="absolute inset-0 items-center justify-center px-10">
    <View className="mx-16 w-full items-center justify-center rounded-2xl bg-black/25 p-10">
      <Text className="text-2xl font-bold text-white">Get Ready...</Text>
      <Text className="text-4xl font-bold text-white">{countdown === 0 ? 'Go!' : countdown}</Text>
    </View>
  </View>
);
