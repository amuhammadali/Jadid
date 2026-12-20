import { Ionicons } from '@expo/vector-icons';
import * as Print from 'expo-print';
import React, { useState } from 'react';
import {
  Linking,
  Modal,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, RADIUS } from '../../constants/theme';
import { Button } from './Button';

export interface PdfDocumentData {
  eyebrow: string;
  title: string;
  subtitle: string;
  highlight?: string;
  externalUrl?: string;
  sourcePlatform?: string;
  sections: {
    heading?: string;
    body: string;
  }[];
}

interface PdfDocumentModalProps {
  visible: boolean;
  data: PdfDocumentData | null;
  onClose: () => void;
}

export function PdfDocumentModal({
  visible,
  data,
  onClose,
}: PdfDocumentModalProps) {
  const [printing, setPrinting] = useState(false);

  if (!data) return null;

  const buildPlainText = () => {
    const parts = [
      data.title,
      data.subtitle,
      data.highlight ? `\n«${data.highlight}»` : '',
      ...data.sections.map((s) =>
        s.heading ? `\n${s.heading}\n${s.body}` : `\n${s.body}`
      ),
    ];
    return parts.filter(Boolean).join('\n');
  };

  const handlePrintOrShare = async () => {
    setPrinting(true);
    try {
      const sectionsHtml = data.sections
        .map(
          (s) =>
            `${s.heading ? `<h2>${s.heading}</h2>` : ''}<p>${s.body.replace(
              /\n/g,
              '<br/>'
            )}</p>`
        )
        .join('');
      const html = `
      <!DOCTYPE html>
      <html>
        <head><meta charset="utf-8" /><style>
          body { font-family: -apple-system, sans-serif; padding: 28px; color: #252B38; line-height: 1.6; }
          .hd { background: #16203B; color: #fff; padding: 20px; border-radius: 10px; border-bottom: 4px solid #D2B475; }
          .ey { color: #D2B475; font-size: 11px; font-weight: 800; }
          .hl { background: #F6F3EC; border-left: 4px solid #D2B475; padding: 12px; margin: 16px 0; font-style: italic; }
          h2 { color: #16203B; font-size: 15px; margin-top: 18px; }
        </style></head>
        <body>
          <div class="hd"><div class="ey">${data.eyebrow}</div><h1>${data.title}</h1><div>${data.subtitle}</div></div>
          ${data.highlight ? `<div class="hl">${data.highlight}</div>` : ''}
          ${sectionsHtml}
        </body>
      </html>`;
      await Print.printAsync({ html });
    } catch {
      await Share.share({
        title: data.title,
        message: buildPlainText(),
      });
    } finally {
      setPrinting(false);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.safe}>
        {/* Top Toolbar */}
        <View style={styles.toolbar}>
          <Pressable onPress={onClose} style={styles.closeBtn} hitSlop={8}>
            <Ionicons name="close" size={22} color={COLORS.white} />
          </Pressable>
          <Text style={styles.toolbarTitle} numberOfLines={1}>
            PDF Hujjat • {data.title}
          </Text>
          <Pressable
            onPress={() =>
              Share.share({ title: data.title, message: buildPlainText() })
            }
            style={styles.closeBtn}
            hitSlop={8}
          >
            <Ionicons name="share-outline" size={20} color={COLORS.accent} />
          </Pressable>
        </View>

        {/* White A4 Paper View */}
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.paper}>
            <View style={styles.docHeader}>
              <Text style={styles.docEyebrow}>{data.eyebrow}</Text>
              <Text style={styles.docTitle}>{data.title}</Text>
              <Text style={styles.docSub}>{data.subtitle}</Text>
            </View>

            {data.highlight ? (
              <View style={styles.highlightBox}>
                <Text style={styles.highlightText}>{data.highlight}</Text>
              </View>
            ) : null}

            {data.sections.map((sec, idx) => (
              <View key={idx} style={styles.section}>
                {sec.heading ? (
                  <Text style={styles.secHeading}>{sec.heading}</Text>
                ) : null}
                <Text style={styles.secBody}>{sec.body}</Text>
              </View>
            ))}

            <View style={styles.docFooter}>
              <Text style={styles.footerTxt}>
                Tafakkur AI • Ajdodlar tafakkuri, zamonaviy pedagogika
              </Text>
            </View>
          </View>
        </ScrollView>

        {/* Bottom Print/Save Bar */}
        <View style={styles.bottomBar}>
          <Button
            title="Chop etish / PDF saqlash"
            onPress={handlePrintOrShare}
            loading={printing}
            variant="accent"
            size="md"
            icon={
              <Ionicons
                name="print-outline"
                size={18}
                color={COLORS.primary}
              />
            }
          />
          {data.externalUrl ? (
            <Button
              title={`Asl PDF / Kitobni ochish (${data.sourcePlatform || 'Manba'})`}
              onPress={() => Linking.openURL(data.externalUrl!)}
              variant="outline"
              size="md"
              icon={
                <Ionicons
                  name="open-outline"
                  size={18}
                  color={COLORS.accent}
                />
              }
              style={styles.externalBtn}
            />
          ) : null}
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#1E293B',
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: COLORS.primaryDark,
    gap: 10,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  toolbarTitle: {
    flex: 1,
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  scroll: {
    padding: 14,
    paddingBottom: 28,
  },
  paper: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.md,
    padding: 20,
    gap: 16,
  },
  docHeader: {
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: RADIUS.md,
    borderBottomWidth: 4,
    borderBottomColor: COLORS.accent,
    gap: 4,
  },
  docEyebrow: {
    color: COLORS.accent,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  docTitle: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '800',
  },
  docSub: {
    color: COLORS.accentLight,
    fontSize: 12,
    fontWeight: '600',
  },
  highlightBox: {
    backgroundColor: '#F6F3EC',
    borderLeftWidth: 4,
    borderLeftColor: COLORS.accent,
    padding: 14,
    borderRadius: 6,
  },
  highlightText: {
    color: '#252B38',
    fontSize: 14,
    fontStyle: 'italic',
    fontWeight: '600',
    lineHeight: 21,
  },
  section: {
    gap: 6,
  },
  secHeading: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: '800',
    borderBottomWidth: 1,
    borderBottomColor: '#E6E0D4',
    paddingBottom: 4,
  },
  secBody: {
    color: '#252B38',
    fontSize: 14,
    lineHeight: 22,
  },
  docFooter: {
    borderTopWidth: 1,
    borderTopColor: '#E6E0D4',
    paddingTop: 12,
    marginTop: 8,
    alignItems: 'center',
  },
  footerTxt: {
    color: '#64748B',
    fontSize: 11,
  },
  bottomBar: {
    padding: 14,
    gap: 10,
    backgroundColor: COLORS.primaryDark,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
  },
  externalBtn: {
    borderColor: COLORS.accent,
  },
});
