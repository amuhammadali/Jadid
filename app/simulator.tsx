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
import { simulatorService } from '../src/services/modulesService';
import { useAppStore } from '../src/store/useAppStore';

export default function SimulatorScreen() {
  const { colors } = useTheme();
  const { t, loc } = useTranslation();
  const completedIds = useAppStore((s) => s.completedSimulatorIds);
  const markCompleted = useAppStore((s) => s.markSimulatorCompleted);
  const addActivity = useAppStore((s) => s.addActivity);

  const [caseIndex, setCaseIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  const { data: cases = [], isLoading } = useQuery({
    queryKey: ['simulator-cases'],
    queryFn: simulatorService.getCases,
  });

  if (isLoading) {
    return (
      <SafeAreaView
        style={[styles.safe, { backgroundColor: colors.background }]}
      >
        <ScreenHeader title={t('simulatorTitle')} showBack />
        <LoadingState />
      </SafeAreaView>
    );
  }

  if (cases.length === 0) {
    return (
      <SafeAreaView
        style={[styles.safe, { backgroundColor: colors.background }]}
      >
        <ScreenHeader title={t('simulatorTitle')} showBack />
        <EmptyState />
      </SafeAreaView>
    );
  }

  const currentCase = cases[caseIndex % cases.length];
  const chosenOption = currentCase.options.find(
    (o) => o.id === selectedOptionId
  );

  const handleSelectOption = (optId: string) => {
    setSelectedOptionId(optId);
    markCompleted(currentCase.id);
    addActivity({
      type: 'simulator',
      title: currentCase.title,
      subtitle: currentCase.category,
      route: '/simulator',
    });
  };

  const handleNext = () => {
    setSelectedOptionId(null);
    setCaseIndex((prev) => (prev + 1) % cases.length);
  };

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScreenHeader
        title={t('simulatorTitle')}
        subtitle={t('simulatorSubtitle')}
        showBack
      />
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Case selector pills */}
        <View style={styles.caseTabs}>
          {cases.map((c, idx) => {
            const active = idx === caseIndex % cases.length;
            const done = completedIds.includes(c.id);
            return (
              <Pressable
                key={c.id}
                onPress={() => {
                  setCaseIndex(idx);
                  setSelectedOptionId(null);
                }}
                style={[
                  styles.casePill,
                  {
                    backgroundColor: active ? COLORS.primary : colors.surface,
                    borderColor: active ? COLORS.accent : colors.border,
                  },
                ]}
              >
                <Text
                  style={{
                    color: active ? COLORS.accent : colors.text,
                    fontSize: 12,
                    fontWeight: '700',
                  }}
                >
                  Keys #{idx + 1} {done ? '✓' : ''}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Card style={styles.situationCard}>
          <View style={styles.metaRow}>
            <Badge label={loc(currentCase.category)} variant="primary" />
            <Badge
              label={currentCase.difficulty.toUpperCase()}
              variant="accent"
            />
          </View>
          <Text style={[styles.title, { color: colors.text }]}>
            {loc(currentCase.title)}
          </Text>
          <Text style={[styles.situation, { color: colors.textSecondary }]}>
            {loc(currentCase.situation)}
          </Text>
        </Card>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          {t('chooseAction')}
        </Text>

        <View style={styles.optionsList}>
          {currentCase.options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            const borderColor = !chosenOption
              ? colors.border
              : isSelected
              ? opt.isOptimal
                ? colors.success
                : colors.warning
              : colors.border;

            return (
              <Pressable
                key={opt.id}
                onPress={() => handleSelectOption(opt.id)}
                style={[
                  styles.optionBtn,
                  {
                    backgroundColor: colors.surface,
                    borderColor,
                    borderWidth: isSelected ? 2 : 1,
                  },
                ]}
              >
                <Text style={[styles.optionText, { color: colors.text }]}>
                  {loc(opt.text)}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {chosenOption ? (
          <Card style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <Ionicons
                name={
                  chosenOption.isOptimal ? 'checkmark-circle' : 'alert-circle'
                }
                size={24}
                color={
                  chosenOption.isOptimal ? colors.success : colors.warning
                }
              />
              <Text style={[styles.resultTitle, { color: colors.text }]}>
                {t('analysisResult')} ({chosenOption.score}/100)
              </Text>
            </View>
            <Text style={[styles.analysisText, { color: colors.textSecondary }]}>
              {loc(chosenOption.analysis)}
            </Text>

            <View
              style={[
                styles.adviceBox,
                { backgroundColor: colors.background, borderColor: COLORS.accent },
              ]}
            >
              <Text style={[styles.adviceLabel, { color: COLORS.accentDark }]}>
                {t('pedagogicalAdvice')}
              </Text>
              <Text style={[styles.adviceText, { color: colors.text }]}>
                {loc(chosenOption.recommendation)}
              </Text>
            </View>

            <Button
              title={t('nextCase')}
              onPress={handleNext}
              variant="primary"
              style={{ marginTop: 6 }}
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
    gap: 14,
    paddingBottom: 32,
  },
  caseTabs: {
    flexDirection: 'row',
    gap: 8,
  },
  casePill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.full,
    borderWidth: 1,
  },
  situationCard: {
    gap: 10,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
  },
  situation: {
    fontSize: 14,
    lineHeight: 21,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    marginTop: 4,
  },
  optionsList: {
    gap: 10,
  },
  optionBtn: {
    padding: 14,
    borderRadius: RADIUS.md,
  },
  optionText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
  },
  resultCard: {
    gap: 10,
    marginTop: 4,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  analysisText: {
    fontSize: 14,
    lineHeight: 20,
  },
  adviceBox: {
    padding: 12,
    borderRadius: RADIUS.md,
    borderLeftWidth: 3,
    gap: 4,
  },
  adviceLabel: {
    fontSize: 12,
    fontWeight: '800',
  },
  adviceText: {
    fontSize: 13,
    lineHeight: 19,
  },
});
