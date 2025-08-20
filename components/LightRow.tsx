import { Light, LightState } from '@/ui';
import { View } from 'react-native';

export const LightRow = ({ state }: { state: LightState }) => {
  return (
    <View className="flex-row justify-center">
      {Array.from({ length: 5 }).map((_, i) => (
        <Light key={i} state={state} />
      ))}
    </View>
  );
};
