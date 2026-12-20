import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Badge } from '../../src/components/ui/Badge';
import { Card } from '../../src/components/ui/Card';
import { Input } from '../../src/components/ui/Input';
import { ScreenHeader } from '../../src/components/ui/ScreenHeader';
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from '../../src/components/ui/StateViews';
import { COLORS, RADIUS } from '../../src/constants/theme';
import { useTheme } from '../../src/hooks/useTheme';
import { useTranslation } from '../../src/hooks/useTranslation';
import { knowledgeService } from '../../src/services/modulesService';
import { useAppStore } from '../../src/store/useAppStore';

type FilterTab =
  | 'all'
  | 'axloq'
  | 'hadis'
  | 'hikoya'
  | 'pedagogika'
  | 'adabiyot'
  | 'falsafa'
  | 'metodika'
  | 'tarix'
  | 'saved';

export default function KnowledgeScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t, loc } = useTranslation();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterTab>('all');

  const savedIds = useAppStore((s) => s.savedKnowledgeIds);
  const toggleSave = useAppStore((s) => s.toggleSaveKnowledge);

  const {
    data: items = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['knowledge'],
    queryFn: knowledgeService.getAll,
  });

  const tabs: { key: FilterTab; label: string }[] = [
    { key: 'all', label: t('all') },
    { key: 'axloq', label: 'Axloq' },
    { key: 'hadis', label: t('hadiths') },
    { key: 'hikoya', label: t('stories') },
    { key: 'pedagogika', label: 'Pedagogika' },
    { key: 'adabiyot', label: 'Adabiyot' },
    { key: 'falsafa', label: 'Falsafa' },
    { key: 'metodika', label: 'Metodika' },
    { key: 'tarix', label: 'Tarix' },
    { key: 'saved', label: `${t('savedTab')} (${savedIds.length})` },
  ];

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchesTab =
        filter === 'all'
          ? true
          : filter === 'saved'
          ? savedIds.includes(item.id)
          : filter === 'hadis' || filter === 'hikoya'
          ? item.type === filter
          : item.category === filter;

      const q = search.trim().toLowerCase();
      if (!q) return matchesTab;
      return (
        matchesTab &&
        (loc(item.title).toLowerCase().includes(q) ||
          loc(item.author).toLowerCase().includes(q))
      );
    });
  }, [items, filter, savedIds, search, loc]);

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <ScreenHeader
        title={t('knowledgeTitle')}
        subtitle={t('knowledgeSubtitle')}
      />

      <View style={styles.controls}>
        <Input
          value={search}
          onChangeText={setSearch}
          placeholder={t('search')}
          leftIcon={
            <Ionicons
              name="search-outline"
              size={18}
              color={colors.textMuted}
            />
          }
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsRow}
        >
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <Pressable
                key={tab.key}
                onPress={() => setFilter(tab.key)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? COLORS.primary : colors.surface,
                    borderColor: active ? COLORS.primary : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: active ? COLORS.accent : colors.textSecondary },
                  ]}
                >
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {isLoading ? (
        <LoadingState />
      ) : isError ? (
        <ErrorState onRetry={refetch} />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<EmptyState icon="book-outline" />}
          renderItem={({ item }) => {
            const isSaved = savedIds.includes(item.id);
            return (
              <Card
                onPress={() => router.push(`/knowledge/${item.id}`)}
                style={styles.card}
              >
                <View style={styles.topRow}>
                  <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap', flex: 1 }}>
                    <Badge
                      label={
                        item.type === 'hadis'
                          ? t('hadiths')
                          : item.type === 'hikoya'
                          ? t('stories')
                          : item.type === 'book'
                          ? t('books')
                          : t('articles')
                      }
                      variant={
                        item.type === 'book' || item.type === 'hadis'
                          ? 'primary'
                          : 'accent'
                      }
                    />
                    {item.externalUrl ? (
                      <Badge label="Mutolaa • Audio" variant="success" />
                    ) : null}
                  </View>
                  <Pressable
                    onPress={() => toggleSave(item.id)}
                    hitSlop={10}
                  >
                    <Ionicons
                      name={isSaved ? 'bookmark' : 'bookmark-outline'}
                      size={22}
                      color={isSaved ? COLORS.accentDark : colors.textMuted}
                    />
                  </Pressable>
                </View>

                <Text style={[styles.title, { color: colors.text }]}>
                  {loc(item.title)}
                </Text>
                <Text style={[styles.meta, { color: colors.textSecondary }]}>
                  {loc(item.author)} • {item.year} • {item.readTimeMinutes}{' '}
                  {t('readTime')}
                </Text>
                <Text
                  style={[styles.summary, { color: colors.textSecondary }]}
                  numberOfLines={2}
                >
                  {loc(item.summary)}
                </Text>
              </Card>
            );
          }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  controls: {
    paddingHorizontal: 16,
  },
  tabsRow: {
    gap: 8,
    paddingBottom: 12,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.full,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '700',
  },
  list: {
    padding: 16,
    paddingTop: 4,
    gap: 12,
  },
  card: {
    gap: 6,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
  },
  meta: {
    fontSize: 12,
    fontWeight: '600',
  },
  summary: {
    fontSize: 13,
    lineHeight: 19,
    marginTop: 2,
  },
});
