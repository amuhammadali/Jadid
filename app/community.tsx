import { Ionicons } from '@expo/vector-icons';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import React, { useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Badge } from '../src/components/ui/Badge';
import { Button } from '../src/components/ui/Button';
import { Card } from '../src/components/ui/Card';
import { Input } from '../src/components/ui/Input';
import { ScreenHeader } from '../src/components/ui/ScreenHeader';
import {
  EmptyState,
  LoadingState,
} from '../src/components/ui/StateViews';
import { COLORS } from '../src/constants/theme';
import { useTheme } from '../src/hooks/useTheme';
import { useTranslation } from '../src/hooks/useTranslation';
import { expansionService } from '../src/services/expansionService';
import { useAuthStore } from '../src/store/useAuthStore';

export default function CommunityScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const user = useAuthStore((s) => s.user);

  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Ona tili');
  const [content, setContent] = useState('');

  const { data: posts = [], isLoading } = useQuery({
    queryKey: ['community-posts'],
    queryFn: expansionService.getCommunityPosts,
  });

  const createMutation = useMutation({
    mutationFn: expansionService.createCommunityPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['community-posts'] });
      setTitle('');
      setContent('');
      setModalOpen(false);
    },
  });

  const likeMutation = useMutation({
    mutationFn: expansionService.likeCommunityPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['community-posts'] });
    },
  });

  const handlePublish = () => {
    if (!title.trim() || !content.trim()) return;
    createMutation.mutate({
      authorName: user?.fullName || 'Dilnoza Karimova',
      authorRole: user?.role || 'Pedagog',
      subject: subject.trim() || 'Umumiy',
      title: title.trim(),
      content: content.trim(),
    });
  };

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScreenHeader
        title={t('communityTitle')}
        subtitle={t('communitySubtitle')}
        showBack
        rightElement={
          <Pressable
            onPress={() => setModalOpen(true)}
            style={styles.addBtn}
          >
            <Ionicons name="add" size={22} color={COLORS.accent} />
          </Pressable>
        }
      />

      {isLoading ? (
        <LoadingState />
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<EmptyState icon="people-outline" />}
          renderItem={({ item }) => (
            <Card style={styles.postCard}>
              <View style={styles.authorRow}>
                <View style={styles.avatar}>
                  <Text style={styles.initials}>{item.authorInitials}</Text>
                </View>
                <View style={styles.authorMeta}>
                  <Text style={[styles.authorName, { color: colors.text }]}>
                    {item.authorName}
                  </Text>
                  <Text
                    style={[styles.authorRole, { color: colors.textMuted }]}
                  >
                    {item.authorRole} • {item.createdAt}
                  </Text>
                </View>
                <Badge label={item.subject} variant="primary" />
              </View>

              <Text style={[styles.postTitle, { color: colors.text }]}>
                {item.title}
              </Text>
              <Text style={[styles.postBody, { color: colors.textSecondary }]}>
                {item.content}
              </Text>

              <View style={styles.footerRow}>
                <Pressable
                  onPress={() => likeMutation.mutate(item.id)}
                  style={styles.likeBtn}
                >
                  <Ionicons
                    name="heart-outline"
                    size={18}
                    color={COLORS.accentDark}
                  />
                  <Text style={[styles.likeTxt, { color: colors.text }]}>
                    {item.likes} foydali
                  </Text>
                </Pressable>
              </View>
            </Card>
          )}
        />
      )}

      <Modal
        visible={modalOpen}
        animationType="slide"
        transparent
        onRequestClose={() => setModalOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View
            style={[
              styles.modalSheet,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>
                Tajriba ulashish
              </Text>
              <Pressable onPress={() => setModalOpen(false)}>
                <Ionicons name="close" size={24} color={colors.text} />
              </Pressable>
            </View>

            <Input
              label="Sarlavha"
              value={title}
              onChangeText={setTitle}
              placeholder="Dars metodikasi nomi"
            />
            <Input
              label={t('subjectLabel')}
              value={subject}
              onChangeText={setSubject}
              placeholder="Ona tili"
            />
            <Input
              label="Tavsif"
              value={content}
              onChangeText={setContent}
              placeholder="Tajribangiz bilan boʻlishing..."
              multiline
              numberOfLines={4}
              style={{ minHeight: 90, textAlignVertical: 'top' }}
            />

            <Button
              title="Chop etish"
              onPress={handlePublish}
              loading={createMutation.isPending}
              size="lg"
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  addBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    borderWidth: 1,
    borderColor: COLORS.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    padding: 16,
    gap: 12,
    paddingBottom: 32,
  },
  postCard: {
    gap: 8,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: COLORS.accent,
    fontWeight: '800',
    fontSize: 13,
  },
  authorMeta: {
    flex: 1,
  },
  authorName: {
    fontSize: 14,
    fontWeight: '700',
  },
  authorRole: {
    fontSize: 11,
  },
  postTitle: {
    fontSize: 15,
    fontWeight: '800',
    marginTop: 2,
  },
  postBody: {
    fontSize: 13,
    lineHeight: 20,
  },
  footerRow: {
    flexDirection: 'row',
    marginTop: 4,
  },
  likeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  likeTxt: {
    fontSize: 12,
    fontWeight: '700',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    padding: 20,
    gap: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
});
