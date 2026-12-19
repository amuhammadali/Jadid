import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS } from '../../constants/theme';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  lightText?: boolean;
}

export function BrandLogo({ size = 'md', lightText = false }: BrandLogoProps) {
  const outerSize = size === 'lg' ? 88 : size === 'sm' ? 40 : 60;
  const innerSize = size === 'lg' ? 74 : size === 'sm' ? 32 : 50;
  const iconSize = size === 'lg' ? 36 : size === 'sm' ? 16 : 24;
  const titleSize = size === 'lg' ? 30 : size === 'sm' ? 16 : 23;

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.outerRing,
          {
            width: outerSize,
            height: outerSize,
            borderRadius: size === 'lg' ? RADIUS.xxl : RADIUS.lg,
          },
        ]}
      >
        <View
          style={[
            styles.innerCrest,
            {
              width: innerSize,
              height: innerSize,
              borderRadius: size === 'lg' ? RADIUS.xl : RADIUS.md,
            },
          ]}
        >
          <Ionicons name="sparkles" size={iconSize} color={COLORS.accent} />
        </View>
      </View>
      <View style={styles.wordmark}>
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
        {size === 'lg' ? (
          <Text style={styles.subtitle}>INTELLECTUAL PEDAGOGY</Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  outerRing: {
    borderWidth: 1.5,
    borderColor: 'rgba(210,180,117,0.55)',
    backgroundColor: 'rgba(210,180,117,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerCrest: {
    backgroundColor: COLORS.primary,
    borderWidth: 1.5,
    borderColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wordmark: {
    alignItems: 'center',
    gap: 3,
  },
  title: {
    fontWeight: '900',
    letterSpacing: 2,
  },
  subtitle: {
    color: COLORS.accentLight,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 3,
  },
});
