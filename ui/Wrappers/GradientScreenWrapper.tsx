import { ReactNode } from 'react';
import { RefreshControl, ScrollView, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';

type GradientScreenWrapperProps = {
  children: ReactNode;
  scrollable?: boolean;
  contentContainerStyle?: ViewStyle;
  theme: 'light' | 'dark';
  onRefresh?: () => {};
  refreshing?: boolean;
  isRed?: boolean;
};

export const GradientScreenWrapper = ({
  children,
  scrollable = true,
  contentContainerStyle,
  theme,
  onRefresh,
  refreshing,
  isRed,
}: GradientScreenWrapperProps) => {
  const gradientColors: [string, string] =
    theme === 'light' ? ['#F7F8FA', '#E9EAF0'] : ['#2A2D32', '#1D1D1D'];

  const neonImage = (
    <Image
      source={require('@/assets/neon-blur.png')}
      style={{
        position: 'absolute',
        width: 300,
        height: 300,
        left: -75,
        top: 200,
        zIndex: 0,
      }}
      contentFit="contain"
    />
  );

  if (scrollable) {
    return (
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={{ flex: 1 }}
      >
        <View style={{ flex: 1 }}>
          {neonImage}
          <ScrollView
            contentContainerStyle={[
              { paddingBottom: 40, alignItems: 'center' },
              contentContainerStyle,
            ]}
            style={{ flex: 1, zIndex: 1 }}
            refreshControl={
              onRefresh ? (
                <RefreshControl
                  refreshing={refreshing || false}
                  onRefresh={onRefresh}
                  colors={['#2FB8FF']}
                />
              ) : undefined
            }
          >
            {children}
          </ScrollView>
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={gradientColors}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={{ flex: 1, position: 'relative' }}
    >
      {isRed ? (
        <LinearGradient
          colors={theme === 'light' ? ['#3C2D2D11', '#2D000077'] : ['#3C2D2D', '#2D0000']}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={{
            flex: 1,
            position: 'absolute',
            height: '100%',
            width: '100%',
          }}
        />
      ) : null}
      <View style={{ flex: 1 }}>
        {neonImage}
        <View style={{ flex: 1, zIndex: 1 }}>{children}</View>
      </View>
    </LinearGradient>
  );
};
