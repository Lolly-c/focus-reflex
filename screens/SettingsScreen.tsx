import { SettingsItem } from '@/componens/SettingsItem';
import { useThemeSwitcher } from '@/context/ThemeContext';
import { IconButton } from '@/ui/Button';
import { Icon } from '@/ui/Icon';
import { RaisedWrapper } from '@/ui/Wrrappers/RaisedWrapper';
import { SunkenWrapper } from '@/ui/Wrrappers/SunkenWrapper';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

export const SettingsScreen = () => {
  const { theme } = useThemeSwitcher();
  const router = useRouter();

  return (
    <ScrollView className="bg-light-background dark:bg-dark-background">
      <View className="w-full flex-1 items-center  bg-light-background py-20 dark:bg-dark-background">
        <View className="relative w-full flex-row items-center  pb-20">
          <RaisedWrapper level={3} size={60} borderRadius={100} theme={theme} className="z-50 ml-5">
            <SunkenWrapper level={1} size={60} borderRadius={80} theme={theme}>
              <IconButton
                onPress={() => router.push('/')}
                theme={theme}
                icon={
                  <Icon
                    name="ArrowLeft"
                    size={24}
                    color={theme === 'light' ? '#757E95' : '#EBEBF599'}
                  />
                }
                size={60}
              />
            </SunkenWrapper>
          </RaisedWrapper>

          <Text className="absolute top-5 z-10 w-full transform text-center text-3xl font-bold text-black dark:text-white">
            Settings
          </Text>
        </View>

        <Image
          source={require('@/assets/neon-blur.png')}
          style={{
            position: 'absolute',
            width: 300,
            height: 300,
            left: -100,
            top: 200,
          }}
          contentFit="contain"
        />

        <View className="w-full  px-8">
          <LinearGradient
            colors={['#FFFFFF70', 'rgba(255,255,255,0.18)', 'rgba(255,255,255,0.15)']}
            start={{ x: 0.1, y: 0.1 }}
            end={{ x: 1, y: 0.1 }}
            style={{
              borderRadius: 36,
              padding: 1,
              opacity: 0.9,
              width: '100%',
            }}
          >
            <View className="relative rounded-[36px] bg-light-card/40  dark:bg-dark-background/70">
              <View className="flex gap-10 rounded-[36px]  p-10">
                <Image
                  source={require('@/assets/neon-blur.png')}
                  style={{
                    position: 'absolute',
                    width: 300,
                    height: 300,
                    left: -100,
                    top: 0,
                  }}
                  contentFit="contain"
                />
                <SettingsItem
                  icon="Chat"
                  label="Contact us"
                  onPress={() => console.log('Contact us')}
                />
                <SettingsItem
                  icon="Hand"
                  label="Privacy Policy"
                  onPress={() => console.log('Privacy Policy')}
                />
                <SettingsItem
                  icon="Document"
                  label="Terms of Use"
                  onPress={() => console.log('Terms')}
                />
                <SettingsItem icon="Star" label="Rate Us" onPress={() => console.log('Rate Us')} />
              </View>
            </View>
          </LinearGradient>
        </View>
      </View>
    </ScrollView>
  );
};
