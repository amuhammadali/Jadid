import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS } from '../../constants/theme';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  lightText?: boolean;
}

export function BrandLogo({ size = 'md', lightText = false }: BrandLogoProps) {
  const iconBoxSize = size === 'lg' ? 76 : size === 'sm' ? 36 : 52;
  const iconSize = size === 'lg' ? 38 : size === 'sm' ? 18 : 26;
  const titleSize = size === 'lg' ? 28 : size === 'sm' ? 16 : 22;

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.iconBox,
          {
            width: iconBoxSize,
            height: iconBoxSize,
            borderRadius: size === 'lg' ? RADIUS.xl : RADIUS.md,
          },
        ]}
      >
        <Ionicons name="sparkles" size={iconSize} color={COLORS.accent} />
      </View>
      <Text
        style={[
          styles.title,
          {
            fontSize: titleSize,
            color: lightText ? COLORS.white : COLORS.primary,
          },
        ]}
      >
        JADID <Text style={{ color: COLORS.accent }}>AI</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  iconBox: {
    backgroundColor: COLORS.primary,
    borderWidth: 1.5,
    borderColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontWeight: '800',
    letterSpacing: 1.5,
  },
});
