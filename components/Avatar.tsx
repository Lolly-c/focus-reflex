import React from 'react';
import { View, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { Icon } from '@/ui';

type AvatarProps = {
  theme?: 'light' | 'dark';
  imageUrl?: string | null;
};

export const Avatar = ({ theme, imageUrl }: AvatarProps) => {
  const isDark = theme === 'dark';

  return (
    <View
      className="items-center justify-center rounded-full"
      style={{
        boxShadow: isDark
          ? '36.13px 36.13px 72.26px 0px #00000040'
          : '36.13px 36.13px 72.26px 0px #BDC8DFB2',
        filter: isDark
          ? 'drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.25))'
          : 'drop-shadow(0px 4px 4px rgba(189, 200, 223, 0.7))',
        width: 224,
        height: 224,
      }}
    >
      <LinearGradient
        colors={isDark ? ['#4A4E54', '#121418'] : ['#F4F5F8', '#E9EAF0']}
        end={{ x: 0.1, y: 0.1 }}
        start={{ x: 0.9, y: 0.9 }}
        style={{
          position: 'absolute',
          borderRadius: 500,
          width: 224,
          height: 224,
        }}
      />

      <LinearGradient
        colors={isDark ? ['#2B2E33', '#1A1A1A'] : ['#FFFFFF', '#D9DAE3']}
        start={{ x: 0.1, y: 0.2 }}
        end={{ x: 0.9, y: 0.9 }}
        style={{
          position: 'absolute',
          borderRadius: 500,
          width: 220,
          height: 220,
          zIndex: 20,
        }}
      />

      <View
        className="items-center justify-center rounded-full"
        style={{
          zIndex: 22,
          backgroundColor: 'transparent',
          width: 214,
          height: 214,
          overflow: 'hidden',
        }}
      >
        {imageUrl ? (
          <Image
            source={{ uri: imageUrl }}
            style={{ width: 214, height: 214, borderRadius: 500 }}
            resizeMode="cover"
          />
        ) : (
          <Icon name="User" size={80} color="#2FB8FF" style={{ zIndex: 23 }} />
        )}
      </View>
    </View>
  );
};
