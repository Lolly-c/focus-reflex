import { useRouter } from 'expo-router';

import { ScreenHeader } from '@/componens';
import { ThemeSwitch } from '@/componens/ThemeSwitch';
import { useThemeSwitcher } from '@/context/ThemeContext';
import { GradientScreenWrapper } from '@/ui';
import { AuthScreen } from '@/screens/AuthScreen';

export default function Home() {
  const { theme } = useThemeSwitcher();
  const router = useRouter();
  return ( <AuthScreen />
    // <GradientScreenWrapper theme={theme}>
    //   <ScreenHeader
    //     title="Focus Reaction"
    //     theme={theme}
    //     onLeftPress={() => router.push('/profile')}
    //     leftIconName="User"
    //     showRightButton
    //     rightIconName="Setting"
    //     onRightPress={() => router.push('/settings')}
    //   />

    //   <ThemeSwitch />
    // </GradientScreenWrapper>
  );
}
