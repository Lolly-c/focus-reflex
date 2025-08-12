import { Pressable, Text, View } from 'react-native';
import { Icon, IconName } from '@/ui/Icon';
import { cn } from '@/utils/classnames';

type SettingsItemProps = {
  icon: IconName;
  label: string;
  onPress?: () => void;
};

export const SettingsItem = ({ icon, label, onPress }: SettingsItemProps) => {
  return (
    <Pressable onPress={onPress}>
      {({ pressed }) => {
        return (
          <View
            className={cn('w-full flex-row items-center justify-between rounded-2xl px-10 py-4')}
          >
            <View className="mr-3 flex-row items-center">
              <Icon name={icon} size={24} color={'#2FB8FF'} />
              <Text
                className={cn(
                  'ml-5 text-xl font-semibold text-gray-500 dark:text-white',
                  pressed ? 'text-3xl' : 'dark:text-red-700',
                )}
              >
                {label}
              </Text>
            </View>
            <Icon name="ChevronRight" size={24} color={pressed ? '#2FB8FF' : '#9A9BA2'} />
          </View>
        );
      }}
    </Pressable>
  );
};
