import { Text, View } from 'react-native';
import { ShadowPressable, Icon, IconName } from '@/ui';

type GameScoreCardProps = {
  iconName: IconName;
  iconColor?: string;
  title: string;
  score: number;
  onPress: () => void;
};

export const GameScoreCard = ({
  iconName,
  iconColor = '#2FB8FF',
  title,
  score,
  onPress,
}: GameScoreCardProps) => {
  return (
    <View className="w-1/2 p-2">
      <ShadowPressable className="!h-64" onPress={onPress}>
        <View className="h-full items-center justify-between gap-4">
          <View className="items-center gap-4">
            <Icon name={iconName} size={48} color={iconColor} />
            <Text className="text-center text-xl font-semibold dark:text-white">{title}</Text>
            <Text className="text-center text-xl font-semibold dark:text-white">High Score:</Text>
          </View>
          <Text className="text-center text-3xl font-extrabold text-primary-500">{score}</Text>
        </View>
      </ShadowPressable>
    </View>
  );
};
