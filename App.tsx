import { ScrollView, Text, View } from 'react-native';

import { useThemeSwitcher } from './hooks/useColorScheme';
import './global.css';
import { SunkenWrapper } from './ui/Wrrappers/SunkenWrapper';
import { RaisedWrapper } from './ui/Wrrappers/RaisedWrapper';

export default function App() {
  const { theme } = useThemeSwitcher();

  return (
    <ScrollView>
      <View className="flex-1 items-center bg-light-background  py-20 dark:bg-dark-background">
        <View className="mt-20 w-full flex-row flex-wrap gap-8 px-3">
          <SunkenWrapper level={1} size={107} borderRadius={24} theme={theme}>
            <Text className="dark:text-white">1</Text>
          </SunkenWrapper>

          <SunkenWrapper level={2} size={107} borderRadius={24} theme={theme}>
            <Text className="dark:text-white">2</Text>
          </SunkenWrapper>

          <SunkenWrapper level={3} size={107} borderRadius={24} theme={theme}>
            <Text className="dark:text-white">3</Text>
          </SunkenWrapper>

          <SunkenWrapper level={4} borderRadius={24} theme={theme} className="!h-28 !w-full">
            <Text className="dark:text-white">4</Text>
          </SunkenWrapper>
        </View>

        <View className="mt-20 w-full flex-row flex-wrap gap-8 px-3">
          <RaisedWrapper level={1} size={107} borderRadius={24} theme={theme}>
            <Text className="dark:text-white">1</Text>
          </RaisedWrapper>

          <RaisedWrapper level={2} size={107} borderRadius={24} theme={theme}>
            <Text className="dark:text-white">2</Text>
          </RaisedWrapper>

          <RaisedWrapper level={3} size={107} borderRadius={24} theme={theme}>
            <Text className="dark:text-white">3</Text>
          </RaisedWrapper>

          <RaisedWrapper level={4} borderRadius={24} theme={theme} className="!h-28 !w-full">
            <Text className="dark:text-white">4</Text>
          </RaisedWrapper>
        </View>

        <View className="mt-20 w-full flex-row flex-wrap justify-between gap-8 px-3">
          <RaisedWrapper level={3} size={80} borderRadius={100} theme={theme}>
            <Text className="dark:text-white">3</Text>
          </RaisedWrapper>

          <SunkenWrapper level={1} size={80} borderRadius={80} theme={theme}>
            <Text className="dark:text-white">2</Text>
          </SunkenWrapper>

          <RaisedWrapper level={3} size={80} borderRadius={100} theme={theme} variant="gradient">
            <Text className="dark:text-white">1</Text>
          </RaisedWrapper>
        </View>
      </View>
    </ScrollView>
  );
}
