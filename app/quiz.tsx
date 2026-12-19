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

type Difficulty = 'easy' | 'medium' | 'hard';

const DIFFICULTIES: {
  key: Difficulty;
  label: string;
  points: string;
  color: string;
}[] = [
  { key: 'easy', label: 'Oson (10)', points: '+20 ball/savol', color: '#16A34A' },
  { key: 'medium', label: 'Oʻrta (10)', points: '+30 ball/savol', color: '#D97706' },
  { key: 'hard', label: 'Qiyin (10)', points: '+40 ball/savol', color: '#DC2626' },
];

export default function QuizScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t, loc } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const updateStats = useAuthStore((s) => s.updateStats);

  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);

  const { data: questions = [], isLoading } = useQuery({
    queryKey: ['quiz-questions', difficulty],
    queryFn: () => expansionService.getQuizQuestions(difficulty),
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

  const handleSelectDifficulty = (diff: Difficulty) => {
    setDifficulty(diff);
    setCurrentIdx(0);
    setAnswers([]);
    setSelectedOpt(null);
    submitMutation.reset();
  };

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
      submitMutation.mutate({ answers: updated, difficulty });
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

      {/* Difficulty Selector */}
      <View style={styles.diffRow}>
        {DIFFICULTIES.map((d) => {
          const active = difficulty === d.key;
          return (
            <Pressable
              key={d.key}
              onPress={() => handleSelectDifficulty(d.key)}
              style={[
                styles.diffChip,
                {
                  backgroundColor: active ? COLORS.primary : colors.surface,
                  borderColor: active ? COLORS.accent : colors.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.diffLabel,
                  { color: active ? COLORS.accent : colors.text },
                ]}
              >
                {d.label}
              </Text>
              <Text
                style={{
                  fontSize: 10,
                  color: active ? COLORS.accentLight : colors.textMuted,
                  fontWeight: '600',
                }}
              >
                {d.points}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {isLoading ? (
        <LoadingState />
      ) : (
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
                  const hasAnswered = selectedOpt !== null;
                  const isSelected = selectedOpt === idx;
                  const isCorrect = idx === currentQ.correctIndex;

                  let borderColor: string = colors.border;
                  if (hasAnswered) {
                    if (isCorrect) borderColor = colors.success;
                    else if (isSelected) borderColor = colors.error;
                  } else if (isSelected) {
                    borderColor = COLORS.accent;
                  }

                  return (
                    <Pressable
                      key={idx}
                      disabled={hasAnswered}
                      onPress={() => setSelectedOpt(idx)}
                      style={[
                        styles.optBtn,
                        {
                          backgroundColor: colors.surface,
                          borderColor,
                          borderWidth: isSelected || (hasAnswered && isCorrect) ? 2 : 1,
                        },
                      ]}
                    >
                      <View
                        style={[
                          styles.optIndex,
                          {
                            backgroundColor: isSelected
                              ? COLORS.primary
                              : colors.background,
                          },
                        ]}
                      >
                        <Text
                          style={{
                            color: isSelected
                              ? COLORS.accent
                              : colors.textSecondary,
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

              {selectedOpt !== null ? (
                <Card
                  style={[
                    styles.expCard,
                    {
                      borderLeftColor:
                        selectedOpt === currentQ.correctIndex
                          ? colors.success
                          : colors.error,
                    },
                  ]}
                >
                  <Text
                    style={{
                      fontSize: 13,
                      fontWeight: '800',
                      color:
                        selectedOpt === currentQ.correctIndex
                          ? colors.success
                          : colors.error,
                    }}
                  >
                    {selectedOpt === currentQ.correctIndex
                      ? 'Toʻgʻri javob!'
                      : 'Notoʻgʻri javob'}
                  </Text>
                  <Text
                    style={[styles.expText, { color: colors.textSecondary }]}
                  >
                    {loc(currentQ.explanation)}
                  </Text>
                </Card>
              ) : null}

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
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  diffRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 8,
  },
  diffChip: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    alignItems: 'center',
    gap: 2,
  },
  diffLabel: {
    fontSize: 13,
    fontWeight: '800',
  },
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
  expCard: {
    borderLeftWidth: 4,
    gap: 4,
  },
  expText: {
    fontSize: 13,
    lineHeight: 19,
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
