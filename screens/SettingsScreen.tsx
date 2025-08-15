import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { View } from 'react-native';

import { SettingsItem } from '@/components/SettingsItem';
import { useThemeSwitcher } from '@/context/ThemeContext';
import { Button, GradientScreenWrapper } from '@/ui';
import { ScreenHeader, ThemeSwitch } from '@/components';
import { useAuth } from '@/context/AuthProvider';

export const SettingsScreen = () => {
  const { theme } = useThemeSwitcher();
  const { logout } = useAuth();

  return (
    <GradientScreenWrapper theme={theme}>
      <ScreenHeader title="Settings" theme={theme} />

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
            <View className="flex gap-10 rounded-[36px]  py-10">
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
        <View className="pt-10 ">
          <ThemeSwitch />
        </View>
        <View className="w-full py-10">
          <Button
            text="Logout"
            onPress={logout}
            variant="warning"
            theme={theme}
            fullWidth
            fontSize={24}
          />
        </View>
      </View>
    </GradientScreenWrapper>
  );
};
