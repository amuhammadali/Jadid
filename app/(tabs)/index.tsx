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
import { COLORS, RADIUS, SHADOWS } from '../../src/constants/theme';
import { useTheme } from '../../src/hooks/useTheme';
import { useTranslation } from '../../src/hooks/useTranslation';
import { mentorService } from '../../src/services/mentorService';
import { knowledgeService } from '../../src/services/modulesService';
import { useAppStore } from '../../src/store/useAppStore';
import { useAuthStore } from '../../src/store/useAuthStore';

export default function HomeDashboardScreen() {
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const { t, loc } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const recentActivities = useAppStore((s) => s.recentActivities);
  const completedSim = useAppStore((s) => s.completedSimulatorIds.length);
  const completedConf = useAppStore((s) => s.completedConflictIds.length);
  const createChatSession = useAppStore((s) => s.createChatSession);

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

  const featuredMentor = mentors[0];

  const coreModules = [
    {
      id: 'chat',
      label: t('modChat'),
      desc: 'AI ustoz bilan suhbat',
      icon: 'chatbubble-ellipses-outline' as const,
      color: '#16203B',
      route: '/(tabs)/chat',
    },
    {
      id: 'mentor',
      label: t('modMentor'),
      desc: '11 nafar mutafakkir',
      icon: 'people-outline' as const,
      color: '#0369A1',
      route: '/(tabs)/mentor',
    },
    {
      id: 'quiz',
      label: t('modQuiz'),
      desc: 'Oson, Oʻrta, Qiyin',
      icon: 'school-outline' as const,
      color: '#0F766E',
      route: '/quiz',
    },
    {
      id: 'knowledge',
      label: t('modKnowledge'),
      desc: 'Elektron kutubxona',
      icon: 'library-outline' as const,
      color: '#B45309',
      route: '/(tabs)/knowledge',
    },
  ];

  const extraTools = [
    {
      id: 'voice',
      label: t('modVoice'),
      icon: 'mic-outline' as const,
      route: '/voice',
    },
    {
      id: 'simulator',
      label: t('modSimulator'),
      icon: 'game-controller-outline' as const,
      route: '/simulator',
    },
    {
      id: 'conflict',
      label: t('modConflict'),
      icon: 'git-compare-outline' as const,
      route: '/conflict',
    },
    {
      id: 'method',
      label: t('modMethod'),
      icon: 'create-outline' as const,
      route: '/method',
    },
    {
      id: 'reviewer',
      label: t('modReviewer'),
      icon: 'document-text-outline' as const,
      route: '/lesson-review',
    },
    {
      id: 'values',
      label: t('modValues'),
      icon: 'heart-outline' as const,
      route: '/values',
    },
    {
      id: 'community',
      label: t('modCommunity'),
      icon: 'people-circle-outline' as const,
      route: '/community',
    },
    {
      id: 'leaderboard',
      label: t('modLeaderboard'),
      icon: 'trophy-outline' as const,
      route: '/leaderboard',
    },
  ];

  const totalCases = (user?.stats.casesSolved ?? 8) + completedSim + completedConf;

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
          <View style={styles.brandRow}>
            <View style={styles.miniCrest}>
              <Ionicons name="sparkles" size={14} color={COLORS.accent} />
            </View>
            <View>
              <Text style={[styles.greeting, { color: colors.textSecondary }]}>
                {greeting} • {user?.role || 'Oʻqituvchi'}
              </Text>
              <Text style={[styles.userName, { color: colors.text }]}>
                {user?.fullName || 'Ustoz'}
              </Text>
            </View>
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
          colors={[COLORS.primaryDark, COLORS.primary, '#23325B']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.heroCard, !isDark && SHADOWS.md]}
        >
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.heroEyebrow}>JADID AI • AKADEMIYA</Text>
              <Text style={styles.heroTitle}>{t('progressTitle')}</Text>
            </View>
            <View style={styles.streakPill}>
              <Ionicons name="flame" size={14} color={COLORS.accent} />
              <Text style={styles.streakText}>
                {user?.stats.streakDays ?? 7} {t('streak')}
              </Text>
            </View>
          </View>

          <View style={styles.heroGoldLine} />

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statVal}>
                {user?.stats.lessonsCompleted ?? 14}
              </Text>
              <Text style={styles.statLabel}>{t('lessons')}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statVal}>{totalCases}</Text>
              <Text style={styles.statLabel}>{t('cases')}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statVal}>{user?.stats.points ?? 1240}</Text>
              <Text style={styles.statLabel}>{t('points')}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Daily Jadid Wisdom */}
        {featuredMentor ? (
          <Card style={styles.wisdomCard} elevated>
            <View style={styles.wisdomTop}>
              <Badge label="KUN HIKMATI" variant="accent" />
              <Pressable
                onPress={() => {
                  createChatSession(
                    featuredMentor.id,
                    loc(featuredMentor.name)
                  );
                  router.push('/(tabs)/chat');
                }}
                style={styles.wisdomAskBtn}
              >
                <Ionicons
                  name="chatbubble-outline"
                  size={13}
                  color={COLORS.accentDark}
                />
                <Text style={[styles.wisdomAsk, { color: COLORS.accentDark }]}>
                  Muhokama
                </Text>
              </Pressable>
            </View>
            <Text style={[styles.wisdomQuote, { color: colors.text }]}>
              «{loc(featuredMentor.quote)}»
            </Text>
            <Text style={[styles.wisdomAuthor, { color: colors.textSecondary }]}>
              — {loc(featuredMentor.name)}
            </Text>
          </Card>
        ) : null}

        {/* Core 4 Quick Actions */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          {t('quickActions')}
        </Text>
        <View style={styles.grid}>
          {coreModules.map((mod) => (
            <Pressable
              key={mod.id}
              onPress={() => router.push(mod.route as any)}
              style={({ pressed }) => [
                styles.gridItem,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  opacity: pressed ? 0.88 : 1,
                  transform: [{ scale: pressed ? 0.985 : 1 }],
                },
                !isDark && SHADOWS.sm,
              ]}
            >
              <View
                style={[
                  styles.modIconBox,
                  { backgroundColor: `${mod.color}16` },
                ]}
              >
                <Ionicons name={mod.icon} size={22} color={mod.color} />
              </View>
              <View style={styles.modTextWrap}>
                <Text
                  style={[styles.modLabel, { color: colors.text }]}
                  numberOfLines={1}
                >
                  {mod.label}
                </Text>
                <Text
                  style={[styles.modDesc, { color: colors.textMuted }]}
                  numberOfLines={1}
                >
                  {mod.desc}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>

        {/* Compact Extra Tools Strip */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.toolsStrip}
        >
          {extraTools.map((tool) => (
            <Pressable
              key={tool.id}
              onPress={() => router.push(tool.route as any)}
              style={({ pressed }) => [
                styles.toolPill,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              <Ionicons
                name={tool.icon}
                size={16}
                color={COLORS.accentDark}
              />
              <Text style={[styles.toolLabel, { color: colors.text }]}>
                {tool.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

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
          {mentors.map((mentor) => (
            <Card
              key={mentor.id}
              onPress={() => router.push(`/mentor/${mentor.id}`)}
              style={styles.mentorCard}
            >
              <View style={styles.mentorCardTop}>
                <View
                  style={[
                    styles.mentorAvatar,
                    { backgroundColor: mentor.accentColor },
                  ]}
                >
                  <Text style={styles.mentorInitials}>{mentor.initials}</Text>
                </View>
                <View style={styles.ratingPill}>
                  <Ionicons name="star" size={11} color={COLORS.accent} />
                  <Text style={[styles.ratingTxt, { color: colors.text }]}>
                    {mentor.rating.toFixed(1)}
                  </Text>
                </View>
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
                  { backgroundColor: `${COLORS.accent}22` },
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
    paddingBottom: 32,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  miniCrest: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    borderWidth: 1,
    borderColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  greeting: {
    fontSize: 12,
    fontWeight: '600',
  },
  userName: {
    fontSize: 20,
    fontWeight: '800',
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: COLORS.accent,
    fontSize: 15,
    fontWeight: '800',
  },
  heroCard: {
    borderRadius: RADIUS.xl,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(210,180,117,0.35)',
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  heroEyebrow: {
    color: COLORS.accent,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 2,
  },
  heroTitle: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '800',
  },
  heroGoldLine: {
    height: 1,
    backgroundColor: 'rgba(210,180,117,0.22)',
    marginVertical: 14,
  },
  streakPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 99,
  },
  streakText: {
    color: COLORS.accentLight,
    fontSize: 11,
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
  wisdomCard: {
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.accent,
    gap: 8,
  },
  wisdomTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  wisdomAskBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  wisdomAsk: {
    fontSize: 12,
    fontWeight: '700',
  },
  wisdomQuote: {
    fontSize: 14,
    fontStyle: 'italic',
    lineHeight: 21,
    fontWeight: '600',
  },
  wisdomAuthor: {
    fontSize: 12,
    fontWeight: '700',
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
    width: '48.4%',
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  modIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modTextWrap: {
    flex: 1,
  },
  modLabel: {
    fontSize: 13,
    fontWeight: '800',
  },
  modDesc: {
    fontSize: 11,
    marginTop: 1,
  },
  toolsStrip: {
    gap: 8,
    paddingTop: 12,
    paddingBottom: 4,
  },
  toolPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: RADIUS.full,
    borderWidth: 1,
  },
  toolLabel: {
    fontSize: 12,
    fontWeight: '700',
  },
  horizontalList: {
    gap: 12,
    paddingRight: 8,
  },
  mentorCard: {
    width: 172,
    padding: 14,
  },
  mentorCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  mentorAvatar: {
    width: 46,
    height: 46,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mentorInitials: {
    color: COLORS.accent,
    fontWeight: '800',
    fontSize: 16,
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingTxt: {
    fontSize: 11,
    fontWeight: '700',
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
