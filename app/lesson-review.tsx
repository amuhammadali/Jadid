import { Ionicons } from '@expo/vector-icons';
import { useMutation } from '@tanstack/react-query';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Badge } from '../src/components/ui/Badge';
import { Button } from '../src/components/ui/Button';
import { Card } from '../src/components/ui/Card';
import { Input } from '../src/components/ui/Input';
import { ScreenHeader } from '../src/components/ui/ScreenHeader';
import { COLORS } from '../src/constants/theme';
import { useTheme } from '../src/hooks/useTheme';
import { useTranslation } from '../src/hooks/useTranslation';
import { expansionService } from '../src/services/expansionService';

export default function LessonReviewScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();

  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Ona tili');
  const [content, setContent] = useState('');
  const [error, setError] = useState<string | undefined>();

  const reviewMutation = useMutation({
    mutationFn: expansionService.reviewLesson,
  });

  const handleAnalyze = () => {
    if (content.trim().length < 15) {
      setError('Dars konspektini kamida 15 ta belgi bilan kiriting');
      return;
    }
    setError(undefined);
    reviewMutation.mutate({
      title: title.trim() || 'Dars konspekti',
      subject,
      content,
    });
  };

  const result = reviewMutation.data;

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScreenHeader
        title={t('reviewerTitle')}
        subtitle={t('reviewerSubtitle')}
        showBack
      />
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <Input
          label="Dars mavzusi"
          value={title}
          onChangeText={setTitle}
          placeholder="Masalan: Abdulla Avloniy — Yaxshi xulqlar"
        />
        <Input
          label={t('subjectLabel')}
          value={subject}
          onChangeText={setSubject}
          placeholder="Ona tili"
        />
        <Input
          label="Dars konspekti yoki rejasi"
          value={content}
          onChangeText={setContent}
          placeholder="Dars bosqichlari, savol-javob, guruh ishi va tarbiyaviy maqsadni yozing..."
          multiline
          numberOfLines={5}
          style={{ minHeight: 110, textAlignVertical: 'top' }}
          error={error}
        />

        <Button
          title="Jadidona tahlil qilish"
          onPress={handleAnalyze}
          loading={reviewMutation.isPending}
          size="lg"
          variant="accent"
          icon={<Ionicons name="sparkles" size={18} color={COLORS.primary} />}
        />

        {result ? (
          <Card style={styles.resultCard}>
            <View style={styles.scoreHeader}>
              <Badge
                label={`Umumiy ball: ${result.overallScore}/100`}
                variant="success"
              />
            </View>
            <Text style={[styles.alignText, { color: colors.text }]}>
              {result.jadidAlignment}
            </Text>

            <Text style={[styles.subHead, { color: colors.success }]}>
              Kuchli tomonlar:
            </Text>
            {result.strengths.map((s, idx) => (
              <View key={idx} style={styles.row}>
                <Ionicons
                  name="checkmark-circle"
                  size={17}
                  color={colors.success}
                />
                <Text style={[styles.rowTxt, { color: colors.textSecondary }]}>
                  {s}
                </Text>
              </View>
            ))}

            {result.improvements.length > 0 ? (
              <>
                <Text style={[styles.subHead, { color: COLORS.accentDark }]}>
                  Takomillashtirish uchun tavsiyalar:
                </Text>
                {result.improvements.map((imp, idx) => (
                  <View key={idx} style={styles.row}>
                    <Ionicons
                      name="bulb-outline"
                      size={17}
                      color={COLORS.accentDark}
                    />
                    <Text
                      style={[styles.rowTxt, { color: colors.textSecondary }]}
                    >
                      {imp}
                    </Text>
                  </View>
                ))}
              </>
            ) : null}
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
    gap: 8,
    paddingBottom: 32,
  },
  resultCard: {
    marginTop: 14,
    gap: 10,
  },
  scoreHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  alignText: {
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 20,
  },
  subHead: {
    fontSize: 13,
    fontWeight: '800',
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'flex-start',
  },
  rowTxt: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
  },
});
