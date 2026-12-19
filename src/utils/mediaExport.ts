import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import * as Speech from 'expo-speech';
import { Alert, Platform, Share } from 'react-native';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\n/g, '<br/>');
}

async function generateAndSharePdf(
  html: string,
  dialogTitle: string,
  plainTextFallback: string
) {
  try {
    if (Platform.OS === 'web') {
      await Print.printAsync({ html });
      return;
    }

    // Try generating PDF file and sharing/saving it
    try {
      const { uri } = await Print.printToFileAsync({ html });
      const canShare = await Sharing.isAvailableAsync();
      if (canShare) {
        await Sharing.shareAsync(uri, {
          mimeType: 'application/pdf',
          dialogTitle,
          UTI: 'com.adobe.pdf',
        });
        return;
      }
    } catch {
      // Fallback to native Print preview (which also saves as PDF on iOS/Android)
    }

    await Print.printAsync({ html });
  } catch {
    // Ultimate fallback: native text share so the user is never blocked
    try {
      await Share.share({
        title: dialogTitle,
        message: plainTextFallback,
      });
    } catch {
      Alert.alert(
        'PDF xatoligi',
        'PDF ochish uchun Expo Go ilovasini qayta yuklang (Reload) va qayta urinib koʻring.'
      );
    }
  }
}

export async function exportKnowledgeToPdf(params: {
  title: string;
  author: string;
  year: string;
  summary: string;
  content: string;
}): Promise<void> {
  const html = `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="utf-8" />
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 32px; color: #252B38; line-height: 1.65; }
        .header { background: #16203B; color: #FFFFFF; padding: 22px 24px; border-radius: 12px; border-bottom: 4px solid #D2B475; margin-bottom: 24px; }
        .brand { color: #D2B475; font-size: 11px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; }
        h1 { margin: 8px 0 4px; font-size: 22px; }
        .meta { color: #E5D1A3; font-size: 13px; }
        .summary { background: #F6F3EC; border-left: 4px solid #D2B475; padding: 14px 16px; border-radius: 6px; margin-bottom: 20px; font-weight: 600; }
        .content { font-size: 15px; }
        .footer { margin-top: 36px; padding-top: 12px; border-top: 1px solid #E6E0D4; font-size: 11px; color: #64748B; text-align: center; }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="brand">TAFAKKUR AI • ELEKTRON KUTUBXONA</div>
        <h1>${escapeHtml(params.title)}</h1>
        <div class="meta">${escapeHtml(params.author)} • ${escapeHtml(params.year)}</div>
      </div>
      <div class="summary">${escapeHtml(params.summary)}</div>
      <div class="content">${escapeHtml(params.content)}</div>
      <div class="footer">Tafakkur AI — Ajdodlar tafakkuri, zamonaviy pedagogika, kelajak avlodi.</div>
    </body>
  </html>`;

  await generateAndSharePdf(
    html,
    params.title,
    `${params.title}\n${params.author} (${params.year})\n\n${params.summary}\n\n${params.content}`
  );
}

export async function exportMentorToPdf(params: {
  name: string;
  years: string;
  birthPlace: string;
  specialty: string;
  quote: string;
  biography: string;
  works: string[];
  views: string[];
}): Promise<void> {
  const worksHtml = params.works
    .map((w) => `<li>${escapeHtml(w)}</li>`)
    .join('');
  const viewsHtml = params.views
    .map((v) => `<li>${escapeHtml(v)}</li>`)
    .join('');

  const html = `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="utf-8" />
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 32px; color: #252B38; line-height: 1.65; }
        .header { background: #16203B; color: #FFFFFF; padding: 24px; border-radius: 12px; border-bottom: 4px solid #D2B475; margin-bottom: 22px; }
        .brand { color: #D2B475; font-size: 11px; font-weight: 800; letter-spacing: 2px; }
        h1 { margin: 8px 0 4px; font-size: 24px; }
        .meta { color: #E5D1A3; font-size: 13px; }
        .quote { background: #F6F3EC; border-left: 4px solid #D2B475; padding: 14px 16px; font-style: italic; font-weight: 600; margin-bottom: 20px; }
        h2 { color: #16203B; font-size: 16px; border-bottom: 1px solid #E6E0D4; padding-bottom: 4px; margin-top: 22px; }
        ul { padding-left: 20px; }
        li { margin-bottom: 6px; }
        .footer { margin-top: 32px; padding-top: 12px; border-top: 1px solid #E6E0D4; font-size: 11px; color: #64748B; text-align: center; }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="brand">TAFAKKUR AI • JADID MUTAFAKKIRLARI MEROSI</div>
        <h1>${escapeHtml(params.name)}</h1>
        <div class="meta">${escapeHtml(params.years)} • ${escapeHtml(params.birthPlace)} • ${escapeHtml(params.specialty)}</div>
      </div>
      <div class="quote">«${escapeHtml(params.quote)}»</div>
      <h2>Biografiya</h2>
      <p>${escapeHtml(params.biography)}</p>
      <h2>Asosiy asarlari</h2>
      <ul>${worksHtml}</ul>
      <h2>Pedagogik qarashlari</h2>
      <ul>${viewsHtml}</ul>
      <div class="footer">Tafakkur AI — PhD Ilmiy-Metodik Platforma</div>
    </body>
  </html>`;

  await generateAndSharePdf(
    html,
    params.name,
    `${params.name} (${params.years})\n\n«${params.quote}»\n\n${params.biography}`
  );
}

export async function exportWorkToPdf(params: {
  mentorName: string;
  mentorYears: string;
  workTitle: string;
  quote: string;
  biography: string;
  views: string[];
}): Promise<void> {
  const viewsHtml = params.views
    .map((v) => `<li>${escapeHtml(v)}</li>`)
    .join('');

  const html = `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="utf-8" />
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 32px; color: #252B38; line-height: 1.7; }
        .header { background: #16203B; color: #FFFFFF; padding: 24px; border-radius: 12px; border-bottom: 4px solid #D2B475; margin-bottom: 22px; }
        .brand { color: #D2B475; font-size: 11px; font-weight: 800; letter-spacing: 2px; }
        h1 { margin: 8px 0 4px; font-size: 22px; }
        .meta { color: #E5D1A3; font-size: 13px; }
        .box { background: #F6F3EC; border-left: 4px solid #D2B475; padding: 14px 16px; border-radius: 6px; margin-bottom: 18px; }
        h2 { color: #16203B; font-size: 16px; margin-top: 20px; border-bottom: 1px solid #E6E0D4; padding-bottom: 4px; }
        .footer { margin-top: 32px; padding-top: 12px; border-top: 1px solid #E6E0D4; font-size: 11px; color: #64748B; text-align: center; }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="brand">TAFAKKUR AI • JADID ASARLARI TOʻPLAMI (PDF)</div>
        <h1>${escapeHtml(params.workTitle)}</h1>
        <div class="meta">Muallif: ${escapeHtml(params.mentorName)} (${escapeHtml(params.mentorYears)})</div>
      </div>
      <div class="box">
        <strong>Asosiy hikmat:</strong><br/>
        «${escapeHtml(params.quote)}»
      </div>
      <h2>Asar va muallif haqida</h2>
      <p>${escapeHtml(params.biography)}</p>
      <h2>Asarning asosiy pedagogik gʻoyalari</h2>
      <ul>${viewsHtml}</ul>
      <div class="footer">Tafakkur AI — Elektron Kutubxona • Barcha jadidlar merosi</div>
    </body>
  </html>`;

  await generateAndSharePdf(
    html,
    params.workTitle,
    `${params.workTitle} — ${params.mentorName}\n\n«${params.quote}»\n\n${params.biography}`
  );
}

let isStopping = false;

export async function speakText(
  text: string,
  callbacks?: { onDone?: () => void; onError?: () => void }
): Promise<void> {
  try {
    isStopping = true;
    await Speech.stop();
    isStopping = false;

    const clean = text.replace(/\s+/g, ' ').trim();
    if (!clean) {
      callbacks?.onDone?.();
      return;
    }

    // Split into safe chunks <= 300 chars
    const chunks: string[] = [];
    const sentences = clean.split(/(?<=[.!?])\s+/);
    let current = '';
    for (const s of sentences) {
      if ((current + ' ' + s).trim().length <= 280) {
        current = (current + ' ' + s).trim();
      } else {
        if (current) chunks.push(current);
        current = s.slice(0, 280);
      }
    }
    if (current) chunks.push(current);

    let voiceOptions: { language?: string; voice?: string } = {};
    try {
      const voices = await Speech.getAvailableVoicesAsync();
      const preferred =
        voices.find((v) => v.language.toLowerCase().startsWith('uz')) ||
        voices.find((v) => v.language.toLowerCase().startsWith('tr')) ||
        voices.find((v) => v.language.toLowerCase().startsWith('ru')) ||
        voices.find((v) => v.language.toLowerCase().startsWith('en'));
      if (preferred) {
        voiceOptions = {
          language: preferred.language,
          voice: preferred.identifier,
        };
      }
    } catch {
      // Use device default voice if voice enumeration is unavailable
    }

    const speakChunk = (index: number) => {
      if (isStopping || index >= chunks.length) {
        if (!isStopping) callbacks?.onDone?.();
        return;
      }
      Speech.speak(chunks[index], {
        ...voiceOptions,
        rate: 0.92,
        pitch: 1.0,
        onDone: () => speakChunk(index + 1),
        onStopped: () => {
          if (!isStopping) callbacks?.onDone?.();
        },
        onError: () => {
          callbacks?.onError?.();
        },
      });
    };

    speakChunk(0);
  } catch {
    Alert.alert(
      'Audio xatoligi',
      'Qurilmada ovozli oʻqish ishga tushmadi. Telefon ovozi (Silent mode) oʻchiq ekanini tekshiring.'
    );
    callbacks?.onError?.();
  }
}

export function stopSpeaking(): void {
  isStopping = true;
  Speech.stop();
}
