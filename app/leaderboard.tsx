import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Badge } from '../src/components/ui/Badge';
import { Card } from '../src/components/ui/Card';
import { ScreenHeader } from '../src/components/ui/ScreenHeader';
import { LoadingState } from '../src/components/ui/StateViews';
import { COLORS, RADIUS } from '../src/constants/theme';
import { useTheme } from '../src/hooks/useTheme';
import { useTranslation } from '../src/hooks/useTranslation';
import { expansionService } from '../src/services/expansionService';

export default function LeaderboardScreen() {
  const { colors } = useTheme();
  const { t, loc } = useTranslation();
  const [tab, setTab] = useState<'rating' | 'certs'>('rating');

  const { data: leaders = [], isLoading: loadingLeaders } = useQuery({
    queryKey: ['leaderboard'],
    queryFn: expansionService.getLeaderboard,
  });

  const { data: certs = [], isLoading: loadingCerts } = useQuery({
    queryKey: ['certificates'],
    queryFn: expansionService.getCertificates,
  });

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScreenHeader
        title={t('leaderboardTitle')}
        subtitle={t('leaderboardSubtitle')}
        showBack
      />

      <View style={styles.tabs}>
        <Pressable
          onPress={() => setTab('rating')}
          style={[
            styles.tabBtn,
            {
              backgroundColor:
                tab === 'rating' ? COLORS.primary : colors.surface,
              borderColor: tab === 'rating' ? COLORS.accent : colors.border,
            },
          ]}
        >
          <Text
            style={{
              color: tab === 'rating' ? COLORS.accent : colors.text,
              fontWeight: '700',
              fontSize: 13,
            }}
          >
            Pedagoglar reytingi
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setTab('certs')}
          style={[
            styles.tabBtn,
            {
              backgroundColor:
                tab === 'certs' ? COLORS.primary : colors.surface,
              borderColor: tab === 'certs' ? COLORS.accent : colors.border,
            },
          ]}
        >
          <Text
            style={{
              color: tab === 'certs' ? COLORS.accent : colors.text,
              fontWeight: '700',
              fontSize: 13,
            }}
          >
            Sertifikatlar ({certs.length})
          </Text>
        </Pressable>
      </View>

      {loadingLeaders || loadingCerts ? (
        <LoadingState />
      ) : (
        <ScrollView contentContainerStyle={styles.scroll}>
          {tab === 'rating'
            ? leaders.map((item) => (
                <Card key={item.userId} style={styles.leaderCard}>
                  <Text
                    style={[
                      styles.rank,
                      {
                        color:
                          item.rank === 1 ? COLORS.accentDark : colors.textMuted,
                      },
                    ]}
                  >
                    #{item.rank}
                  </Text>
                  <View style={styles.avatar}>
                    <Text style={styles.initials}>{item.initials}</Text>
                  </View>
                  <View style={styles.meta}>
                    <Text style={[styles.name, { color: colors.text }]}>
                      {item.fullName}
                    </Text>
                    <Text style={[styles.school, { color: colors.textMuted }]}>
                      {item.school} • {item.streakDays} kun
                    </Text>
                  </View>
                  <Badge label={`${item.points} ball`} variant="accent" />
                </Card>
              ))
            : certs.map((cert) => (
                <LinearGradient
                  key={cert.id}
                  colors={[COLORS.primaryDark, COLORS.primary]}
                  style={styles.certCard}
                >
                  <View style={styles.certTop}>
                    <Ionicons name="ribbon" size={28} color={COLORS.accent} />
                    <Badge label={`${cert.score}%`} variant="accent" />
                  </View>
                  <Text style={styles.certTitle}>{loc(cert.title)}</Text>
                  <Text style={styles.certMeta}>
                    Sana: {cert.issuedAt} • Kod: {cert.verificationCode}
                  </Text>
                </LinearGradient>
              ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 8,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  scroll: {
    padding: 16,
    gap: 10,
    paddingBottom: 32,
  },
  leaderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rank: {
    fontSize: 16,
    fontWeight: '800',
    width: 28,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: COLORS.accent,
    fontWeight: '800',
  },
  meta: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: '800',
  },
  school: {
    fontSize: 11,
    marginTop: 2,
  },
  certCard: {
    borderRadius: RADIUS.xl,
    padding: 18,
    gap: 8,
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  certTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  certTitle: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '800',
  },
  certMeta: {
    color: COLORS.accentLight,
    fontSize: 12,
    fontWeight: '600',
  },
});
