import { View, Text, StyleSheet } from 'react-native';

import { SunkenWrapper } from '@/ui';

type StatisticModalProps = {
  normalHighScore: number | string;
  normalAverage: number | string;
  hardHighScore: number | string;
  hardAverage: number | string;
};

export const StatisticModal = ({
  normalHighScore,
  normalAverage,
  hardHighScore,
  hardAverage,
}: StatisticModalProps) => {
  return (
    <View className="flex flex-col items-center space-y-6 " style={styles.container}>
      <Text className="py-10 text-2xl font-bold text-white">Rapid Fire Stats</Text>

      <SunkenWrapper
        level={1}
        size={10}
        borderRadius={10}
        theme="dark"
        className="!w-full self-center"
      />

      <View className="flex w-full flex-col items-center space-y-2">
        <Text className="py-10 text-2xl font-bold text-warning-400">Normal Mode</Text>
        <Text className="text-xl font-semibold text-white">High Score:</Text>
        <Text className="text-primary-500" style={styles.textResult}>
          {normalHighScore}
        </Text>
        <Text className="text-xl font-semibold text-white ">Last Game Average:</Text>
        <Text className="text-primary-500" style={styles.textResult}>
          {normalAverage}
        </Text>
      </View>

      <SunkenWrapper
        level={1}
        size={10}
        borderRadius={10}
        theme="dark"
        className="!w-full self-center"
      />

      <View className="flex w-full flex-col items-center space-y-2">
        <Text className="py-10 text-2xl font-bold text-error-500">Hard Mode</Text>
        <Text className="text-xl font-semibold text-white">High Score:</Text>
        <Text className="text-primary-500" style={styles.textResult}>
          {hardHighScore}
        </Text>
        <Text className="text-xl font-semibold text-white ">Last Game Average:</Text>
        <Text className="text-primary-500" style={styles.textResult}>
          {hardAverage}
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
