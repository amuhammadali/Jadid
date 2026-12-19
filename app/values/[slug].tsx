import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../src/components/ui/Card';
import { ScreenHeader } from '../../src/components/ui/ScreenHeader';
import {
  EmptyState,
  LoadingState,
} from '../../src/components/ui/StateViews';
import { COLORS, RADIUS } from '../../src/constants/theme';
import { useTheme } from '../../src/hooks/useTheme';
import { useTranslation } from '../../src/hooks/useTranslation';
import { valuesService } from '../../src/services/modulesService';

export default function ValueDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { colors } = useTheme();
  const { t, loc } = useTranslation();

  const { data: values = [], isLoading } = useQuery({
    queryKey: ['values'],
    queryFn: valuesService.getAll,
  });

  const item = values.find((v) => v.slug === slug);

  if (isLoading) {
    return (
      <SafeAreaView
        style={[styles.safe, { backgroundColor: colors.background }]}
      >
        <ScreenHeader title={t('valuesTitle')} showBack />
        <LoadingState />
      </SafeAreaView>
    );
  }

  if (!item) {
    return (
      <SafeAreaView
        style={[styles.safe, { backgroundColor: colors.background }]}
      >
        <ScreenHeader title={t('valuesTitle')} showBack />
        <EmptyState />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScreenHeader
        title={loc(item.title)}
        subtitle={loc(item.subtitle)}
        showBack
      />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={[styles.banner, { backgroundColor: item.color }]}>
          <Ionicons name={item.icon as any} size={36} color={COLORS.white} />
          <Text style={styles.bannerTitle}>{loc(item.title)}</Text>
          <Text style={styles.bannerSub}>{loc(item.definition)}</Text>
        </View>

        <Card style={styles.quoteCard}>
          <Text style={[styles.quoteText, { color: colors.text }]}>
            «{loc(item.mentorQuote.text)}»
          </Text>
          <Text style={[styles.quoteAuthor, { color: COLORS.accentDark }]}>
            — {loc(item.mentorQuote.author)}
          </Text>
        </Card>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          {t('historicalRoot')}
        </Text>
        <Card>
          <Text style={[styles.bodyText, { color: colors.textSecondary }]}>
            {loc(item.historicalRoot)}
          </Text>
        </Card>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          {t('classroomPractice')}
        </Text>
        <Card style={styles.listCard}>
          {item.classroomPractices.map((practice, idx) => (
            <View key={idx} style={styles.row}>
              <Ionicons
                name="checkmark-circle"
                size={18}
                color={colors.success}
              />
              <Text style={[styles.rowText, { color: colors.textSecondary }]}>
                {loc(practice)}
              </Text>
            </View>
          ))}
        </Card>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          {t('reflection')}
        </Text>
        <Card
          style={{
            borderColor: COLORS.accent,
            borderWidth: 1.5,
          }}
        >
          <Text style={[styles.reflectionText, { color: colors.text }]}>
            {loc(item.reflectionQuestion)}
          </Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: {
    padding: 16,
    gap: 12,
    paddingBottom: 32,
  },
  banner: {
    borderRadius: RADIUS.xl,
    padding: 20,
    gap: 8,
  },
  bannerTitle: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: '800',
  },
  bannerSub: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    lineHeight: 21,
  },
  quoteCard: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.accent,
    gap: 6,
  },
  quoteText: {
    fontSize: 14,
    fontStyle: 'italic',
    lineHeight: 21,
    fontWeight: '600',
  },
  quoteAuthor: {
    fontSize: 13,
    fontWeight: '800',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginTop: 4,
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 21,
  },
  listCard: {
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
  },
  rowText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  reflectionText: {
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 21,
  },
});
