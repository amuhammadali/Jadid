import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { useTranslation } from '../../hooks/useTranslation';
import { Button } from './Button';

export function LoadingState({ message }: { message?: string }) {
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color={colors.accent} />
      <Text style={[styles.text, { color: colors.textSecondary }]}>
        {message || t('loading')}
      </Text>
    </View>
  );
}

export function EmptyState({
  title,
  icon = 'library-outline',
}: {
  title?: string;
  icon?: keyof typeof Ionicons.glyphMap;
}) {
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <View style={styles.center}>
      <Ionicons name={icon} size={42} color={colors.textMuted} />
      <Text style={[styles.text, { color: colors.textSecondary }]}>
        {title || t('empty')}
      </Text>
    </View>
  );
}

export function ErrorState({
  message,
  onRetry,
}: {
  message?: string;
  onRetry?: () => void;
}) {
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <View style={styles.center}>
      <Ionicons name="alert-circle-outline" size={42} color={colors.error} />
      <Text style={[styles.text, { color: colors.textSecondary }]}>
        {message || 'Xatolik yuz berdi'}
      </Text>
      {onRetry ? (
        <Button title={t('retry')} onPress={onRetry} size="sm" />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
    minHeight: 180,
  },
  text: {
    fontSize: 14,
    textAlign: 'center',
  },
});
