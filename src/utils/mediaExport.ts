import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import * as Speech from 'expo-speech';
import { Platform } from 'react-native';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\n/g, '<br/>');
}

async function generateAndSharePdf(html: string, dialogTitle: string) {
  if (Platform.OS === 'web') {
    await Print.printAsync({ html });
    return;
  }
  const { uri } = await Print.printToFileAsync({ html });
  const canShare = await Sharing.isAvailableAsync();
  if (canShare) {
    await Sharing.shareAsync(uri, {
      mimeType: 'application/pdf',
      dialogTitle,
      UTI: 'com.adobe.pdf',
    });
  } else {
    await Print.printAsync({ html });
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

  await generateAndSharePdf(html, params.title);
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

  await generateAndSharePdf(html, params.name);
}

export function speakText(
  text: string,
  callbacks?: { onDone?: () => void; onError?: () => void }
): void {
  Speech.stop();
  Speech.speak(text, {
    rate: 0.95,
    pitch: 1.0,
    onDone: callbacks?.onDone,
    onStopped: callbacks?.onDone,
    onError: callbacks?.onError,
  });
}

export function stopSpeaking(): void {
  Speech.stop();
}
