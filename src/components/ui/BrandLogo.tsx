import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS } from '../../constants/theme';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  lightText?: boolean;
}

export function BrandLogo({ size = 'md', lightText = false }: BrandLogoProps) {
  const boxSize = size === 'lg' ? 92 : size === 'sm' ? 40 : 64;
  const titleSize = size === 'lg' ? 30 : size === 'sm' ? 16 : 23;

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.logoFrame,
          {
            width: boxSize,
            height: boxSize,
            borderRadius: size === 'lg' ? RADIUS.xxl : RADIUS.lg,
          },
        ]}
      >
        <Image
          source={require('../../../assets/icon.png')}
          style={{
            width: boxSize - 4,
            height: boxSize - 4,
            borderRadius: (size === 'lg' ? RADIUS.xxl : RADIUS.lg) - 2,
          }}
          resizeMode="cover"
        />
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
          TAFAKKUR <Text style={{ color: COLORS.accent }}>AI</Text>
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
  logoFrame: {
    borderWidth: 1.5,
    borderColor: COLORS.accent,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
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
