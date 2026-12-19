import { COLORS, DARK_COLORS, ThemeColors } from '../constants/theme';
import { useSettingsStore } from '../store/useSettingsStore';

export function useTheme(): {
  colors: ThemeColors;
  isDark: boolean;
  toggleTheme: () => void;
} {
  const theme = useSettingsStore((s) => s.theme);
  const toggleTheme = useSettingsStore((s) => s.toggleTheme);
  const isDark = theme === 'dark';

  return {
    colors: isDark ? DARK_COLORS : COLORS,
    isDark,
    toggleTheme,
  };
}
