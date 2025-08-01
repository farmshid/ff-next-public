// lib/normalizeTheme.ts
import { themes } from './themes'

type ThemeMode = 'light' | 'dark'
type ThemeName = keyof typeof themes

export function normalizeTheme(themeName: ThemeName, mode: ThemeMode) {
  const theme = themes[themeName][mode]

  return {
    ...theme,
    // مقادیر مشتق‌شده:
    accent: theme.primary,            // می‌تونه متفاوت باشه
    surface: mode === 'light' ? '#fff' : '#1f2937', // سفید یا خاکستری تیره
  }
}
