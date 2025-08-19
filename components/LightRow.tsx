import { Light, LightState } from '@/ui';
import { View } from 'react-native';

export const LightRow = ({ stateArray }: { stateArray: LightState[] }) => {
  return (
    <View className="flex-row justify-center">
      {stateArray.map((state, i) => (
        <Light key={i} state={state} />
      ))}
    </View>
  );
};
