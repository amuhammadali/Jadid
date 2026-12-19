import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Badge } from '../../src/components/ui/Badge';
import { Card } from '../../src/components/ui/Card';
import { ScreenHeader } from '../../src/components/ui/ScreenHeader';
import {
  EmptyState,
  LoadingState,
} from '../../src/components/ui/StateViews';
import { COLORS } from '../../src/constants/theme';
import { useTheme } from '../../src/hooks/useTheme';
import { useTranslation } from '../../src/hooks/useTranslation';
import { knowledgeService } from '../../src/services/modulesService';
import { useAppStore } from '../../src/store/useAppStore';

export default function KnowledgeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const { t, loc } = useTranslation();
  const savedIds = useAppStore((s) => s.savedKnowledgeIds);
  const toggleSave = useAppStore((s) => s.toggleSaveKnowledge);
  const setLastReadKnowledgeId = useAppStore((s) => s.setLastReadKnowledgeId);

  const { data: items = [], isLoading } = useQuery({
    queryKey: ['knowledge'],
    queryFn: knowledgeService.getAll,
  });

  const item = items.find((k) => k.id === id);

  useEffect(() => {
    if (item?.id) {
      setLastReadKnowledgeId(item.id);
    }
  }, [item?.id]);
  const isSaved = item ? savedIds.includes(item.id) : false;

  if (isLoading) {
    return (
      <SafeAreaView
        style={[styles.safe, { backgroundColor: colors.background }]}
      >
        <ScreenHeader title={t('knowledgeTitle')} showBack />
        <LoadingState />
      </SafeAreaView>
    );
  }

  if (!item) {
    return (
      <SafeAreaView
        style={[styles.safe, { backgroundColor: colors.background }]}
      >
        <ScreenHeader title={t('knowledgeTitle')} showBack />
        <EmptyState />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScreenHeader
        title={
          item.type === 'hadis'
            ? t('hadiths')
            : item.type === 'hikoya'
            ? t('stories')
            : item.type === 'book'
            ? t('books')
            : t('articles')
        }
        showBack
        rightElement={
          <Pressable
            onPress={() => toggleSave(item.id)}
            style={[
              styles.saveBtn,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Ionicons
              name={isSaved ? 'bookmark' : 'bookmark-outline'}
              size={20}
              color={isSaved ? COLORS.accentDark : colors.text}
            />
          </Pressable>
        }
      />

      <ScrollView contentContainerStyle={styles.scroll}>
        <Badge label={item.category.toUpperCase()} />
        <Text style={[styles.title, { color: colors.text }]}>
          {loc(item.title)}
        </Text>
        <Text style={[styles.meta, { color: colors.textSecondary }]}>
          {loc(item.author)} • {item.year} • {item.readTimeMinutes}{' '}
          {t('readTime')}
        </Text>

        <Card style={styles.summaryCard}>
          <Text style={[styles.summaryText, { color: colors.text }]}>
            {loc(item.summary)}
          </Text>
        </Card>

        <Card>
          <Text style={[styles.contentText, { color: colors.textSecondary }]}>
            {loc(item.content)}
          </Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  saveBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    padding: 16,
    paddingBottom: 32,
    gap: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 29,
  },
  meta: {
    fontSize: 13,
    fontWeight: '600',
  },
  summaryCard: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.accent,
  },
  summaryText: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 21,
  },
  contentText: {
    fontSize: 15,
    lineHeight: 24,
  },
});
