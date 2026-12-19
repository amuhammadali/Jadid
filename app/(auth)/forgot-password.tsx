import { Ionicons } from '@expo/vector-icons';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../src/components/ui/Button';
import { Card } from '../../src/components/ui/Card';
import { Input } from '../../src/components/ui/Input';
import { ScreenHeader } from '../../src/components/ui/ScreenHeader';
import { useTheme } from '../../src/hooks/useTheme';
import { useTranslation } from '../../src/hooks/useTranslation';
import { authService } from '../../src/services/authService';
import { validateEmail } from '../../src/utils/validation';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [sent, setSent] = useState(false);

  const forgotMutation = useMutation({
    mutationFn: authService.forgotPassword,
    onSuccess: () => setSent(true),
  });

  const handleSubmit = () => {
    if (!validateEmail(email)) {
      setError('Toʻgʻri elektron pochta kiriting');
      return;
    }
    setError(undefined);
    forgotMutation.mutate(email);
  };

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScreenHeader title={t('forgotTitle')} showBack />
      <View style={styles.content}>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          {t('forgotSubtitle')}
        </Text>

        {sent ? (
          <Card style={styles.successCard}>
            <Ionicons
              name="checkmark-circle"
              size={44}
              color={colors.success}
            />
            <Text style={[styles.successText, { color: colors.text }]}>
              {t('resetSent')}
            </Text>
            <Button
              title={t('loginBtn')}
              onPress={() => router.replace('/(auth)/login')}
              style={styles.fullBtn}
            />
          </Card>
        ) : (
          <>
            <Input
              label={t('email')}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder="ustoz@jadid.ai"
              error={error}
              leftIcon={
                <Ionicons
                  name="mail-outline"
                  size={18}
                  color={colors.textMuted}
                />
              }
            />
            <Button
              title={t('forgotBtn')}
              onPress={handleSubmit}
              loading={forgotMutation.isPending}
              size="lg"
            />
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: {
    padding: 24,
    gap: 16,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 21,
  },
  successCard: {
    alignItems: 'center',
    gap: 14,
    padding: 24,
  },
  successText: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  fullBtn: {
    width: '100%',
    marginTop: 6,
  },
});
