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
import { mentorService } from '../../src/services/mentorService';
import { JadidMentor } from '../../src/types';

type CategoryFilter = 'all' | JadidMentor['category'];

export default function MentorCatalogScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t, loc } = useTranslation();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');

  const {
    data: mentors = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['mentors'],
    queryFn: mentorService.getMentors,
  });

  const categories: { key: CategoryFilter; label: string }[] = [
    { key: 'all', label: t('all') },
    { key: 'pedagog', label: 'Pedagog' },
    { key: 'adib', label: 'Adib' },
    { key: 'publitsist', label: 'Publitsist' },
    { key: 'tilshunos', label: 'Tilshunos' },
  ];

  const filtered = useMemo(() => {
    return mentors.filter((m) => {
      const matchesCat = category === 'all' || m.category === category;
      const q = search.trim().toLowerCase();
      if (!q) return matchesCat;
      const name = loc(m.name).toLowerCase();
      const spec = loc(m.specialty).toLowerCase();
      return matchesCat && (name.includes(q) || spec.includes(q));
    });
  }, [mentors, category, search, loc]);

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <ScreenHeader title={t('mentorTitle')} subtitle={t('mentorSubtitle')} />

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
          rightIcon={
            search ? (
              <Pressable onPress={() => setSearch('')}>
                <Ionicons
                  name="close-circle"
                  size={18}
                  color={colors.textMuted}
                />
              </Pressable>
            ) : null
          }
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {categories.map((cat) => {
            const active = category === cat.key;
            return (
              <Pressable
                key={cat.key}
                onPress={() => setCategory(cat.key)}
                style={[
                  styles.filterChip,
                  {
                    backgroundColor: active ? COLORS.primary : colors.surface,
                    borderColor: active ? COLORS.primary : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    { color: active ? COLORS.accent : colors.textSecondary },
                  ]}
                >
                  {cat.label}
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
          ListEmptyComponent={<EmptyState icon="people-outline" />}
          renderItem={({ item }) => (
            <Card
              onPress={() => router.push(`/mentor/${item.id}`)}
              style={styles.card}
            >
              <View style={styles.cardRow}>
                <View
                  style={[
                    styles.avatar,
                    { backgroundColor: item.accentColor },
                  ]}
                >
                  <Text style={styles.initials}>{item.initials}</Text>
                </View>
                <View style={styles.cardInfo}>
                  <View style={styles.nameRow}>
                    <Text
                      style={[styles.name, { color: colors.text }]}
                      numberOfLines={1}
                    >
                      {loc(item.name)}
                    </Text>
                    <View style={styles.ratingBox}>
                      <Ionicons name="star" size={13} color={COLORS.accent} />
                      <Text style={[styles.rating, { color: colors.text }]}>
                        {item.rating.toFixed(1)}
                      </Text>
                    </View>
                  </View>
                  <Text
                    style={[styles.years, { color: colors.textMuted }]}
                  >
                    {item.years} • {loc(item.birthPlace)}
                  </Text>
                  <Text
                    style={[styles.spec, { color: colors.textSecondary }]}
                    numberOfLines={1}
                  >
                    {loc(item.specialty)}
                  </Text>
                </View>
              </View>
              <Text
                style={[styles.bio, { color: colors.textSecondary }]}
                numberOfLines={2}
              >
                {loc(item.shortBio)}
              </Text>
              <View style={styles.cardFooter}>
                <Badge label={item.category.toUpperCase()} variant="primary" />
                <Ionicons
                  name="chevron-forward"
                  size={18}
                  color={colors.textMuted}
                />
              </View>
            </Card>
          )}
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
  filterRow: {
    gap: 8,
    paddingBottom: 12,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADIUS.full,
    borderWidth: 1,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '700',
  },
  list: {
    padding: 16,
    paddingTop: 4,
    gap: 12,
  },
  card: {
    gap: 10,
  },
  cardRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: COLORS.accent,
    fontSize: 19,
    fontWeight: '800',
  },
  cardInfo: {
    flex: 1,
    gap: 2,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: '800',
    flex: 1,
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  rating: {
    fontSize: 12,
    fontWeight: '700',
  },
  years: {
    fontSize: 12,
  },
  spec: {
    fontSize: 13,
    fontWeight: '600',
  },
  bio: {
    fontSize: 13,
    lineHeight: 19,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 2,
  },
});
