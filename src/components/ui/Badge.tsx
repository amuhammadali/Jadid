import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { RADIUS } from '../../constants/theme';
import { useTheme } from '../../hooks/useTheme';

interface BadgeProps {
  label: string;
  variant?: 'accent' | 'primary' | 'success' | 'warning' | 'neutral';
}

export function Badge({ label, variant = 'accent' }: BadgeProps) {
  const { colors, isDark } = useTheme();

  const getColors = () => {
    switch (variant) {
      case 'primary':
        return {
          bg: isDark ? '#23325B' : '#E8ECF4',
          text: isDark ? '#F6F3EC' : colors.primary,
        };
      case 'success':
        return { bg: colors.successBg, text: colors.success };
      case 'warning':
        return { bg: colors.warningBg, text: colors.warning };
      case 'neutral':
        return { bg: colors.border, text: colors.textSecondary };
      case 'accent':
      default:
        return {
          bg: isDark ? '#3A2E14' : '#F3E8CE',
          text: isDark ? '#F5E4B8' : '#5C4210',
        };
    }
  };

  const palette = getColors();

  return (
    <View style={[styles.badge, { backgroundColor: palette.bg }]}>
      <Text style={[styles.text, { color: palette.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 11,
    fontWeight: '700',
  },
});
