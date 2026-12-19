import { getLocalizedText, TranslationKey, TRANSLATIONS } from '../constants/i18n';
import { useSettingsStore } from '../store/useSettingsStore';
import { LocalizedText } from '../types';

export function useTranslation() {
  const language = useSettingsStore((s) => s.language);
  const setLanguage = useSettingsStore((s) => s.setLanguage);

  const t = (key: TranslationKey): string => {
    return TRANSLATIONS[language][key] || TRANSLATIONS.uz_lat[key];
  };

  const loc = (text: LocalizedText): string => {
    return getLocalizedText(text, language);
  };

  return {
    language,
    setLanguage,
    t,
    loc,
  };
}
