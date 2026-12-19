import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { BrandLogo } from '../src/components/ui/BrandLogo';
import { COLORS } from '../src/constants/theme';
import { useTranslation } from '../src/hooks/useTranslation';
import { useAuthStore } from '../src/store/useAuthStore';
import { useSettingsStore } from '../src/store/useSettingsStore';

export default function SplashScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const hasSeenOnboarding = useSettingsStore((s) => s.hasSeenOnboarding);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.88)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 7,
        tension: 45,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 1600,
      useNativeDriver: false,
    }).start();

    const timer = setTimeout(() => {
      if (!hasSeenOnboarding) {
        router.replace('/onboarding');
      } else if (!isAuthenticated) {
        router.replace('/(auth)/login');
      } else {
        router.replace('/(tabs)');
      }
    }, 1800);

    return () => clearTimeout(timer);
  }, [hasSeenOnboarding, isAuthenticated]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <LinearGradient
      colors={[COLORS.primaryDark, COLORS.primary, '#1F2F57']}
      style={styles.container}
    >
      <Animated.View
        style={[
          styles.center,
          { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
        ]}
      >
        <BrandLogo size="lg" lightText />
        <Text style={styles.slogan}>{t('slogan')}</Text>
      </Animated.View>

      <View style={styles.footer}>
        <View style={styles.track}>
          <Animated.View style={[styles.bar, { width: progressWidth }]} />
        </View>
        <Text style={styles.version}>v1.0 • AI Pedagogika</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 64,
    paddingHorizontal: 32,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 18,
  },
  slogan: {
    color: '#CBD5E1',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 280,
  },
  footer: {
    width: '100%',
    alignItems: 'center',
    gap: 12,
  },
  track: {
    width: 180,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: 99,
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
    backgroundColor: COLORS.accent,
    borderRadius: 99,
  },
  version: {
    color: 'rgba(210,180,117,0.85)',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
