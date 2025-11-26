import React from 'react';
import { View, Image, StyleSheet, ImageSourcePropType } from 'react-native';
import { Colors, BorderRadius } from '@/constants/theme';

interface AvatarProps {
  source: ImageSourcePropType | string;
  size?: number;
  isOnline?: boolean;
}

export function Avatar({ source, size = 50, isOnline }: AvatarProps) {
  const imageSource = typeof source === 'string' ? { uri: source } : source;
  
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Image source={imageSource} style={[styles.image, { width: size, height: size, borderRadius: size / 2 }]} />
      {isOnline !== undefined ? (
        <View
          style={[
            styles.onlineIndicator,
            {
              backgroundColor: isOnline ? Colors.light.online : Colors.light.textSecondary,
              width: size * 0.25,
              height: size * 0.25,
              borderRadius: size * 0.125,
            },
          ]}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  image: {
    backgroundColor: Colors.light.backgroundSecondary,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    borderWidth: 2,
    borderColor: '#fff',
  },
});
