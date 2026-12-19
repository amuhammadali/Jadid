import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../src/components/ui/Button';
import { Card } from '../../src/components/ui/Card';
import { ScreenHeader } from '../../src/components/ui/ScreenHeader';
import { COLORS, RADIUS } from '../../src/constants/theme';
import { useTheme } from '../../src/hooks/useTheme';
import { useTranslation } from '../../src/hooks/useTranslation';
import {
  checkBackendHealth,
  USE_MOCK_API,
} from '../../src/services/api';
import { useAuthStore } from '../../src/store/useAuthStore';
import { useSettingsStore } from '../../src/store/useSettingsStore';

export default function ProfileScreen() {
  const router = useRouter();
  const { colors, isDark, toggleTheme } = useTheme();
  const { t, language, setLanguage } = useTranslation();

  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const notificationsEnabled = useSettingsStore((s) => s.notificationsEnabled);
  const setNotificationsEnabled = useSettingsStore(
    (s) => s.setNotificationsEnabled
  );
  const dailyReminderTime = useSettingsStore((s) => s.dailyReminderTime);
  const setDailyReminderTime = useSettingsStore((s) => s.setDailyReminderTime);
  const [backendStatus, setBackendStatus] = useState<'idle' | 'online' | 'offline'>('idle');

  const handleCheckBackend = async () => {
    const res = await checkBackendHealth();
    setBackendStatus(res.online ? 'online' : 'offline');
  };

  const handleLogout = () => {
    logout();
    router.replace('/(auth)/login');
  };

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <ScreenHeader title={t('profileTitle')} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <Card style={styles.userCard}>
          <View style={styles.avatar}>
            <Text style={styles.initials}>
              {user?.avatarInitials || 'JA'}
            </Text>
          </View>
          <Text style={[styles.name, { color: colors.text }]}>
            {user?.fullName || 'Dilnoza Karimova'}
          </Text>
          <Text style={[styles.role, { color: colors.textSecondary }]}>
            {user?.role || 'Pedagog'}
          </Text>
          <Text style={[styles.email, { color: colors.textMuted }]}>
            {user?.email || 'dilnoza@jadid.ai'}
          </Text>
        </Card>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          {t('learningStats')}
        </Text>
        <View style={styles.statsRow}>
          <Card style={styles.statCard}>
            <Text style={[styles.statNum, { color: COLORS.accentDark }]}>
              {user?.stats.lessonsCompleted ?? 14}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              {t('lessons')}
            </Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={[styles.statNum, { color: COLORS.accentDark }]}>
              {user?.stats.casesSolved ?? 8}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              {t('cases')}
            </Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={[styles.statNum, { color: COLORS.accentDark }]}>
              {user?.stats.points ?? 1240}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              {t('points')}
            </Text>
          </Card>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          {t('languageSetting')}
        </Text>
        <Card style={styles.langCard}>
          <Pressable
            onPress={() => setLanguage('uz_lat')}
            style={[
              styles.langOption,
              {
                backgroundColor:
                  language === 'uz_lat' ? COLORS.primary : colors.background,
                borderColor:
                  language === 'uz_lat' ? COLORS.accent : colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.langText,
                {
                  color: language === 'uz_lat' ? COLORS.accent : colors.text,
                },
              ]}
            >
              {t('latin')}
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setLanguage('uz_cyr')}
            style={[
              styles.langOption,
              {
                backgroundColor:
                  language === 'uz_cyr' ? COLORS.primary : colors.background,
                borderColor:
                  language === 'uz_cyr' ? COLORS.accent : colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.langText,
                {
                  color: language === 'uz_cyr' ? COLORS.accent : colors.text,
                },
              ]}
            >
              {t('cyrillic')}
            </Text>
          </Pressable>
        </Card>

        <Card style={styles.settingsCard}>
          <Pressable
            onPress={() => router.push('/leaderboard')}
            style={styles.settingRow}
          >
            <View style={styles.settingLeft}>
              <Ionicons name="trophy-outline" size={20} color={COLORS.accentDark} />
              <Text style={[styles.settingLabel, { color: colors.text }]}>
                {t('leaderboardTitle')}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </Pressable>
        </Card>

        <Card style={styles.phdCard}>
          <View style={styles.phdHeader}>
            <Ionicons name="school-outline" size={20} color={COLORS.accent} />
            <Text style={styles.phdTitle}>PhD Ilmiy-Metodik Platforma</Text>
          </View>
          <Text style={styles.phdBody}>
            Tafakkur AI — jadid mutafakkirlarining pedagogik merosini zamonaviy
            sun’iy intellekt bilan uyg‘unlashtiruvchi ilmiy-amaliy ta’lim
            tizimi (v1.0.0).
          </Text>
        </Card>

        <Card style={styles.settingsCard}>
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Ionicons
                name={isDark ? 'moon-outline' : 'sunny-outline'}
                size={20}
                color={colors.text}
              />
              <Text style={[styles.settingLabel, { color: colors.text }]}>
                {t('themeSetting')} ({isDark ? t('darkMode') : t('lightMode')})
              </Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: COLORS.accent }}
              thumbColor={COLORS.white}
            />
          </View>

          <View
            style={[styles.divider, { backgroundColor: colors.border }]}
          />

          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Ionicons
                name="notifications-outline"
                size={20}
                color={colors.text}
              />
              <Text style={[styles.settingLabel, { color: colors.text }]}>
                {t('notifications')}
              </Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: colors.border, true: COLORS.accent }}
              thumbColor={COLORS.white}
            />
          </View>

          {notificationsEnabled ? (
            <View style={{ marginTop: 4, gap: 8 }}>
              <Text style={{ fontSize: 12, color: colors.textSecondary }}>
                Kun hikmati eslatma vaqti:
              </Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {(['08:00', '12:00', '18:00'] as const).map((tm) => {
                  const active = dailyReminderTime === tm;
                  return (
                    <Pressable
                      key={tm}
                      onPress={() => setDailyReminderTime(tm)}
                      style={{
                        flex: 1,
                        paddingVertical: 8,
                        borderRadius: RADIUS.md,
                        borderWidth: 1,
                        alignItems: 'center',
                        backgroundColor: active
                          ? COLORS.primary
                          : colors.background,
                        borderColor: active ? COLORS.accent : colors.border,
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 12,
                          fontWeight: '700',
                          color: active ? COLORS.accent : colors.text,
                        }}
                      >
                        {tm}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          ) : null}
        </Card>

        <Card style={styles.settingsCard}>
          <Pressable
            onPress={() => router.push('/leaderboard')}
            style={styles.settingRow}
          >
            <View style={styles.settingLeft}>
              <Ionicons name="trophy-outline" size={20} color={COLORS.accentDark} />
              <Text style={[styles.settingLabel, { color: colors.text }]}>
                {t('leaderboardTitle')}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </Pressable>
        </Card>

        <Card style={styles.phdCard}>
          <View style={styles.phdHeader}>
            <Ionicons name="school-outline" size={20} color={COLORS.accent} />
            <Text style={styles.phdTitle}>PhD Ilmiy-Metodik Platforma</Text>
          </View>
          <Text style={styles.phdBody}>
            Tafakkur AI — jadid mutafakkirlarining pedagogik merosini zamonaviy
            sun’iy intellekt bilan uyg‘unlashtiruvchi ilmiy-amaliy ta’lim
            tizimi (v1.0.0).
          </Text>
        </Card>

        <Card style={styles.settingsCard}>
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Ionicons name="server-outline" size={20} color={colors.text} />
              <View>
                <Text style={[styles.settingLabel, { color: colors.text }]}>
                  Backend API ({USE_MOCK_API ? 'Mock Mode' : 'Live REST'})
                </Text>
                <Text style={{ fontSize: 11, color: colors.textMuted }}>
                  {backendStatus === 'online'
                    ? 'Server ulangan (Online)'
                    : backendStatus === 'offline'
                    ? 'Server topilmadi (Mock faol)'
                    : 'Holatni tekshirish'}
                </Text>
              </View>
            </View>
            <Button
              title="Tekshirish"
              onPress={handleCheckBackend}
              size="sm"
              variant="outline"
            />
          </View>
        </Card>

        <Button
          title={t('logout')}
          onPress={handleLogout}
          variant="danger"
          size="lg"
          icon={
            <Ionicons
              name="log-out-outline"
              size={18}
              color={colors.error}
            />
          }
          style={{ marginTop: 10 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: {
    padding: 16,
    paddingBottom: 32,
    gap: 14,
  },
  userCard: {
    alignItems: 'center',
    paddingVertical: 22,
    gap: 4,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.primary,
    borderWidth: 2,
    borderColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  initials: {
    color: COLORS.accent,
    fontSize: 24,
    fontWeight: '800',
  },
  name: {
    fontSize: 19,
    fontWeight: '800',
  },
  role: {
    fontSize: 13,
    fontWeight: '600',
  },
  email: {
    fontSize: 12,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
  },
  statNum: {
    fontSize: 20,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 11,
    marginTop: 2,
  },
  langCard: {
    flexDirection: 'row',
    gap: 10,
    padding: 10,
  },
  langOption: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    alignItems: 'center',
  },
  langText: {
    fontSize: 13,
    fontWeight: '700',
  },
  settingsCard: {
    gap: 12,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  divider: {
    height: 1,
  },
  phdCard: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.accent,
    gap: 6,
  },
  phdHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  phdTitle: {
    color: COLORS.accent,
    fontSize: 14,
    fontWeight: '800',
  },
  phdBody: {
    color: '#CBD5E1',
    fontSize: 12,
    lineHeight: 18,
  },
});
