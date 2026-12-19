import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Badge } from '../../src/components/ui/Badge';
import { Card } from '../../src/components/ui/Card';
import { COLORS, RADIUS } from '../../src/constants/theme';
import { useTheme } from '../../src/hooks/useTheme';
import { useTranslation } from '../../src/hooks/useTranslation';
import { mentorService } from '../../src/services/mentorService';
import { knowledgeService } from '../../src/services/modulesService';
import { useAppStore } from '../../src/store/useAppStore';
import { useAuthStore } from '../../src/store/useAuthStore';

export default function HomeDashboardScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t, loc } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const recentActivities = useAppStore((s) => s.recentActivities);

  const { data: mentors = [] } = useQuery({
    queryKey: ['mentors'],
    queryFn: mentorService.getMentors,
  });

  const { data: materials = [] } = useQuery({
    queryKey: ['knowledge'],
    queryFn: knowledgeService.getAll,
  });

  const hour = new Date().getHours();
  const greeting =
    hour < 12
      ? t('greetingMorning')
      : hour < 18
      ? t('greetingDay')
      : t('greetingEvening');

  const quickModules = [
    {
      id: 'chat',
      label: t('modChat'),
      icon: 'chatbubble-ellipses-outline' as const,
      color: '#16203B',
      route: '/(tabs)/chat',
    },
    {
      id: 'voice',
      label: t('modVoice'),
      icon: 'mic-outline' as const,
      color: '#0369A1',
      route: '/voice',
    },
    {
      id: 'simulator',
      label: t('modSimulator'),
      icon: 'game-controller-outline' as const,
      color: '#15803D',
      route: '/simulator',
    },
    {
      id: 'conflict',
      label: t('modConflict'),
      icon: 'git-compare-outline' as const,
      color: '#B45309',
      route: '/conflict',
    },
    {
      id: 'method',
      label: t('modMethod'),
      icon: 'create-outline' as const,
      color: '#6D28D9',
      route: '/method',
    },
    {
      id: 'values',
      label: t('modValues'),
      icon: 'heart-outline' as const,
      color: '#BE123C',
      route: '/values',
    },
  ];

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Top Greeting Header */}
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.greeting, { color: colors.textSecondary }]}>
              {greeting},
            </Text>
            <Text style={[styles.userName, { color: colors.text }]}>
              {user?.fullName || 'Ustoz'}
            </Text>
          </View>
          <Pressable
            onPress={() => router.push('/(tabs)/profile')}
            style={[
              styles.avatarCircle,
              { backgroundColor: COLORS.primary, borderColor: COLORS.accent },
            ]}
          >
            <Text style={styles.avatarText}>
              {user?.avatarInitials || 'JA'}
            </Text>
          </Pressable>
        </View>

        {/* Hero Stats Card */}
        <LinearGradient
          colors={[COLORS.primary, '#23325B']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroCard}
        >
          <View style={styles.heroTop}>
            <Text style={styles.heroTitle}>{t('progressTitle')}</Text>
            <View style={styles.streakPill}>
              <Ionicons name="flame" size={14} color={COLORS.accent} />
              <Text style={styles.streakText}>
                {user?.stats.streakDays ?? 7} {t('streak')}
              </Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statVal}>
                {user?.stats.lessonsCompleted ?? 14}
              </Text>
              <Text style={styles.statLabel}>{t('lessons')}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statVal}>{user?.stats.casesSolved ?? 8}</Text>
              <Text style={styles.statLabel}>{t('cases')}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statVal}>{user?.stats.points ?? 1240}</Text>
              <Text style={styles.statLabel}>{t('points')}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Quick Actions Grid */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          {t('quickActions')}
        </Text>
        <View style={styles.grid}>
          {quickModules.map((mod) => (
            <Pressable
              key={mod.id}
              onPress={() => router.push(mod.route as any)}
              style={({ pressed }) => [
                styles.gridItem,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  opacity: pressed ? 0.86 : 1,
                },
              ]}
            >
              <View
                style={[
                  styles.modIconBox,
                  { backgroundColor: `${mod.color}18` },
                ]}
              >
                <Ionicons name={mod.icon} size={22} color={mod.color} />
              </View>
              <Text
                style={[styles.modLabel, { color: colors.text }]}
                numberOfLines={1}
              >
                {mod.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Recommended Jadids */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {t('recommendedMentors')}
          </Text>
          <Pressable onPress={() => router.push('/(tabs)/mentor')}>
            <Text style={[styles.seeAll, { color: COLORS.accentDark }]}>
              {t('seeAll')}
            </Text>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >
          {mentors.slice(0, 4).map((mentor) => (
            <Card
              key={mentor.id}
              onPress={() => router.push(`/mentor/${mentor.id}`)}
              style={styles.mentorCard}
            >
              <View
                style={[
                  styles.mentorAvatar,
                  { backgroundColor: mentor.accentColor },
                ]}
              >
                <Text style={styles.mentorInitials}>{mentor.initials}</Text>
              </View>
              <Text
                style={[styles.mentorName, { color: colors.text }]}
                numberOfLines={1}
              >
                {loc(mentor.name)}
              </Text>
              <Text
                style={[styles.mentorRole, { color: colors.textSecondary }]}
                numberOfLines={2}
              >
                {loc(mentor.specialty)}
              </Text>
            </Card>
          ))}
        </ScrollView>

        {/* Learning Materials */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {t('learningMaterials')}
          </Text>
          <Pressable onPress={() => router.push('/(tabs)/knowledge')}>
            <Text style={[styles.seeAll, { color: COLORS.accentDark }]}>
              {t('seeAll')}
            </Text>
          </Pressable>
        </View>

        <View style={styles.listGap}>
          {materials.slice(0, 2).map((item) => (
            <Card
              key={item.id}
              onPress={() => router.push(`/knowledge/${item.id}`)}
            >
              <View style={styles.matTop}>
                <Badge
                  label={item.type === 'book' ? t('books') : t('articles')}
                />
                <Text style={[styles.readTime, { color: colors.textMuted }]}>
                  {item.readTimeMinutes} {t('readTime')}
                </Text>
              </View>
              <Text style={[styles.matTitle, { color: colors.text }]}>
                {loc(item.title)}
              </Text>
              <Text
                style={[styles.matAuthor, { color: colors.textSecondary }]}
                numberOfLines={1}
              >
                {loc(item.author)} • {item.year}
              </Text>
            </Card>
          ))}
        </View>

        {/* Recent Activity */}
        <Text
          style={[
            styles.sectionTitle,
            { color: colors.text, marginTop: 22, marginBottom: 10 },
          ]}
        >
          {t('recentActivity')}
        </Text>
        <View style={styles.listGap}>
          {recentActivities.slice(0, 4).map((act) => (
            <Card
              key={act.id}
              onPress={() => router.push(act.route as any)}
              style={styles.activityCard}
            >
              <View
                style={[
                  styles.activityIcon,
                  { backgroundColor: `${COLORS.accent}25` },
                ]}
              >
                <Ionicons
                  name="time-outline"
                  size={18}
                  color={COLORS.accentDark}
                />
              </View>
              <View style={styles.activityBody}>
                <Text
                  style={[styles.activityTitle, { color: colors.text }]}
                  numberOfLines={1}
                >
                  {loc(act.title)}
                </Text>
                <Text
                  style={[
                    styles.activitySub,
                    { color: colors.textSecondary },
                  ]}
                  numberOfLines={1}
                >
                  {loc(act.subtitle)}
                </Text>
              </View>
              <Text style={[styles.activityTime, { color: colors.textMuted }]}>
                {act.timestamp}
              </Text>
            </Card>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: {
    padding: 16,
    paddingBottom: 28,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  greeting: {
    fontSize: 13,
    fontWeight: '600',
  },
  userName: {
    fontSize: 22,
    fontWeight: '800',
    marginTop: 2,
  },
  avatarCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: COLORS.accent,
    fontSize: 16,
    fontWeight: '800',
  },
  heroCard: {
    borderRadius: RADIUS.xl,
    padding: 18,
    marginBottom: 22,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  heroTitle: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '700',
  },
  streakPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
  },
  streakText: {
    color: COLORS.accentLight,
    fontSize: 12,
    fontWeight: '700',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statVal: {
    color: COLORS.accent,
    fontSize: 22,
    fontWeight: '800',
  },
  statLabel: {
    color: '#CBD5E1',
    fontSize: 12,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 22,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 10,
  },
  seeAll: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 10,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  gridItem: {
    width: '31.3%',
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: 'center',
    gap: 8,
  },
  modIconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modLabel: {
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
  },
  horizontalList: {
    gap: 12,
    paddingRight: 8,
  },
  mentorCard: {
    width: 158,
    padding: 14,
  },
  mentorAvatar: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  mentorInitials: {
    color: COLORS.accent,
    fontWeight: '800',
    fontSize: 16,
  },
  mentorName: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 4,
  },
  mentorRole: {
    fontSize: 12,
    lineHeight: 16,
  },
  listGap: {
    gap: 10,
  },
  matTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  readTime: {
    fontSize: 12,
  },
  matTitle: {
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 4,
  },
  matAuthor: {
    fontSize: 13,
  },
  activityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
  },
  activityIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityBody: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  activitySub: {
    fontSize: 12,
    marginTop: 2,
  },
  activityTime: {
    fontSize: 11,
  },
});
