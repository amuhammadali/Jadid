import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Badge } from '../src/components/ui/Badge';
import { Button } from '../src/components/ui/Button';
import { Card } from '../src/components/ui/Card';
import { ScreenHeader } from '../src/components/ui/ScreenHeader';
import { COLORS } from '../src/constants/theme';
import { useTheme } from '../src/hooks/useTheme';
import { useTranslation } from '../src/hooks/useTranslation';
import { speakText, stopSpeaking } from '../src/utils/mediaExport';

type VoiceState = 'idle' | 'recording' | 'processing' | 'ready' | 'playing';

const SAMPLE_QA = [
  {
    q: 'Oʻquvchilarda kitobxonlikka qiziqishni qanday uygʻotish mumkin?',
    a: 'Abdulla Avloniy va Isʼhoqxon Ibrat fikricha, kitobxonlik majburlash bilan emas, ibrat va qiziqarli muhokama orqali shakllanadi. Har darsning oxirgi 5 daqiqasida bir hikmatli voqeani yarimida toʻxtatib, davomini oʻqishga qiziqtiring.',
  },
  {
    q: 'Sinfda intizomni jazolashsiz saqlash yoʻli qanday?',
    a: 'Abdurauf Fitrat taʼkidlaganidek, ichki intizom qoʻrquvdan emas, hurmatdan tugʻiladi. Sinf qoidalarini oʻquvchilarning oʻzlari bilan birga tuzing va har bir kichik yutuqni eʼtirof eting.',
  },
];

export default function JadidVoiceScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();

  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const [selectedSample, setSelectedSample] = useState(0);
  const [subtitleIndex, setSubtitleIndex] = useState(0);

  const pulseAnim = useRef(new Animated.Value(1)).current;
  const barAnims = useRef([
    new Animated.Value(0.3),
    new Animated.Value(0.6),
    new Animated.Value(0.9),
    new Animated.Value(0.5),
    new Animated.Value(0.3),
  ]).current;

  useEffect(() => {
    if (voiceState === 'recording' || voiceState === 'playing') {
      const loop = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.18,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
        ])
      );
      const barLoops = barAnims.map((bar, idx) =>
        Animated.loop(
          Animated.sequence([
            Animated.timing(bar, {
              toValue: 1,
              duration: 280 + idx * 70,
              useNativeDriver: true,
            }),
            Animated.timing(bar, {
              toValue: 0.25,
              duration: 280 + idx * 70,
              useNativeDriver: true,
            }),
          ])
        )
      );
      loop.start();
      barLoops.forEach((b) => b.start());
      return () => {
        loop.stop();
        barLoops.forEach((b) => b.stop());
      };
    } else {
      pulseAnim.setValue(1);
      barAnims.forEach((b) => b.setValue(0.3));
    }
  }, [voiceState]);

  useEffect(() => {
    if (voiceState !== 'playing') return;
    const words = SAMPLE_QA[selectedSample].a.split(' ');
    const interval = setInterval(() => {
      setSubtitleIndex((prev) => {
        if (prev >= words.length) {
          setVoiceState('ready');
          return words.length;
        }
        return prev + 2;
      });
    }, 350);
    return () => clearInterval(interval);
  }, [voiceState, selectedSample]);

  const handleMicPress = () => {
    if (voiceState === 'idle' || voiceState === 'ready') {
      setVoiceState('recording');
    } else if (voiceState === 'recording') {
      setVoiceState('processing');
      setTimeout(() => {
        setSubtitleIndex(0);
        setVoiceState('ready');
      }, 900);
    }
  };

  const handlePlayToggle = () => {
    if (voiceState === 'playing') {
      stopSpeaking();
      setVoiceState('ready');
    } else {
      setSubtitleIndex(2);
      setVoiceState('playing');
      speakText(SAMPLE_QA[selectedSample].a, {
        onDone: () => setVoiceState('ready'),
        onError: () => setVoiceState('ready'),
      });
    }
  };

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const currentQA = SAMPLE_QA[selectedSample];
  const words = currentQA.a.split(' ');
  const visibleSubtitle =
    voiceState === 'playing'
      ? words.slice(0, Math.max(4, subtitleIndex)).join(' ')
      : currentQA.a;

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScreenHeader
        title={t('voiceTitle')}
        subtitle={t('voiceSubtitle')}
        showBack
      />

      <ScrollView contentContainerStyle={styles.scroll}>
        <Card style={styles.noteCard}>
          <Ionicons
            name="information-circle-outline"
            size={20}
            color={COLORS.accentDark}
          />
          <Text style={[styles.noteText, { color: colors.textSecondary }]}>
            {t('voiceNote')}
          </Text>
        </Card>

        <View style={styles.samplesWrap}>
          {SAMPLE_QA.map((item, idx) => (
            <Pressable
              key={idx}
              onPress={() => {
                setSelectedSample(idx);
                setVoiceState('ready');
                setSubtitleIndex(item.a.split(' ').length);
              }}
              style={[
                styles.sampleChip,
                {
                  backgroundColor:
                    selectedSample === idx ? COLORS.primary : colors.surface,
                  borderColor:
                    selectedSample === idx ? COLORS.accent : colors.border,
                },
              ]}
            >
              <Text
                style={{
                  color:
                    selectedSample === idx
                      ? COLORS.accent
                      : colors.textSecondary,
                  fontSize: 12,
                  fontWeight: '700',
                }}
                numberOfLines={1}
              >
                {item.q}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.micStage}>
          <Animated.View
            style={[
              styles.pulseRing,
              {
                borderColor:
                  voiceState === 'recording' ? colors.error : COLORS.accent,
                transform: [{ scale: pulseAnim }],
              },
            ]}
          >
            <Pressable
              onPress={handleMicPress}
              style={[
                styles.micButton,
                {
                  backgroundColor:
                    voiceState === 'recording' ? colors.error : COLORS.primary,
                },
              ]}
            >
              <Ionicons
                name={voiceState === 'recording' ? 'stop' : 'mic'}
                size={42}
                color={COLORS.accent}
              />
            </Pressable>
          </Animated.View>

          <View style={styles.waveRow}>
            {barAnims.map((bar, i) => (
              <Animated.View
                key={i}
                style={[
                  styles.waveBar,
                  {
                    backgroundColor:
                      voiceState === 'recording' ? colors.error : COLORS.accent,
                    transform: [{ scaleY: bar }],
                  },
                ]}
              />
            ))}
          </View>

          <Text style={[styles.statusText, { color: colors.text }]}>
            {voiceState === 'recording'
              ? t('listening')
              : voiceState === 'processing'
              ? t('processingVoice')
              : t('tapToSpeak')}
          </Text>
        </View>

        {(voiceState === 'ready' || voiceState === 'playing') && (
          <Card style={styles.subtitleCard}>
            <View style={styles.subHeader}>
              <Badge label={t('subtitles')} variant="primary" />
              <Button
                title={
                  voiceState === 'playing'
                    ? t('stopResponse')
                    : t('playResponse')
                }
                onPress={handlePlayToggle}
                size="sm"
                variant="accent"
                icon={
                  <Ionicons
                    name={voiceState === 'playing' ? 'pause' : 'volume-high'}
                    size={16}
                    color={COLORS.primary}
                  />
                }
              />
            </View>

            <Text style={[styles.questionText, { color: colors.textMuted }]}>
              «{currentQA.q}»
            </Text>
            <Text style={[styles.subtitleText, { color: colors.text }]}>
              {visibleSubtitle}
            </Text>
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: {
    padding: 16,
    gap: 16,
    paddingBottom: 32,
  },
  noteCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  noteText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
  },
  samplesWrap: {
    gap: 8,
  },
  sampleChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  micStage: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 28,
    gap: 18,
  },
  pulseRing: {
    width: 132,
    height: 132,
    borderRadius: 66,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micButton: {
    width: 104,
    height: 104,
    borderRadius: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusText: {
    fontSize: 15,
    fontWeight: '700',
  },
  waveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 32,
  },
  waveBar: {
    width: 5,
    height: 28,
    borderRadius: 3,
  },
  subtitleCard: {
    gap: 10,
  },
  subHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  questionText: {
    fontSize: 13,
    fontStyle: 'italic',
  },
  subtitleText: {
    fontSize: 15,
    lineHeight: 23,
    fontWeight: '500',
  },
});
