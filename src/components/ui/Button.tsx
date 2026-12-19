import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  ViewStyle,
} from 'react-native';
import { RADIUS } from '../../constants/theme';
import { useTheme } from '../../hooks/useTheme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'accent' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  style,
}: ButtonProps) {
  const { colors, isDark } = useTheme();
  const isDisabled = disabled || loading;

  const getBackground = () => {
    if (variant === 'primary') return isDark ? colors.accent : colors.primary;
    if (variant === 'accent') return colors.accent;
    if (variant === 'outline' || variant === 'ghost' || variant === 'danger') {
      return 'transparent';
    }
    return colors.primary;
  };

  const getTextColor = () => {
    if (variant === 'primary') return isDark ? colors.primary : colors.white;
    if (variant === 'accent') return colors.primary;
    if (variant === 'danger') return colors.error;
    if (variant === 'outline' || variant === 'ghost') return colors.text;
    return colors.white;
  };

  const paddingV = size === 'sm' ? 9 : size === 'lg' ? 16 : 13;
  const fontSize = size === 'sm' ? 13 : size === 'lg' ? 16 : 15;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: getBackground(),
          borderColor:
            variant === 'outline'
              ? colors.border
              : variant === 'danger'
              ? colors.error
              : 'transparent',
          borderWidth: variant === 'outline' || variant === 'danger' ? 1.5 : 0,
          paddingVertical: paddingV,
          opacity: isDisabled ? 0.55 : pressed ? 0.85 : 1,
          transform: [{ scale: pressed && !isDisabled ? 0.985 : 1 }],
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={getTextColor()} />
      ) : (
        <>
          {icon}
          <Text style={[styles.text, { color: getTextColor(), fontSize }]}>
            {title}
          </Text>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: RADIUS.lg,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  text: {
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});
