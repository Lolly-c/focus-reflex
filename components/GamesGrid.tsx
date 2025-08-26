import { View, Text } from 'react-native';
import { Icon, ShadowPressable } from '@/ui';
import { Router } from 'expo-router';

type GamesGridProps = {
  router: Router;
  theme: string;
};

export const GamesGrid = ({ router }: GamesGridProps) => {
  return (
    <View className="flex-row flex-wrap px-4 pt-2">
      <View className="w-full pb-4 pt-2">
        <Text className="text-center text-3xl font-extrabold text-dark-gray-500 dark:text-white">
          Games
        </Text>
      </View>

      <View className="w-1/2 p-2">
        <ShadowPressable className="!h-48 !w-full" onPress={() => router.push('/reaction')}>
          <View className="w-full flex-row items-center justify-between gap-1 pb-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <View key={`rt-top-${i}`} className="h-9 w-9 rounded-full bg-dark-text-disabled" />
            ))}
          </View>
          <View className="w-full flex-row items-center justify-between gap-1">
            {Array.from({ length: 4 }).map((_, i) => (
              <View
                key={`rt-bottom-${i}`}
                className="h-9 w-9 rounded-full bg-interactive-danger-light"
              />
            ))}
          </View>
        </ShadowPressable>
        <Text className="mt-4 text-center text-xl font-extrabold text-dark-gray-500 dark:text-white">
          Reaction Test
        </Text>
      </View>

      <View className="w-1/2 p-2">
        <ShadowPressable className="!h-48" onPress={() => router.push('/rapid-fire')}>
          {[0, 1, 2].map((row) => (
            <View
              key={`rf-row-${row}`}
              className="w-full flex-row items-center justify-between gap-1 pb-3"
            >
              {[0, 1, 2].map((col) => (
                <View
                  key={`rf-${row}-${col}`}
                  className={`h-11 w-11 rounded-full ${
                    row === 1 && col === 0 ? 'bg-primary-500' : 'bg-dark-text-disabled'
                  }`}
                />
              ))}
            </View>
          ))}
        </ShadowPressable>
        <Text className="mt-4 text-center text-xl font-extrabold text-dark-gray-500 dark:text-white">
          Rapid Fire
        </Text>
      </View>

      <View className="w-1/2 p-2">
        <ShadowPressable
          className="!h-48 justify-between gap-4"
          onPress={() => router.push('/precision-drop')}
        >
          <View className="items-center gap-4">
            <View className="h-6 w-6 rounded-full bg-warning-400" />
            <View className="h-6 w-6 rounded-full bg-warning-400" />
          </View>
          <View className="w-full flex-row justify-between gap-4 px-2 pt-4">
            <View className="h-10 w-16 rounded-full bg-dark-text-disabled" />
            <View className="h-10 w-16 rounded-full bg-dark-text-disabled" />
          </View>
        </ShadowPressable>
        <Text className="mt-4 text-center text-xl font-extrabold text-dark-gray-500 dark:text-white">
          Precision Drop
        </Text>
      </View>

      <View className="w-1/2 p-2">
        <ShadowPressable className="!h-48" onPress={() => router.push('/spot-difference')}>
          <Icon name="SpotGame" size={104} />
        </ShadowPressable>
        <Text className="mt-4 text-center text-xl font-extrabold text-dark-gray-500 dark:text-white">
          Spot the Difference
        </Text>
      </View>
    </View>
  );
};
