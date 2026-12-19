import { Ionicons } from '@expo/vector-icons';
import { useMutation } from '@tanstack/react-query';
import { Link, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandLogo } from '../../src/components/ui/BrandLogo';
import { Button } from '../../src/components/ui/Button';
import { Input } from '../../src/components/ui/Input';
import { useTheme } from '../../src/hooks/useTheme';
import { useTranslation } from '../../src/hooks/useTranslation';
import { authService } from '../../src/services/authService';
import { useAuthStore } from '../../src/store/useAuthStore';
import { validateEmail, validatePassword } from '../../src/utils/validation';

export default function LoginScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const loginStore = useAuthStore((s) => s.login);

  const [email, setEmail] = useState('dilnoza@jadid.ai');
  const [password, setPassword] = useState('123456');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );
  const [serverError, setServerError] = useState<string | null>(null);

  const loginMutation = useMutation({
    mutationFn: authService.login,
    onSuccess: (res) => {
      loginStore(res.user, res.token);
      router.replace('/(tabs)');
    },
    onError: (err: any) => {
      setServerError(
        err?.response?.data?.message || 'Email yoki parol notoʻgʻri'
      );
    },
  });

  const handleLogin = () => {
    setServerError(null);
    const nextErrors: { email?: string; password?: string } = {};
    if (!validateEmail(email)) {
      nextErrors.email = 'Toʻgʻri elektron pochta kiriting';
    }
    if (!validatePassword(password)) {
      nextErrors.password = 'Parol kamida 6 ta belgidan iborat boʻlishi kerak';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    loginMutation.mutate({ email, password });
  };

  const handleDemoLogin = () => {
    loginMutation.mutate({
      email: 'dilnoza@jadid.ai',
      password: 'demo-password',
    });
  };

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.logoWrap}>
            <BrandLogo size="md" />
          </View>

          <Text style={[styles.title, { color: colors.text }]}>
            {t('loginTitle')}
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {t('loginSubtitle')}
          </Text>

          <View style={styles.form}>
            <Input
              label={t('email')}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder="ustoz@jadid.ai"
              error={errors.email}
              leftIcon={
                <Ionicons
                  name="mail-outline"
                  size={18}
                  color={colors.textMuted}
                />
              }
            />

            <Input
              label={t('password')}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              placeholder="••••••••"
              error={errors.password}
              leftIcon={
                <Ionicons
                  name="lock-closed-outline"
                  size={18}
                  color={colors.textMuted}
                />
              }
              rightIcon={
                <Pressable onPress={() => setShowPassword(!showPassword)}>
                  <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={20}
                    color={colors.textMuted}
                  />
                </Pressable>
              }
            />

            <View style={styles.forgotRow}>
              <Link href="/(auth)/forgot-password" asChild>
                <Pressable>
                  <Text style={[styles.linkText, { color: colors.accentDark }]}>
                    {t('forgotLink')}
                  </Text>
                </Pressable>
              </Link>
            </View>

            {serverError ? (
              <Text
                style={{
                  color: colors.error,
                  fontSize: 13,
                  fontWeight: '600',
                  textAlign: 'center',
                  marginBottom: 8,
                }}
              >
                {serverError}
              </Text>
            ) : null}

            <Button
              title={t('loginBtn')}
              onPress={handleLogin}
              loading={loginMutation.isPending}
              size="lg"
              style={styles.submitBtn}
            />

            <Button
              title={t('demoLogin')}
              onPress={handleDemoLogin}
              variant="outline"
              size="md"
              loading={loginMutation.isPending}
              icon={
                <Ionicons
                  name="flash-outline"
                  size={16}
                  color={colors.accent}
                />
              }
            />
          </View>

          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: colors.textSecondary }]}>
              {t('noAccount')}{' '}
            </Text>
            <Link href="/(auth)/register" asChild>
              <Pressable>
                <Text style={[styles.linkText, { color: colors.accentDark }]}>
                  {t('registerBtn')}
                </Text>
              </Pressable>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  scroll: {
    flexGrow: 1,
    padding: 24,
    justifyContent: 'center',
  },
  logoWrap: {
    marginBottom: 28,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 24,
  },
  form: {
    gap: 4,
  },
  forgotRow: {
    alignItems: 'flex-end',
    marginBottom: 18,
  },
  submitBtn: {
    marginBottom: 12,
  },
  linkText: {
    fontSize: 13,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 28,
  },
  footerText: {
    fontSize: 14,
  },
});
