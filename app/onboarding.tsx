import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewToken,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../src/components/ui/Button';
import { COLORS, RADIUS } from '../src/constants/theme';
import { useTheme } from '../src/hooks/useTheme';
import { useTranslation } from '../src/hooks/useTranslation';
import { useSettingsStore } from '../src/store/useSettingsStore';

const { width } = Dimensions.get('window');

interface SlideItem {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  titleKey: 'onboarding1Title' | 'onboarding2Title' | 'onboarding3Title';
  descKey: 'onboarding1Desc' | 'onboarding2Desc' | 'onboarding3Desc';
  accent: string;
}

const SLIDES: SlideItem[] = [
  {
    id: '1',
    icon: 'book-outline',
    titleKey: 'onboarding1Title',
    descKey: 'onboarding1Desc',
    accent: '#D2B475',
  },
  {
    id: '2',
    icon: 'git-network-outline',
    titleKey: 'onboarding2Title',
    descKey: 'onboarding2Desc',
    accent: '#16A34A',
  },
  {
    id: '3',
    icon: 'sparkles-outline',
    titleKey: 'onboarding3Title',
    descKey: 'onboarding3Desc',
    accent: '#2563EB',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useTranslation();
  const setHasSeenOnboarding = useSettingsStore((s) => s.setHasSeenOnboarding);
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList<SlideItem>>(null);

  const handleFinish = () => {
    setHasSeenOnboarding(true);
    router.replace('/(auth)/login');
  };

  const handleNext = () => {
    if (activeIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: activeIndex + 1,
        animated: true,
      });
    } else {
      handleFinish();
    }
  };

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        setActiveIndex(viewableItems[0].index);
      }
    }
  ).current;

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.topBar}>
        <Text style={[styles.brand, { color: colors.text }]}>
          JADID <Text style={{ color: COLORS.accent }}>AI</Text>
        </Text>
        <Pressable onPress={handleFinish} hitSlop={10}>
          <Text style={[styles.skip, { color: colors.textSecondary }]}>
            {t('skip')}
          </Text>
        </Pressable>
      </View>

      <FlatList
        ref={flatListRef}
        data={SLIDES}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View
              style={[
                styles.illustration,
                {
                  backgroundColor: colors.primary,
                  borderColor: COLORS.accent,
                },
              ]}
            >
              <Ionicons name={item.icon} size={64} color={COLORS.accent} />
            </View>
            <Text style={[styles.title, { color: colors.text }]}>
              {t(item.titleKey)}
            </Text>
            <Text style={[styles.desc, { color: colors.textSecondary }]}>
              {t(item.descKey)}
            </Text>
          </View>
        )}
      />

      <View style={styles.bottom}>
        <View style={styles.dots}>
          {SLIDES.map((s, idx) => (
            <View
              key={s.id}
              style={[
                styles.dot,
                {
                  width: idx === activeIndex ? 26 : 8,
                  backgroundColor:
                    idx === activeIndex ? COLORS.accent : colors.border,
                },
              ]}
            />
          ))}
        </View>

        <Button
          title={activeIndex === SLIDES.length - 1 ? t('start') : t('next')}
          onPress={handleNext}
          size="lg"
          variant="primary"
          icon={
            <Ionicons
              name={
                activeIndex === SLIDES.length - 1
                  ? 'rocket-outline'
                  : 'arrow-forward'
              }
              size={18}
              color={colors.white}
            />
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  brand: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 1,
  },
  skip: {
    fontSize: 14,
    fontWeight: '600',
  },
  slide: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  illustration: {
    width: 164,
    height: 164,
    borderRadius: RADIUS.xxl,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 34,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 14,
    lineHeight: 31,
  },
  desc: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 23,
  },
  bottom: {
    paddingHorizontal: 24,
    paddingBottom: 28,
    gap: 22,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: 99,
  },
});
