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
import { Button } from '../../src/components/ui/Button';
import { Input } from '../../src/components/ui/Input';
import { ScreenHeader } from '../../src/components/ui/ScreenHeader';
import { COLORS, RADIUS } from '../../src/constants/theme';
import { useTheme } from '../../src/hooks/useTheme';
import { useTranslation } from '../../src/hooks/useTranslation';
import { authService } from '../../src/services/authService';
import { useAuthStore } from '../../src/store/useAuthStore';
import {
  validateEmail,
  validatePassword,
  validateRequired,
} from '../../src/utils/validation';

export default function RegisterScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t, language } = useTranslation();
  const loginStore = useAuthStore((s) => s.login);

  const [fullName, setFullName] = useState('');
  const [roleType, setRoleType] = useState<'teacher' | 'student'>('teacher');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);

  const registerMutation = useMutation({
    mutationFn: authService.register,
    onSuccess: (res) => {
      loginStore(res.user, res.token);
      router.replace('/(tabs)');
    },
    onError: (err: any) => {
      setServerError(
        err?.response?.data?.message || 'Roʻyxatdan oʻtishda xatolik yuz berdi'
      );
    },
  });

  const handleRegister = () => {
    setServerError(null);
    const nextErrors: Record<string, string> = {};
    if (!validateRequired(fullName, 3)) {
      nextErrors.fullName = 'Ism-familiyani toʻliq kiriting';
    }
    if (!validateEmail(email)) {
      nextErrors.email = 'Toʻgʻri elektron pochta kiriting';
    }
    if (!validatePassword(password)) {
      nextErrors.password = 'Kamida 6 ta belgi kiriting';
    }
    if (password !== confirmPassword) {
      nextErrors.confirmPassword = 'Parollar mos kelmadi';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    registerMutation.mutate({ fullName, email, password, roleType });
  };

  const isCyr = language === 'uz_cyr';

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScreenHeader title={t('registerTitle')} showBack />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {t('registerSubtitle')}
          </Text>

          <Text style={[styles.roleHeading, { color: colors.text }]}>
            {isCyr ? 'Ролингизни танланг' : 'Rolingizni tanlang'}
          </Text>
          <View style={styles.roleRow}>
            <Pressable
              onPress={() => setRoleType('teacher')}
              style={[
                styles.roleCard,
                {
                  backgroundColor:
                    roleType === 'teacher' ? COLORS.primary : colors.surface,
                  borderColor:
                    roleType === 'teacher' ? COLORS.accent : colors.border,
                },
              ]}
            >
              <Ionicons
                name="school-outline"
                size={22}
                color={
                  roleType === 'teacher' ? COLORS.accent : colors.textSecondary
                }
              />
              <Text
                style={[
                  styles.roleTitle,
                  {
                    color:
                      roleType === 'teacher' ? COLORS.white : colors.text,
                  },
                ]}
              >
                {isCyr ? 'Ўқитувчи' : 'Oʻqituvchi'}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setRoleType('student')}
              style={[
                styles.roleCard,
                {
                  backgroundColor:
                    roleType === 'student' ? COLORS.primary : colors.surface,
                  borderColor:
                    roleType === 'student' ? COLORS.accent : colors.border,
                },
              ]}
            >
              <Ionicons
                name="book-outline"
                size={22}
                color={
                  roleType === 'student' ? COLORS.accent : colors.textSecondary
                }
              />
              <Text
                style={[
                  styles.roleTitle,
                  {
                    color:
                      roleType === 'student' ? COLORS.white : colors.text,
                  },
                ]}
              >
                {isCyr ? 'Ўқувчи' : 'Oʻquvchi'}
              </Text>
            </Pressable>
          </View>

          <Input
            label={t('fullName')}
            value={fullName}
            onChangeText={setFullName}
            placeholder="Masalan: Azizbek Rahimov"
            error={errors.fullName}
            leftIcon={
              <Ionicons
                name="person-outline"
                size={18}
                color={colors.textMuted}
              />
            }
          />

          <Input
            label={t('email')}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholder="email@example.com"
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
            secureTextEntry
            placeholder="••••••••"
            error={errors.password}
            leftIcon={
              <Ionicons
                name="lock-closed-outline"
                size={18}
                color={colors.textMuted}
              />
            }
          />

          <Input
            label={t('confirmPassword')}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            placeholder="••••••••"
            error={errors.confirmPassword}
            leftIcon={
              <Ionicons
                name="checkmark-circle-outline"
                size={18}
                color={colors.textMuted}
              />
            }
          />

          {serverError ? (
            <Text style={[styles.serverError, { color: colors.error }]}>
              {serverError}
            </Text>
          ) : null}

          <Button
            title={t('registerBtn')}
            onPress={handleRegister}
            loading={registerMutation.isPending}
            size="lg"
            style={styles.btn}
          />

          <View style={styles.footer}>
            <Text style={{ color: colors.textSecondary }}>
              {t('hasAccount')}{' '}
            </Text>
            <Link href="/(auth)/login" asChild>
              <Pressable>
                <Text style={[styles.link, { color: colors.accentDark }]}>
                  {t('loginBtn')}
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
    padding: 24,
    paddingTop: 8,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  roleHeading: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 8,
  },
  roleRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  roleCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
  },
  roleTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  serverError: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  btn: {
    marginTop: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 22,
    marginBottom: 20,
  },
  link: {
    fontWeight: '700',
  },
});
