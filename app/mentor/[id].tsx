import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../src/components/ui/Button';
import { Card } from '../../src/components/ui/Card';
import { ScreenHeader } from '../../src/components/ui/ScreenHeader';
import {
  EmptyState,
  LoadingState,
} from '../../src/components/ui/StateViews';
import { COLORS, RADIUS } from '../../src/constants/theme';
import { useTheme } from '../../src/hooks/useTheme';
import { useTranslation } from '../../src/hooks/useTranslation';
import { mentorService } from '../../src/services/mentorService';
import { useAppStore } from '../../src/store/useAppStore';
import {
  PdfDocumentData,
  PdfDocumentModal,
} from '../../src/components/ui/PdfDocumentModal';
import {
  speakText,
  stopSpeaking,
} from '../../src/utils/mediaExport';

export default function MentorDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const { t, loc } = useTranslation();
  const createChatSession = useAppStore((s) => s.createChatSession);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [pdfData, setPdfData] = useState<PdfDocumentData | null>(null);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const { data: mentor, isLoading } = useQuery({
    queryKey: ['mentor', id],
    queryFn: () => mentorService.getMentorById(id || ''),
    enabled: Boolean(id),
  });

  const handleStartChat = () => {
    if (!mentor) return;
    createChatSession(mentor.id, loc(mentor.name));
    router.push('/(tabs)/chat');
  };

  const handleToggleAudio = () => {
    if (!mentor) return;
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      const fullText = `${loc(mentor.name)}. ${loc(mentor.biography)}. ${loc(
        mentor.quote
      )}`;
      speakText(fullText, {
        onDone: () => setIsSpeaking(false),
        onError: () => setIsSpeaking(false),
      });
    }
  };

  const handleExportPdf = () => {
    if (!mentor) return;
    setPdfData({
      eyebrow: 'TAFAKKUR AI • JADID MUTAFAKKIRLARI MEROSI',
      title: loc(mentor.name),
      subtitle: `${mentor.years} • ${loc(mentor.birthPlace)} • ${loc(mentor.specialty)}`,
      highlight: `«${loc(mentor.quote)}»`,
      sections: [
        { heading: 'Biografiya', body: loc(mentor.biography) },
        {
          heading: 'Asosiy asarlari',
          body: mentor.works.map((w) => `• ${loc(w)}`).join('\n'),
        },
        {
          heading: 'Pedagogik qarashlari',
          body: mentor.pedagogicalViews.map((v) => `• ${loc(v)}`).join('\n'),
        },
      ],
    });
  };

  if (isLoading) {
    return (
      <SafeAreaView
        style={[styles.safe, { backgroundColor: colors.background }]}
      >
        <ScreenHeader title={t('mentorTitle')} showBack />
        <LoadingState />
      </SafeAreaView>
    );
  }

  if (!mentor) {
    return (
      <SafeAreaView
        style={[styles.safe, { backgroundColor: colors.background }]}
      >
        <ScreenHeader title={t('mentorTitle')} showBack />
        <EmptyState />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScreenHeader title={loc(mentor.name)} showBack />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={[mentor.accentColor, COLORS.primary]}
          style={styles.hero}
        >
          <View style={styles.avatar}>
            <Text style={styles.initials}>{mentor.initials}</Text>
          </View>
          <Text style={styles.heroName}>{loc(mentor.name)}</Text>
          <Text style={styles.heroYears}>
            {mentor.years} • {loc(mentor.birthPlace)}
          </Text>
          <Text style={styles.heroSpec}>{loc(mentor.specialty)}</Text>
        </LinearGradient>

        <View style={styles.mediaRow}>
          <Button
            title={isSpeaking ? 'Toʻxtatish' : 'Audio tinglash'}
            onPress={handleToggleAudio}
            variant={isSpeaking ? 'danger' : 'primary'}
            size="sm"
            style={{ flex: 1 }}
            icon={
              <Ionicons
                name={isSpeaking ? 'stop-circle-outline' : 'volume-high-outline'}
                size={16}
                color={isSpeaking ? colors.error : colors.white}
              />
            }
          />
          <Button
            title="PDF yuklab olish"
            onPress={handleExportPdf}
            variant="accent"
            size="sm"
            style={{ flex: 1 }}
            icon={
              <Ionicons
                name="document-text-outline"
                size={16}
                color={COLORS.primary}
              />
            }
          />
        </View>

        <Card style={styles.quoteCard}>
          <Ionicons
            name="chatbox-ellipses-outline"
            size={20}
            color={COLORS.accent}
          />
          <Text style={[styles.quoteText, { color: colors.text }]}>
            «{loc(mentor.quote)}»
          </Text>
        </Card>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          {t('biography')}
        </Text>
        <Card>
          <Text style={[styles.bodyText, { color: colors.textSecondary }]}>
            {loc(mentor.biography)}
          </Text>
        </Card>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          {t('works')} (PDF)
        </Text>
        <Card style={styles.listCard}>
          {mentor.works.map((work, index) => (
            <Pressable
              key={index}
              onPress={() =>
                setPdfData({
                  eyebrow: 'TAFAKKUR AI • JADID ASARLARI TOʻPLAMI',
                  title: loc(work),
                  subtitle: `Muallif: ${loc(mentor.name)} (${mentor.years})`,
                  highlight: `«${loc(mentor.quote)}»`,
                  sections: [
                    { heading: 'Asar va muallif haqida', body: loc(mentor.biography) },
                    {
                      heading: 'Asosiy pedagogik gʻoyalar',
                      body: mentor.pedagogicalViews
                        .map((v) => `• ${loc(v)}`)
                        .join('\n'),
                    },
                  ],
                })
              }
              style={({ pressed }) => [
                styles.workRow,
                {
                  backgroundColor: colors.background,
                  borderColor: colors.border,
                  opacity: pressed ? 0.78 : 1,
                },
              ]}
            >
              <Ionicons
                name="document-text-outline"
                size={18}
                color={COLORS.accentDark}
              />
              <Text style={[styles.bulletText, { color: colors.text }]}>
                {loc(work)}
              </Text>
              <View style={styles.pdfTag}>
                <Text style={styles.pdfTagText}>PDF</Text>
              </View>
            </Pressable>
          ))}
        </Card>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          {t('pedagogicalViews')}
        </Text>
        <Card style={styles.listCard}>
          {mentor.pedagogicalViews.map((view, index) => (
            <View key={index} style={styles.bulletRow}>
              <Ionicons
                name="checkmark-circle-outline"
                size={17}
                color={colors.success}
              />
              <Text style={[styles.bulletText, { color: colors.textSecondary }]}>
                {loc(view)}
              </Text>
            </View>
          ))}
        </Card>

        <Button
          title={t('askMentor')}
          onPress={handleStartChat}
          size="lg"
          variant="accent"
          icon={<Ionicons name="sparkles" size={18} color={COLORS.primary} />}
          style={styles.cta}
        />
      </ScrollView>

      <PdfDocumentModal
        visible={Boolean(pdfData)}
        data={pdfData}
        onClose={() => setPdfData(null)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: {
    padding: 16,
    paddingBottom: 32,
    gap: 12,
  },
  hero: {
    borderRadius: RADIUS.xl,
    padding: 22,
    alignItems: 'center',
    gap: 6,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: 1.5,
    borderColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  initials: {
    color: COLORS.accent,
    fontSize: 26,
    fontWeight: '800',
  },
  heroName: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
  },
  heroYears: {
    color: COLORS.accentLight,
    fontSize: 13,
    fontWeight: '600',
  },
  heroSpec: {
    color: '#CBD5E1',
    fontSize: 13,
    textAlign: 'center',
  },
  mediaRow: {
    flexDirection: 'row',
    gap: 10,
  },
  quoteCard: {
    gap: 8,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.accent,
  },
  quoteText: {
    fontSize: 14,
    fontStyle: 'italic',
    lineHeight: 21,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginTop: 6,
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 22,
  },
  listCard: {
    gap: 10,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  workRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 11,
    borderRadius: 10,
    borderWidth: 1,
  },
  pdfTag: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  pdfTagText: {
    color: COLORS.accent,
    fontSize: 10,
    fontWeight: '800',
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  cta: {
    marginTop: 10,
  },
});
