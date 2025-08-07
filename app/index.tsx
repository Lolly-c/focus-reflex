import { ThemeSwitch } from '@/componens/ThemeSwitch';
import { useThemeSwitcher } from '@/context/ThemeContext';
import { IconButton } from '@/ui/Button';
import { Icon } from '@/ui/Icon';
import { RaisedWrapper } from '@/ui/Wrrappers/RaisedWrapper';
import { SunkenWrapper } from '@/ui/Wrrappers/SunkenWrapper';
import { useRouter } from 'expo-router';
import { View, Text, ScrollView } from 'react-native';

export default function Home() {
  const { theme } = useThemeSwitcher();
  const router = useRouter();
  return (
    <ScrollView className="bg-light-background dark:bg-dark-background">
      <View className="flex-1 items-center bg-light-background  py-20 dark:bg-dark-background">
        <View className="w-full flex-row items-center  justify-between px-6 pb-20">
          <RaisedWrapper level={3} size={60} borderRadius={100} theme={theme}>
            <SunkenWrapper level={1} size={60} borderRadius={80} theme={theme}>
              <IconButton
                onPress={() => {}}
                theme={theme}
                icon={
                  <Icon name="User" size={24} color={theme === 'light' ? '#757E95' : '#EBEBF599'} />
                }
                size={60}
              />
            </SunkenWrapper>
          </RaisedWrapper>

          <Text className="text-3xl font-bold text-black dark:text-white">Focus Reflex</Text>

          <RaisedWrapper level={3} size={60} borderRadius={100} theme={theme}>
            <SunkenWrapper level={1} size={60} borderRadius={80} theme={theme}>
              <IconButton
                onPress={() => router.push('/settings')}
                theme={theme}
                icon={
                  <Icon
                    name="Setting"
                    size={24}
                    color={theme === 'light' ? '#757E95' : '#EBEBF599'}
                  />
                }
                size={60}
              />
            </SunkenWrapper>
          </RaisedWrapper>
        </View>

        <ThemeSwitch />
      </View>
    </ScrollView>
  );
}
