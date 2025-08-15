import React, { useState } from 'react';
import { View, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Icon } from '@/ui';

type AvatarProps = {
  theme?: 'light' | 'dark';
  imageUrl?: string | null;
  onPress?: () => void;
  isLoading?: boolean;
};

export const Avatar = ({ theme, imageUrl, onPress, isLoading = false }: AvatarProps) => {
  const isDark = theme === 'dark';
  const [imageLoading, setImageLoading] = useState(true);

  return (
    <TouchableOpacity
      onPress={onPress}
      className="rounded-full"
      style={{ overflow: 'hidden', width: 224, height: 224, borderRadius: 500 }}
      disabled={isLoading}
    >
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
          borderRadius: 500,
          overflow: 'hidden',
        }}
      >
        <LinearGradient
          colors={isDark ? ['#4A4E54', '#121418'] : ['#F4F5F8', '#E9EAF0']}
          end={{ x: 0.1, y: 0.1 }}
          start={{ x: 0.9, y: 0.9 }}
          style={{
            position: 'absolute',
            width: 224,
            height: 224,
            borderRadius: 500,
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
            <View className="items-center justify-center" style={{ width: 214, height: 214 }}>
              {(isLoading || imageLoading) && (
                <ActivityIndicator
                  size="large"
                  color="#2FB8FF"
                  style={{ position: 'absolute', zIndex: 23 }}
                />
              )}
              <Image
                source={{ uri: imageUrl }}
                style={{ width: 214, height: 214, borderRadius: 500 }}
                resizeMode="cover"
                onLoadStart={() => setImageLoading(true)}
                onLoadEnd={() => setImageLoading(false)}
                onError={() => setImageLoading(false)}
              />
            </View>
          ) : (
            <Icon name="User" size={80} color="#2FB8FF" style={{ zIndex: 23 }} />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};
