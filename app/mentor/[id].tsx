import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../src/components/ui/Button';
import { Card } from '../../src/components/ui/Card';
import {
  PdfDocumentData,
  PdfDocumentModal,
} from '../../src/components/ui/PdfDocumentModal';
import { ScreenHeader } from '../../src/components/ui/ScreenHeader';
import {
  EmptyState,
  LoadingState,
} from '../../src/components/ui/StateViews';
import { COLORS, RADIUS } from '../../src/constants/theme';
import { useTheme } from '../../src/hooks/useTheme';
import { useTranslation } from '../../src/hooks/useTranslation';
import { MENTOR_PORTAL_DATA } from '../../src/services/mentorPortalData';
import { getMentorWorkPdfData } from '../../src/services/mentorWorksData';
import { mentorService } from '../../src/services/mentorService';
import { useAppStore } from '../../src/store/useAppStore';
import { speakText, stopSpeaking } from '../../src/utils/mediaExport';

type PortalTab =
  | 'about'
  | 'works'
  | 'articles'
  | 'poems'
  | 'memoirs'
  | 'quotes';

const PORTAL_TABS: { key: PortalTab; labelLat: string; labelCyr: string }[] = [
  { key: 'about', labelLat: 'Jadid haqida', labelCyr: 'Жадид ҳақида' },
  { key: 'works', labelLat: 'Asarlar', labelCyr: 'Асарлар' },
  { key: 'articles', labelLat: 'Maqolalar', labelCyr: 'Мақолалар' },
  { key: 'poems', labelLat: 'Sheʼrlar', labelCyr: 'Шеърлар' },
  { key: 'memoirs', labelLat: 'Esdaliklar', labelCyr: 'Эсдаликлар' },
  { key: 'quotes', labelLat: 'Hikmatli soʻzlar', labelCyr: 'Ҳикматли сўзлар' },
];

export default function MentorDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const { t, loc, language } = useTranslation();
  const isCyr = language === 'uz_cyr';
  const createChatSession = useAppStore((s) => s.createChatSession);

  const [activeTab, setActiveTab] = useState<PortalTab>('about');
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

  const handleSpeak = (text: string) => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      speakText(text, {
        onDone: () => setIsSpeaking(false),
        onError: () => setIsSpeaking(false),
      });
    }
  };

  const handleExportProfilePdf = () => {
    if (!mentor) return;
    const portal = MENTOR_PORTAL_DATA[mentor.id];
    setPdfData({
      eyebrow: 'TAFAKKUR AI • JADID MUTAFAKKIRLARI MEROSI',
      title: loc(mentor.name),
      subtitle: `${mentor.years} • ${loc(mentor.birthPlace)} • ${loc(mentor.specialty)}`,
      highlight: `«${loc(mentor.quote)}»`,
      sections: [
        ...(portal?.bioSections.map((s) => ({
          heading: loc(s.heading),
          body: loc(s.body),
        })) || [{ heading: 'Biografiya', body: loc(mentor.biography) }]),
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

  const portal = MENTOR_PORTAL_DATA[mentor.id];

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <ScreenHeader title={loc(mentor.name)} showBack />

      {/* Top Portal Tab Bar (jadidlar.uz style) */}
      <View
        style={[
          styles.tabBarWrap,
          { backgroundColor: colors.surface, borderBottomColor: colors.border },
        ]}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabBar}
        >
          {PORTAL_TABS.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <Pressable
                key={tab.key}
                onPress={() => setActiveTab(tab.key)}
                style={[
                  styles.tabItem,
                  active && { borderBottomColor: COLORS.accent },
                ]}
              >
                <Text
                  style={[
                    styles.tabText,
                    {
                      color: active ? colors.text : colors.textSecondary,
                      fontWeight: active ? '800' : '600',
                    },
                  ]}
                >
                  {isCyr ? tab.labelCyr : tab.labelLat}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Portrait + Header Card */}
        <Card style={styles.portalHeaderCard}>
          <View style={styles.portraitRow}>
            <LinearGradient
              colors={[mentor.accentColor, COLORS.primary]}
              style={styles.portraitBox}
            >
              <Text style={styles.portraitInitials}>{mentor.initials}</Text>
            </LinearGradient>
            <View style={styles.portraitInfo}>
              <Text style={[styles.portalName, { color: colors.text }]}>
                {loc(mentor.name)}
              </Text>
              <Text style={styles.portalYears}>({mentor.years})</Text>
              <Text
                style={[styles.portalMeta, { color: colors.textSecondary }]}
              >
                {loc(mentor.birthPlace)} • {loc(mentor.specialty)}
              </Text>
            </View>
          </View>

          <View style={styles.mediaRow}>
            <Button
              title={
                isSpeaking
                  ? isCyr
                    ? 'Тўхтатиш'
                    : 'Toʻxtatish'
                  : isCyr
                  ? 'Аудио тинглаш'
                  : 'Audio tinglash'
              }
              onPress={() =>
                handleSpeak(
                  `${loc(mentor.name)}. ${loc(mentor.biography)}. ${loc(
                    mentor.quote
                  )}`
                )
              }
              variant={isSpeaking ? 'danger' : 'primary'}
              size="sm"
              style={{ flex: 1 }}
              icon={
                <Ionicons
                  name={
                    isSpeaking ? 'stop-circle-outline' : 'volume-high-outline'
                  }
                  size={16}
                  color={isSpeaking ? colors.error : colors.white}
                />
              }
            />
            <Button
              title={isCyr ? 'PDF юклаш' : 'PDF yuklab olish'}
              onPress={handleExportProfilePdf}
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
        </Card>

        {/* TAB 1: JADID HAQIDA */}
        {activeTab === 'about' && (
          <>
            <Card style={styles.quoteCard}>
              <Ionicons
                name="chatbox-ellipses-outline"
                size={18}
                color={COLORS.accent}
              />
              <Text style={[styles.quoteText, { color: colors.text }]}>
                «{loc(mentor.quote)}»
              </Text>
            </Card>

            {portal?.bioSections.map((sec, idx) => (
              <Card key={idx} style={styles.sectionCard}>
                <Text style={[styles.bodyText, { color: colors.textSecondary }]}>
                  <Text style={[styles.boldLead, { color: colors.text }]}>
                    {loc(sec.heading)}.{' '}
                  </Text>
                  {loc(sec.body)}
                </Text>
              </Card>
            ))}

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
                  <Text
                    style={[styles.bulletText, { color: colors.textSecondary }]}
                  >
                    {loc(view)}
                  </Text>
                </View>
              ))}
            </Card>
          </>
        )}

        {/* TAB 2: ASARLAR (PDF) */}
        {activeTab === 'works' && (
          <>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              {t('works')} (PDF)
            </Text>
            <Card style={styles.listCard}>
              {mentor.works.map((work, index) => (
                <Pressable
                  key={index}
                  onPress={() =>
                    setPdfData(getMentorWorkPdfData(mentor, work, loc))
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
                    name="book-outline"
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
          </>
        )}

        {/* TAB 3: MAQOLALAR */}
        {activeTab === 'articles' && (
          <>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              {isCyr ? 'Мақолалар' : 'Maqolalar'}
            </Text>
            {(portal?.articles || []).map((art) => (
              <Card key={art.id} style={styles.itemCard}>
                <View style={styles.itemTopRow}>
                  <Text style={styles.metaBadge}>
                    {art.publication} • {art.year}
                  </Text>
                  <Pressable
                    onPress={() =>
                      setPdfData({
                        eyebrow: 'TAFAKKUR AI • MATBUOT VA MAQOLALAR (PDF)',
                        title: loc(art.title),
                        subtitle: `${loc(mentor.name)} • ${art.publication} (${art.year})`,
                        highlight: loc(art.summary),
                        sections: [{ body: loc(art.content) }],
                      })
                    }
                    style={styles.pdfTag}
                  >
                    <Text style={styles.pdfTagText}>PDF</Text>
                  </Pressable>
                </View>
                <Text style={[styles.itemTitle, { color: colors.text }]}>
                  {loc(art.title)}
                </Text>
                <Text
                  style={[styles.bodyText, { color: colors.textSecondary }]}
                >
                  {loc(art.content)}
                </Text>
              </Card>
            ))}
          </>
        )}

        {/* TAB 4: SHE'RLAR */}
        {activeTab === 'poems' && (
          <>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              {isCyr ? 'Шеърлар' : 'Sheʼrlar'}
            </Text>
            {(portal?.poems || []).map((poem) => (
              <Card key={poem.id} style={styles.itemCard}>
                <View style={styles.itemTopRow}>
                  <Text style={styles.metaBadge}>{poem.year}</Text>
                  <View style={styles.rowActions}>
                    <Pressable
                      onPress={() =>
                        handleSpeak(`${loc(poem.title)}. ${loc(poem.text)}`)
                      }
                      style={styles.iconBtn}
                    >
                      <Ionicons
                        name="volume-high-outline"
                        size={17}
                        color={COLORS.accentDark}
                      />
                    </Pressable>
                    <Pressable
                      onPress={() =>
                        setPdfData({
                          eyebrow: 'TAFAKKUR AI • SHEʼRIYAT (PDF)',
                          title: loc(poem.title),
                          subtitle: `${loc(mentor.name)} (${poem.year})`,
                          sections: [{ body: loc(poem.text) }],
                        })
                      }
                      style={styles.pdfTag}
                    >
                      <Text style={styles.pdfTagText}>PDF</Text>
                    </Pressable>
                  </View>
                </View>
                <Text style={[styles.itemTitle, { color: colors.text }]}>
                  {loc(poem.title)}
                </Text>
                <Text style={[styles.poemText, { color: colors.textSecondary }]}>
                  {loc(poem.text)}
                </Text>
              </Card>
            ))}
          </>
        )}

        {/* TAB 5: ESDALIKLAR */}
        {activeTab === 'memoirs' && (
          <>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              {isCyr ? 'Эсдаликлар' : 'Esdaliklar'}
            </Text>
            {(portal?.memoirs || []).map((mem) => (
              <Card key={mem.id} style={styles.itemCard}>
                <View style={styles.itemTopRow}>
                  <Text style={styles.metaBadge}>{loc(mem.source)}</Text>
                  <Pressable
                    onPress={() =>
                      setPdfData({
                        eyebrow: 'TAFAKKUR AI • ESDALIKLAR (PDF)',
                        title: loc(mem.title),
                        subtitle: `${loc(mentor.name)} • ${loc(mem.source)}`,
                        sections: [{ body: loc(mem.content) }],
                      })
                    }
                    style={styles.pdfTag}
                  >
                    <Text style={styles.pdfTagText}>PDF</Text>
                  </Pressable>
                </View>
                <Text style={[styles.itemTitle, { color: colors.text }]}>
                  {loc(mem.title)}
                </Text>
                <Text
                  style={[styles.bodyText, { color: colors.textSecondary }]}
                >
                  {loc(mem.content)}
                </Text>
              </Card>
            ))}
          </>
        )}

        {/* TAB 6: HIKMATLI SO'ZLAR */}
        {activeTab === 'quotes' && (
          <>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              {isCyr ? 'Ҳикматли сўзлар' : 'Hikmatli soʻzlar'}
            </Text>
            {(portal?.wiseQuotes || [mentor.quote]).map((q, idx) => (
              <Card key={idx} style={styles.quoteCard}>
                <View style={styles.itemTopRow}>
                  <Ionicons
                    name="sparkles-outline"
                    size={16}
                    color={COLORS.accentDark}
                  />
                  <Pressable
                    onPress={() => handleSpeak(loc(q))}
                    style={styles.iconBtn}
                  >
                    <Ionicons
                      name="volume-high-outline"
                      size={16}
                      color={COLORS.accentDark}
                    />
                  </Pressable>
                </View>
                <Text style={[styles.quoteText, { color: colors.text }]}>
                  «{loc(q)}»
                </Text>
              </Card>
            ))}
          </>
        )}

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
  tabBarWrap: {
    borderBottomWidth: 1,
  },
  tabBar: {
    paddingHorizontal: 12,
    gap: 4,
  },
  tabItem: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  tabItemActive: {
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    fontSize: 13,
  },
  scroll: {
    padding: 16,
    paddingBottom: 32,
    gap: 12,
  },
  portalHeaderCard: {
    gap: 14,
  },
  portraitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  portraitBox: {
    width: 78,
    height: 92,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.accent,
  },
  portraitInitials: {
    color: COLORS.accent,
    fontSize: 28,
    fontWeight: '800',
  },
  portraitInfo: {
    flex: 1,
    gap: 3,
  },
  portalName: {
    fontSize: 20,
    fontWeight: '800',
  },
  portalYears: {
    color: '#8B1E2B',
    fontSize: 14,
    fontWeight: '700',
  },
  portalMeta: {
    fontSize: 12,
    lineHeight: 17,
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
  sectionCard: {
    gap: 6,
  },
  boldLead: {
    fontWeight: '800',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginTop: 4,
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 22,
  },
  poemText: {
    fontSize: 14,
    lineHeight: 23,
    fontStyle: 'italic',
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
  itemCard: {
    gap: 8,
  },
  itemTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  metaBadge: {
    color: COLORS.accentDark,
    fontSize: 11,
    fontWeight: '700',
    flex: 1,
  },
  rowActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    padding: 4,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  cta: {
    marginTop: 10,
  },
});
