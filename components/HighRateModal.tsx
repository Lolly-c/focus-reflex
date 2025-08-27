import { View, Text, StyleSheet } from 'react-native';

type HighRateModalProps = {
  highScore: number | string;
  average: number | string;
};

export const HighRateModal = ({ highScore, average }: HighRateModalProps) => {
  return (
    <View className="flex flex-col items-center space-y-6 " style={styles.container}>
      <Text className="pt-10 text-2xl font-bold text-white">Spot the Difference</Text>
      <Text className="pb-10 text-2xl font-bold text-white">High Score</Text>

      <View className="flex w-full flex-col items-center space-y-2">
        <Text className="text-xl font-semibold text-white ">Spot the Difference High Score</Text>

        <Text className="text-primary-500" style={styles.textResult}>
          {highScore}
        </Text>
        <Text className="text-xl font-semibold text-white ">Last Game Average:</Text>
        <Text className="text-primary-500" style={styles.textResult}>
          {average}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 60,
    paddingBottom: 40,
  },
  textResult: {
    fontWeight: 900,
    fontSize: 52,
    paddingVertical: 20,
  },
});
