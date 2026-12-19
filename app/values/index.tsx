import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../src/components/ui/Card';
import { ScreenHeader } from '../../src/components/ui/ScreenHeader';
import { LoadingState } from '../../src/components/ui/StateViews';
import { useTheme } from '../../src/hooks/useTheme';
import { useTranslation } from '../../src/hooks/useTranslation';
import { valuesService } from '../../src/services/modulesService';

export default function ValuesListScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t, loc } = useTranslation();

  const { data: values = [], isLoading } = useQuery({
    queryKey: ['values'],
    queryFn: valuesService.getAll,
  });

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScreenHeader
        title={t('valuesTitle')}
        subtitle={t('valuesSubtitle')}
        showBack
      />
      {isLoading ? (
        <LoadingState />
      ) : (
        <FlatList
          data={values}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Card
              onPress={() => router.push(`/values/${item.slug}`)}
              style={styles.card}
            >
              <View
                style={[
                  styles.iconBox,
                  { backgroundColor: `${item.color}18` },
                ]}
              >
                <Ionicons
                  name={item.icon as any}
                  size={24}
                  color={item.color}
                />
              </View>
              <View style={styles.body}>
                <Text style={[styles.title, { color: colors.text }]}>
                  {loc(item.title)}
                </Text>
                <Text
                  style={[styles.subtitle, { color: colors.textSecondary }]}
                  numberOfLines={1}
                >
                  {loc(item.subtitle)}
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={colors.textMuted}
              />
            </Card>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  list: {
    padding: 16,
    gap: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 13,
  },
});
