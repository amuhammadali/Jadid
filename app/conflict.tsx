import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Badge } from '../src/components/ui/Badge';
import { Button } from '../src/components/ui/Button';
import { Card } from '../src/components/ui/Card';
import { ScreenHeader } from '../src/components/ui/ScreenHeader';
import {
  EmptyState,
  LoadingState,
} from '../src/components/ui/StateViews';
import { COLORS, RADIUS } from '../src/constants/theme';
import { useTheme } from '../src/hooks/useTheme';
import { useTranslation } from '../src/hooks/useTranslation';
import { conflictService } from '../src/services/modulesService';
import { useAppStore } from '../src/store/useAppStore';

export default function ConflictScreen() {
  const { colors } = useTheme();
  const { t, loc } = useTranslation();
  const markCompleted = useAppStore((s) => s.markConflictCompleted);
  const addActivity = useAppStore((s) => s.addActivity);

  const [caseIdx, setCaseIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);

  const { data: cases = [], isLoading } = useQuery({
    queryKey: ['conflict-cases'],
    queryFn: conflictService.getCases,
  });

  if (isLoading) {
    return (
      <SafeAreaView
        style={[styles.safe, { backgroundColor: colors.background }]}
      >
        <ScreenHeader title={t('conflictTitle')} showBack />
        <LoadingState />
      </SafeAreaView>
    );
  }

  if (cases.length === 0) {
    return (
      <SafeAreaView
        style={[styles.safe, { backgroundColor: colors.background }]}
      >
        <ScreenHeader title={t('conflictTitle')} showBack />
        <EmptyState />
      </SafeAreaView>
    );
  }

  const current = cases[caseIdx % cases.length];
  const chosen = current.options.find((o) => o.id === selectedOpt);

  const handleSelect = (optId: string) => {
    setSelectedOpt(optId);
    markCompleted(current.id);
    addActivity({
      type: 'conflict',
      title: current.title,
      subtitle: current.parties,
      route: '/conflict',
    });
  };

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScreenHeader
        title={t('conflictTitle')}
        subtitle={t('conflictSubtitle')}
        showBack
      />
      <ScrollView contentContainerStyle={styles.scroll}>
        <Card style={styles.caseCard}>
          <View style={styles.rowBetween}>
            <Badge
              label={`${t('partiesLabel')}: ${loc(current.parties)}`}
              variant="primary"
            />
            <Badge
              label={current.escalationLevel.toUpperCase()}
              variant="warning"
            />
          </View>
          <Text style={[styles.title, { color: colors.text }]}>
            {loc(current.title)}
          </Text>
          <Text style={[styles.context, { color: colors.textSecondary }]}>
            {loc(current.context)}
          </Text>
        </Card>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          {t('chooseAction')}
        </Text>

        {current.options.map((opt) => {
          const active = selectedOpt === opt.id;
          return (
            <Pressable
              key={opt.id}
              onPress={() => handleSelect(opt.id)}
              style={[
                styles.optionCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: active ? COLORS.accent : colors.border,
                  borderWidth: active ? 2 : 1,
                },
              ]}
            >
              <Text style={[styles.optionText, { color: colors.text }]}>
                {loc(opt.text)}
              </Text>
            </Pressable>
          );
        })}

        {chosen ? (
          <Card style={styles.evalCard}>
            <View style={styles.evalHeader}>
              <Ionicons name="analytics-outline" size={22} color={COLORS.accentDark} />
              <Text style={[styles.evalTitle, { color: colors.text }]}>
                {loc(chosen.approach)} • {chosen.effectivenessScore}%
              </Text>
            </View>
            <Text style={[styles.evalLabel, { color: colors.textMuted }]}>
              {t('outcomeLabel')}
            </Text>
            <Text style={[styles.evalText, { color: colors.textSecondary }]}>
              {loc(chosen.outcome)}
            </Text>
            <View
              style={[
                styles.principleBox,
                { backgroundColor: colors.background, borderColor: COLORS.accent },
              ]}
            >
              <Text style={[styles.principleLabel, { color: COLORS.accentDark }]}>
                {t('jadidPrincipleLabel')}
              </Text>
              <Text style={[styles.principleText, { color: colors.text }]}>
                {loc(chosen.jadidPrinciple)}
              </Text>
            </View>
            <Button
              title={t('nextCase')}
              onPress={() => {
                setSelectedOpt(null);
                setCaseIdx((prev) => (prev + 1) % cases.length);
              }}
            />
          </Card>
        ) : null}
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
  caseCard: {
    gap: 10,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
  },
  context: {
    fontSize: 14,
    lineHeight: 21,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    marginTop: 4,
  },
  optionCard: {
    padding: 14,
    borderRadius: RADIUS.md,
  },
  optionText: {
    fontSize: 14,
    lineHeight: 20,
  },
  evalCard: {
    gap: 8,
    marginTop: 6,
  },
  evalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  evalTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  evalLabel: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  evalText: {
    fontSize: 14,
    lineHeight: 20,
  },
  principleBox: {
    padding: 12,
    borderRadius: RADIUS.md,
    borderLeftWidth: 3,
    gap: 4,
    marginVertical: 4,
  },
  principleLabel: {
    fontSize: 11,
    fontWeight: '800',
  },
  principleText: {
    fontSize: 13,
    lineHeight: 19,
  },
});
