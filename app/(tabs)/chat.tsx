import { Ionicons } from '@expo/vector-icons';
import { useMutation, useQuery } from '@tanstack/react-query';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../../src/components/ui/Card';
import { ScreenHeader } from '../../src/components/ui/ScreenHeader';
import { COLORS, RADIUS } from '../../src/constants/theme';
import { useTheme } from '../../src/hooks/useTheme';
import { useTranslation } from '../../src/hooks/useTranslation';
import { chatService } from '../../src/services/chatService';
import { mentorService } from '../../src/services/mentorService';
import { useAppStore } from '../../src/store/useAppStore';
import { ChatMessage } from '../../src/types';

const QUICK_PROMPTS = [
  'Sinfda intizomni jazolashsiz qanday saqlash mumkin?',
  'Oʻquvchilarda kitobxonlikka qiziqish uygʻotish usullari',
  'Ota-onalar bilan samarali hamkorlik qilish yoʻllari',
];

export default function JadidChatScreen() {
  const { colors, isDark } = useTheme();
  const { t, loc, language } = useTranslation();

  const chatSessions = useAppStore((s) => s.chatSessions);
  const activeChatId = useAppStore((s) => s.activeChatId);
  const createChatSession = useAppStore((s) => s.createChatSession);
  const setActiveChatId = useAppStore((s) => s.setActiveChatId);
  const addMessageToSession = useAppStore((s) => s.addMessageToSession);
  const addActivity = useAppStore((s) => s.addActivity);

  const [selectedMentorId, setSelectedMentorId] = useState('avloniy');
  const [inputText, setInputText] = useState('');
  const [historyVisible, setHistoryVisible] = useState(false);
  const listRef = useRef<FlatList<ChatMessage>>(null);

  const { data: mentors = [] } = useQuery({
    queryKey: ['mentors'],
    queryFn: mentorService.getMentors,
  });

  const activeSession = chatSessions.find((s) => s.id === activeChatId) || null;

  useEffect(() => {
    if (activeSession) {
      setSelectedMentorId(activeSession.mentorId);
    }
  }, [activeSession?.id]);

  const askMutation = useMutation({
    mutationFn: chatService.askMentor,
    onSuccess: (aiMessage, vars) => {
      if (activeChatId) {
        addMessageToSession(activeChatId, aiMessage);
      }
      const mentor = mentors.find((m) => m.id === vars.mentorId);
      if (mentor) {
        addActivity({
          type: 'chat',
          title: mentor.name,
          subtitle: {
            uz_lat: vars.question.slice(0, 48),
            uz_cyr: vars.question.slice(0, 48),
          },
          route: '/(tabs)/chat',
        });
      }
    },
  });

  const handleSend = () => {
    const trimmed = inputText.trim();
    if (!trimmed || askMutation.isPending) return;

    let sessionId = activeChatId;
    if (!sessionId) {
      const mentor =
        mentors.find((m) => m.id === selectedMentorId) || mentors[0];
      sessionId = createChatSession(
        selectedMentorId,
        mentor ? loc(mentor.name) : 'Jadid AI'
      );
    }

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    addMessageToSession(sessionId, userMsg);
    setInputText('');

    askMutation.mutate({
      mentorId: selectedMentorId,
      question: trimmed,
      language,
    });
  };

  const handleNewChat = (mentorId = selectedMentorId) => {
    const mentor = mentors.find((m) => m.id === mentorId);
    createChatSession(mentorId, mentor ? loc(mentor.name) : 'Jadid AI');
    setHistoryVisible(false);
  };

  const messages = activeSession?.messages || [];

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <ScreenHeader
        title={t('chatTitle')}
        subtitle={t('selectMentor')}
        rightElement={
          <View style={styles.headerActions}>
            <Pressable
              onPress={() => setHistoryVisible(true)}
              style={[
                styles.iconBtn,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <Ionicons name="time-outline" size={20} color={colors.text} />
            </Pressable>
            <Pressable
              onPress={() => handleNewChat(selectedMentorId)}
              style={[
                styles.iconBtn,
                { backgroundColor: COLORS.primary, borderColor: COLORS.accent },
              ]}
            >
              <Ionicons name="add" size={20} color={COLORS.accent} />
            </Pressable>
          </View>
        }
      />

      {/* Mentor Selector Strip */}
      <View style={styles.mentorStripWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.mentorStrip}
        >
          {mentors.map((m) => {
            const active = selectedMentorId === m.id;
            return (
              <Pressable
                key={m.id}
                onPress={() => {
                  setSelectedMentorId(m.id);
                  if (!activeSession || activeSession.mentorId !== m.id) {
                    handleNewChat(m.id);
                  }
                }}
                style={[
                  styles.mentorPill,
                  {
                    backgroundColor: active ? COLORS.primary : colors.surface,
                    borderColor: active ? COLORS.accent : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.mentorPillText,
                    { color: active ? COLORS.accent : colors.text },
                  ]}
                >
                  {loc(m.name)}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 88 : 0}
      >
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.chatList}
          onContentSizeChange={() =>
            listRef.current?.scrollToEnd({ animated: true })
          }
          ListEmptyComponent={
            <View style={styles.emptyChat}>
              <View
                style={[
                  styles.emptyIcon,
                  { backgroundColor: `${COLORS.accent}22` },
                ]}
              >
                <Ionicons name="sparkles" size={32} color={COLORS.accentDark} />
              </View>
              <Text style={[styles.emptyTitle, { color: colors.text }]}>
                {t('appName')} Mentor
              </Text>
              <Text
                style={[styles.emptyDesc, { color: colors.textSecondary }]}
              >
                Dars metodikasi, tarbiya yoki pedagogik vaziyat boʻyicha
                savolingizni yozing yoki quyidagilardan birini tanlang:
              </Text>
              <View style={styles.promptChips}>
                {QUICK_PROMPTS.map((q, idx) => (
                  <Pressable
                    key={idx}
                    onPress={() => setInputText(q)}
                    style={[
                      styles.promptChip,
                      {
                        backgroundColor: colors.surface,
                        borderColor: colors.border,
                      },
                    ]}
                  >
                    <Text
                      style={[styles.promptChipText, { color: colors.text }]}
                    >
                      {q}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          }
          renderItem={({ item }) => {
            const isUser = item.sender === 'user';
            if (isUser) {
              return (
                <View style={styles.userBubbleWrap}>
                  <View
                    style={[
                      styles.userBubble,
                      { backgroundColor: COLORS.primary },
                    ]}
                  >
                    <Text style={styles.userText}>{item.text}</Text>
                    <Text style={styles.timeLight}>{item.timestamp}</Text>
                  </View>
                </View>
              );
            }

            return (
              <View style={styles.aiWrap}>
                <Card style={styles.aiBubble}>
                  <Text style={[styles.aiMainText, { color: colors.text }]}>
                    {item.text}
                  </Text>

                  {item.structured ? (
                    <View style={styles.structuredWrap}>
                      <View
                        style={[
                          styles.structBox,
                          {
                            backgroundColor: isDark
                              ? colors.surfaceElevated
                              : '#F4F6FA',
                            borderColor: COLORS.primary,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.structLabel,
                            {
                              color: isDark
                                ? COLORS.accentLight
                                : COLORS.primary,
                            },
                          ]}
                        >
                          {t('sourceLabel')}
                        </Text>
                        <Text
                          style={[
                            styles.structBody,
                            { color: colors.text },
                          ]}
                        >
                          {item.structured.source}
                        </Text>
                      </View>

                      <View
                        style={[
                          styles.structBox,
                          {
                            backgroundColor: colors.background,
                            borderColor: colors.border,
                          },
                        ]}
                      >
                        <Text
                          style={[styles.structLabel, { color: colors.info }]}
                        >
                          {t('modernLabel')}
                        </Text>
                        <Text
                          style={[
                            styles.structBody,
                            { color: colors.textSecondary },
                          ]}
                        >
                          {item.structured.modernInterpretation}
                        </Text>
                      </View>

                      <View
                        style={[
                          styles.structBox,
                          {
                            backgroundColor: colors.background,
                            borderColor: colors.success,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.structLabel,
                            { color: colors.success },
                          ]}
                        >
                          {t('recommendationLabel')}
                        </Text>
                        <Text
                          style={[
                            styles.structBody,
                            { color: colors.textSecondary },
                          ]}
                        >
                          {item.structured.aiRecommendation}
                        </Text>
                      </View>
                    </View>
                  ) : null}

                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginTop: 4,
                    }}
                  >
                    <Pressable
                      onPress={() => {
                        const msg = item.structured
                          ? `${item.text}\n\nManba: ${item.structured.source}\nTavsiya: ${item.structured.aiRecommendation}`
                          : item.text;
                        Share.share({ message: msg });
                      }}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 4,
                      }}
                      hitSlop={8}
                    >
                      <Ionicons
                        name="share-outline"
                        size={15}
                        color={COLORS.accentDark}
                      />
                      <Text
                        style={{
                          fontSize: 12,
                          fontWeight: '700',
                          color: COLORS.accentDark,
                        }}
                      >
                        Ulashish
                      </Text>
                    </Pressable>
                    <Text
                      style={[styles.timeMuted, { color: colors.textMuted }]}
                    >
                      {item.timestamp}
                    </Text>
                  </View>
                </Card>
              </View>
            );
          }}
        />

        {askMutation.isPending ? (
          <View style={styles.typingRow}>
            <ActivityIndicator size="small" color={COLORS.accent} />
            <Text style={[styles.typingText, { color: colors.textSecondary }]}>
              {t('loading')}
            </Text>
          </View>
        ) : null}

        <View
          style={[
            styles.inputBar,
            { backgroundColor: colors.surface, borderTopColor: colors.border },
          ]}
        >
          <TextInput
            value={inputText}
            onChangeText={setInputText}
            placeholder={t('typeMessage')}
            placeholderTextColor={colors.textMuted}
            style={[
              styles.textInput,
              { backgroundColor: colors.background, color: colors.text },
            ]}
            multiline
          />
          <Pressable
            onPress={handleSend}
            disabled={!inputText.trim() || askMutation.isPending}
            style={[
              styles.sendBtn,
              {
                backgroundColor: inputText.trim()
                  ? COLORS.primary
                  : colors.border,
              },
            ]}
          >
            <Ionicons name="send" size={18} color={COLORS.accent} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>

      {/* History Modal */}
      <Modal
        visible={historyVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setHistoryVisible(false)}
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
                {t('chatHistory')}
              </Text>
              <Pressable onPress={() => setHistoryVisible(false)}>
                <Ionicons name="close" size={24} color={colors.text} />
              </Pressable>
            </View>

            <FlatList
              data={chatSessions}
              keyExtractor={(s) => s.id}
              ListEmptyComponent={
                <Text
                  style={[styles.emptyHist, { color: colors.textSecondary }]}
                >
                  {t('empty')}
                </Text>
              }
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => {
                    setActiveChatId(item.id);
                    setHistoryVisible(false);
                  }}
                  style={[
                    styles.histItem,
                    {
                      borderColor:
                        item.id === activeChatId
                          ? COLORS.accent
                          : colors.border,
                      backgroundColor: colors.background,
                    },
                  ]}
                >
                  <Text style={[styles.histTitle, { color: colors.text }]}>
                    {item.title}
                  </Text>
                  <Text
                    style={[styles.histSub, { color: colors.textSecondary }]}
                    numberOfLines={1}
                  >
                    {item.messages[item.messages.length - 1]?.text ||
                      t('newChat')}
                  </Text>
                </Pressable>
              )}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mentorStripWrap: {
    paddingBottom: 8,
  },
  mentorStrip: {
    paddingHorizontal: 16,
    gap: 8,
  },
  mentorPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: RADIUS.full,
    borderWidth: 1,
  },
  mentorPillText: {
    fontSize: 13,
    fontWeight: '700',
  },
  chatList: {
    padding: 16,
    gap: 12,
    flexGrow: 1,
  },
  emptyChat: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 24,
    gap: 10,
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  emptyDesc: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  promptChips: {
    width: '100%',
    gap: 8,
    marginTop: 8,
  },
  promptChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  promptChipText: {
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  userBubbleWrap: {
    alignItems: 'flex-end',
  },
  userBubble: {
    maxWidth: '82%',
    borderRadius: RADIUS.lg,
    borderBottomRightRadius: 4,
    padding: 13,
  },
  userText: {
    color: COLORS.white,
    fontSize: 14,
    lineHeight: 20,
  },
  timeLight: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 10,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  aiWrap: {
    alignItems: 'flex-start',
  },
  aiBubble: {
    width: '94%',
    gap: 10,
  },
  aiMainText: {
    fontSize: 14,
    lineHeight: 21,
  },
  structuredWrap: {
    gap: 8,
    marginTop: 4,
  },
  structBox: {
    padding: 10,
    borderRadius: RADIUS.md,
    borderLeftWidth: 3,
    gap: 3,
  },
  structLabel: {
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  structBody: {
    fontSize: 13,
    lineHeight: 18,
  },
  timeMuted: {
    fontSize: 10,
    alignSelf: 'flex-end',
  },
  typingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 18,
    paddingBottom: 6,
  },
  typingText: {
    fontSize: 12,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 10,
    paddingHorizontal: 14,
    borderTopWidth: 1,
    gap: 10,
  },
  textInput: {
    flex: 1,
    borderRadius: RADIUS.lg,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    maxHeight: 100,
  },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    maxHeight: '70%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    padding: 20,
    gap: 12,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  emptyHist: {
    textAlign: 'center',
    paddingVertical: 32,
  },
  histItem: {
    padding: 12,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    marginBottom: 8,
    gap: 3,
  },
  histTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  histSub: {
    fontSize: 12,
  },
});
