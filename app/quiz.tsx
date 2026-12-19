import { Ionicons } from '@expo/vector-icons';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Badge } from '../src/components/ui/Badge';
import { Button } from '../src/components/ui/Button';
import { Card } from '../src/components/ui/Card';
import { ScreenHeader } from '../src/components/ui/ScreenHeader';
import { LoadingState } from '../src/components/ui/StateViews';
import { COLORS, RADIUS } from '../src/constants/theme';
import { useTheme } from '../src/hooks/useTheme';
import { useTranslation } from '../src/hooks/useTranslation';
import { expansionService } from '../src/services/expansionService';
import { useAuthStore } from '../src/store/useAuthStore';

export default function QuizScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t, loc } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const updateStats = useAuthStore((s) => s.updateStats);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);

  const { data: questions = [], isLoading } = useQuery({
    queryKey: ['quiz-questions'],
    queryFn: expansionService.getQuizQuestions,
  });

  const submitMutation = useMutation({
    mutationFn: expansionService.submitQuiz,
    onSuccess: (res) => {
      if (user) {
        updateStats({
          points: user.stats.points + res.earnedPoints,
          lessonsCompleted: user.stats.lessonsCompleted + 1,
        });
      }
    },
  });

  if (isLoading) {
    return (
      <SafeAreaView
        style={[styles.safe, { backgroundColor: colors.background }]}
      >
        <ScreenHeader title={t('quizTitle')} showBack />
        <LoadingState />
      </SafeAreaView>
    );
  }

  const currentQ = questions[currentIdx];
  const result = submitMutation.data;

  const handleNext = () => {
    if (selectedOpt === null) return;
    const updated = [...answers, selectedOpt];
    setAnswers(updated);
    setSelectedOpt(null);

    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      submitMutation.mutate(updated);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setAnswers([]);
    setSelectedOpt(null);
    submitMutation.reset();
  };

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScreenHeader
        title={t('quizTitle')}
        subtitle={t('quizSubtitle')}
        showBack
      />
      <ScrollView contentContainerStyle={styles.scroll}>
        {result ? (
          <Card style={styles.resultCard}>
            <View style={styles.scoreCircle}>
              <Text style={styles.scoreNum}>{result.percentage}%</Text>
            </View>
            <Text style={[styles.resTitle, { color: colors.text }]}>
              {result.score} / {result.total} toʻgʻri javob
            </Text>
            <Text style={[styles.resSub, { color: colors.textSecondary }]}>
              +{result.earnedPoints} ball hisobingizga qoʻshildi
            </Text>

            {result.certificateIssued ? (
              <View style={styles.certBanner}>
                <Ionicons name="ribbon" size={22} color={COLORS.accent} />
                <Text style={styles.certText}>
                  Tabriklaymiz! 80%+ natija bilan elektron sertifikat berildi.
                </Text>
              </View>
            ) : null}

            <View style={styles.resActions}>
              <Button
                title="Sertifikatlarim"
                onPress={() => router.push('/leaderboard')}
                variant="accent"
              />
              <Button
                title="Qayta topshirish"
                onPress={handleRestart}
                variant="outline"
              />
            </View>
          </Card>
        ) : currentQ ? (
          <>
            <View style={styles.progressRow}>
              <Badge
                label={`${currentIdx + 1} / ${questions.length}`}
                variant="primary"
              />
              <Badge label={currentQ.category} variant="accent" />
            </View>

            <Card style={styles.qCard}>
              <Text style={[styles.qText, { color: colors.text }]}>
                {loc(currentQ.question)}
              </Text>
            </Card>

            <View style={styles.opts}>
              {currentQ.options.map((opt, idx) => {
                const active = selectedOpt === idx;
                return (
                  <Pressable
                    key={idx}
                    onPress={() => setSelectedOpt(idx)}
                    style={[
                      styles.optBtn,
                      {
                        backgroundColor: colors.surface,
                        borderColor: active ? COLORS.accent : colors.border,
                        borderWidth: active ? 2 : 1,
                      },
                    ]}
                  >
                    <View
                      style={[
                        styles.optIndex,
                        {
                          backgroundColor: active
                            ? COLORS.primary
                            : colors.background,
                        },
                      ]}
                    >
                      <Text
                        style={{
                          color: active ? COLORS.accent : colors.textSecondary,
                          fontWeight: '800',
                        }}
                      >
                        {String.fromCharCode(65 + idx)}
                      </Text>
                    </View>
                    <Text style={[styles.optText, { color: colors.text }]}>
                      {loc(opt)}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Button
              title={
                currentIdx + 1 === questions.length ? t('submit') : t('next')
              }
              onPress={handleNext}
              disabled={selectedOpt === null}
              loading={submitMutation.isPending}
              size="lg"
            />
          </>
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
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  qCard: {
    padding: 18,
  },
  qText: {
    fontSize: 17,
    fontWeight: '800',
    lineHeight: 24,
  },
  opts: {
    gap: 10,
  },
  optBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: RADIUS.md,
  },
  optIndex: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
  },
  resultCard: {
    alignItems: 'center',
    padding: 24,
    gap: 12,
  },
  scoreCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: COLORS.primary,
    borderWidth: 3,
    borderColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreNum: {
    color: COLORS.accent,
    fontSize: 26,
    fontWeight: '800',
  },
  resTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  resSub: {
    fontSize: 14,
  },
  certBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.primary,
    padding: 12,
    borderRadius: RADIUS.md,
  },
  certText: {
    flex: 1,
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '600',
  },
  resActions: {
    width: '100%',
    gap: 10,
    marginTop: 6,
  },
});
