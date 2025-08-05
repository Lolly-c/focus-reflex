import { Keyboard, ScrollView, Text, TouchableWithoutFeedback, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { SunkenWrapper } from './ui/Wrrappers/SunkenWrapper';
import { RaisedWrapper } from './ui/Wrrappers/RaisedWrapper';
import { useThemeSwitcher } from './hooks/useColorScheme';
import { ThemeSwitch } from './componens/ThemeSwitch';
import { IconButton } from './ui/Button/IconButton';
import { Button } from './ui/Button/Button';
import { Input } from './ui/Input';
import './global.css';

export default function App() {
  const { theme } = useThemeSwitcher();

  return (
    <ScrollView className="bg-light-background dark:bg-dark-background">
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View className="flex-1 items-center bg-light-background  py-20 dark:bg-dark-background">
          <View className="w-full flex-row items-center  justify-between px-6 pb-20">
            <RaisedWrapper level={3} size={60} borderRadius={100} theme={theme}>
              <SunkenWrapper level={1} size={60} borderRadius={80} theme={theme}>
                <IconButton
                  onPress={() => console.log('Profile')}
                  theme={theme}
                  icon={
                    <Text className="text-black dark:text-white">
                      <Ionicons
                        name={theme === 'light' ? 'sunny-outline' : 'moon-outline'}
                        size={28}
                        color="gray"
                      />
                    </Text>
                  }
                  size={60}
                />
              </SunkenWrapper>
            </RaisedWrapper>

            <Text className="text-3xl font-bold text-black dark:text-white">Focus Reflex</Text>

            <RaisedWrapper level={3} size={60} borderRadius={100} theme={theme}>
              <SunkenWrapper level={1} size={60} borderRadius={80} theme={theme}>
                <IconButton
                  onPress={() => console.log('Settings')}
                  theme={theme}
                  icon={
                    <Text className="text-black dark:text-white">
                      <Ionicons name="settings-outline" size={32} color="gray" />
                    </Text>
                  }
                  size={60}
                />
              </SunkenWrapper>
            </RaisedWrapper>
          </View>
          <View className="w-full flex-row items-center justify-between px-4 pb-10">
            <ThemeSwitch />
          </View>
          <View className="w-full  items-center  justify-between gap-5 px-4 pb-20">
            <Input placeholder="Enter your email" theme={theme} />
            <Input
              label="Username"
              placeholder="Your username"
              startElement={<Ionicons name="mail" size={24} color="gray" />}
              theme={theme}
            />
          </View>
          <View className="w-full flex-row items-center justify-between px-4">
            <RaisedWrapper
              level={2}
              size={107}
              borderRadius={50}
              theme={theme}
              className=" !w-full "
            >
              <View className="w-full flex-row items-center  justify-between px-10">
                <RaisedWrapper level={3} size={60} borderRadius={100} theme={theme}>
                  <SunkenWrapper level={1} size={60} borderRadius={80} theme={theme}>
                    <IconButton
                      onPress={() => console.log('')}
                      theme={theme}
                      icon={
                        <Text className="text-black dark:text-white">
                          {theme === 'light' ? '☀️' : '🌙'}
                        </Text>
                      }
                      size={60}
                    />
                  </SunkenWrapper>
                </RaisedWrapper>

                <IconButton
                  size={60}
                  icon={<Text>✖️</Text>}
                  onPress={() => {}}
                  theme={theme}
                  variant="subtle"
                />
                <IconButton
                  size={60}
                  icon={<Text className="text-xl text-black dark:text-white">✔️</Text>}
                  onPress={() => {}}
                  variant="flat"
                  theme={theme}
                />

                <RaisedWrapper level={3} size={60} borderRadius={100} theme={theme}>
                  <SunkenWrapper level={1} size={60} borderRadius={80} theme={theme}>
                    <IconButton
                      onPress={() => {}}
                      theme={theme}
                      icon={<Text className="text-black dark:text-white">🔒</Text>}
                      size={60}
                    />
                  </SunkenWrapper>
                </RaisedWrapper>
              </View>
            </RaisedWrapper>
          </View>

          <View className="mt-20 w-full flex-row flex-wrap justify-center gap-8 px-3">
            <Button text="Continue" onPress={() => {}} theme={theme} fullWidth />
            <Button text="Delete" variant="danger" onPress={() => {}} theme={theme} fullWidth />
            <Button
              text="Save"
              variant="gradient"
              onPress={() => {}}
              loading
              theme={theme}
              fullWidth
            />
            <Button text="Submit" onPress={() => {}} disabled theme={theme} fullWidth />
          </View>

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
      </TouchableWithoutFeedback>
    </ScrollView>
  );
}
