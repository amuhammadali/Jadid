import { Ionicons } from '@expo/vector-icons';
import { useMutation } from '@tanstack/react-query';
import React, { useState } from 'react';
import { Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Badge } from '../src/components/ui/Badge';
import { Button } from '../src/components/ui/Button';
import { Card } from '../src/components/ui/Card';
import { Input } from '../src/components/ui/Input';
import { ScreenHeader } from '../src/components/ui/ScreenHeader';
import { COLORS, RADIUS } from '../src/constants/theme';
import { useTheme } from '../src/hooks/useTheme';
import { useTranslation } from '../src/hooks/useTranslation';
import { methodService } from '../src/services/modulesService';
import { useAppStore } from '../src/store/useAppStore';

const SUBJECTS = ['Ona tili', 'Adabiyot', 'Tarix', 'Matematika', 'Tarbiya'];
const GRADES = ['5-sinf', '6-sinf', '7-sinf', '8-sinf', '9-sinf', '10-sinf'];
const DURATIONS = [35, 45, 60, 80];

export default function JadidMethodScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const addActivity = useAppStore((s) => s.addActivity);

  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [grade, setGrade] = useState(GRADES[2]);
  const [topic, setTopic] = useState('');
  const [goal, setGoal] = useState('');
  const [duration, setDuration] = useState(45);
  const [error, setError] = useState<string | undefined>();

  const generateMutation = useMutation({
    mutationFn: methodService.generatePlan,
    onSuccess: (plan) => {
      addActivity({
        type: 'method',
        title: { uz_lat: plan.title, uz_cyr: plan.title },
        subtitle: {
          uz_lat: `${plan.subject} • ${plan.grade}`,
          uz_cyr: `${plan.subject} • ${plan.grade}`,
        },
        route: '/method',
      });
    },
  });

  const handleGenerate = () => {
    if (topic.trim().length < 3) {
      setError('Dars mavzusini kiriting');
      return;
    }
    setError(undefined);
    generateMutation.mutate({
      subject,
      grade,
      topic: topic.trim(),
      goal: goal.trim() || 'Oʻquvchilarda tanqidiy va axloqiy tafakkurni rivojlantirish',
      durationMinutes: duration,
    });
  };

  const plan = generateMutation.data;

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScreenHeader
        title={t('methodTitle')}
        subtitle={t('methodSubtitle')}
        showBack
      />
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={[styles.label, { color: colors.text }]}>
          {t('subjectLabel')}
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {SUBJECTS.map((s) => {
            const active = subject === s;
            return (
              <Pressable
                key={s}
                onPress={() => setSubject(s)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? COLORS.primary : colors.surface,
                    borderColor: active ? COLORS.accent : colors.border,
                  },
                ]}
              >
                <Text
                  style={{
                    color: active ? COLORS.accent : colors.text,
                    fontWeight: '700',
                    fontSize: 13,
                  }}
                >
                  {s}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <Text style={[styles.label, { color: colors.text }]}>
          {t('gradeLabel')}
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {GRADES.map((g) => {
            const active = grade === g;
            return (
              <Pressable
                key={g}
                onPress={() => setGrade(g)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? COLORS.primary : colors.surface,
                    borderColor: active ? COLORS.accent : colors.border,
                  },
                ]}
              >
                <Text
                  style={{
                    color: active ? COLORS.accent : colors.text,
                    fontWeight: '700',
                    fontSize: 13,
                  }}
                >
                  {g}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <Input
          label={t('topicLabel')}
          value={topic}
          onChangeText={setTopic}
          placeholder="Masalan: Abdulla Avloniy va axloq tarbiyasi"
          error={error}
        />

        <Input
          label={t('goalLabel')}
          value={goal}
          onChangeText={setGoal}
          placeholder="Masalan: Mustaqil fikrlash va nutq madaniyatini oshirish"
          multiline
        />

        <Text style={[styles.label, { color: colors.text }]}>
          {t('durationLabel')}
        </Text>
        <View style={styles.durationRow}>
          {DURATIONS.map((d) => {
            const active = duration === d;
            return (
              <Pressable
                key={d}
                onPress={() => setDuration(d)}
                style={[
                  styles.durChip,
                  {
                    backgroundColor: active ? COLORS.primary : colors.surface,
                    borderColor: active ? COLORS.accent : colors.border,
                  },
                ]}
              >
                <Text
                  style={{
                    color: active ? COLORS.accent : colors.text,
                    fontWeight: '700',
                  }}
                >
                  {d} daq
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Button
          title={t('generateMethod')}
          onPress={handleGenerate}
          loading={generateMutation.isPending}
          size="lg"
          variant="accent"
          icon={<Ionicons name="sparkles" size={18} color={COLORS.primary} />}
          style={{ marginTop: 6 }}
        />

        {plan ? (
          <Card style={styles.planCard}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Badge label={t('generatedPlan')} variant="success" />
              <Pressable
                onPress={() => {
                  const stagesText = plan.stages
                    .map(
                      (s) =>
                        `${s.name} (${s.minutes} daq)\n${s.description}\nTavsiya: ${s.teacherAction}`
                    )
                    .join('\n\n');
                  Share.share({
                    message: `${plan.title}\n${plan.subject} • ${plan.grade}\n\n${stagesText}\n\nBaholash: ${plan.assessment}\nUyga vazifa: ${plan.homework}`,
                  });
                }}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}
              >
                <Ionicons
                  name="share-outline"
                  size={16}
                  color={COLORS.accentDark}
                />
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: '700',
                    color: COLORS.accentDark,
                  }}
                >
                  Ulashish
                </Text>
              </Pressable>
            </View>
            <Text style={[styles.planTitle, { color: colors.text }]}>
              {plan.title}
            </Text>
            <Text style={[styles.planPrinciple, { color: colors.textSecondary }]}>
              {plan.jadidPrinciple}
            </Text>

            {plan.stages.map((stage, idx) => (
              <View
                key={idx}
                style={[
                  styles.stageBox,
                  {
                    backgroundColor: colors.background,
                    borderColor: colors.border,
                  },
                ]}
              >
                <View style={styles.stageTop}>
                  <Text style={[styles.stageName, { color: colors.text }]}>
                    {stage.name}
                  </Text>
                  <Badge label={`${stage.minutes} daq`} variant="primary" />
                </View>
                <Text
                  style={[styles.stageDesc, { color: colors.textSecondary }]}
                >
                  {stage.description}
                </Text>
                <Text style={[styles.stageAct, { color: COLORS.accentDark }]}>
                  Tavsiya: {stage.teacherAction}
                </Text>
              </View>
            ))}

            <Text style={[styles.extraTitle, { color: colors.text }]}>
              Baholash:
            </Text>
            <Text style={[styles.extraBody, { color: colors.textSecondary }]}>
              {plan.assessment}
            </Text>

            <Text style={[styles.extraTitle, { color: colors.text }]}>
              Uyga vazifa:
            </Text>
            <Text style={[styles.extraBody, { color: colors.textSecondary }]}>
              {plan.homework}
            </Text>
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
    gap: 10,
    paddingBottom: 32,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    marginTop: 4,
  },
  chipsRow: {
    gap: 8,
    paddingBottom: 6,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.full,
    borderWidth: 1,
  },
  durationRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  durChip: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  planCard: {
    marginTop: 14,
    gap: 10,
  },
  planTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  planPrinciple: {
    fontSize: 13,
    fontStyle: 'italic',
    lineHeight: 19,
  },
  stageBox: {
    padding: 12,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    gap: 5,
  },
  stageTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  stageName: {
    fontSize: 14,
    fontWeight: '800',
    flex: 1,
  },
  stageDesc: {
    fontSize: 13,
    lineHeight: 19,
  },
  stageAct: {
    fontSize: 12,
    fontWeight: '600',
  },
  extraTitle: {
    fontSize: 13,
    fontWeight: '800',
    marginTop: 4,
  },
  extraBody: {
    fontSize: 13,
    lineHeight: 19,
  },
});
