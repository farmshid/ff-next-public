'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { normalizeTheme } from '@/lib/normalizeTheme';

import { Mode, Theme } from '@/types/theme';



type ThemeContextType = {
  theme: Theme;
  setTheme: (t: Theme) => void;
  mode: Mode;
  setMode: (m: Mode) => void;
  colors: ReturnType<typeof normalizeTheme>;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children,initialTheme,
  initialMode }: { children: React.ReactNode, initialTheme: Theme
  initialMode: Mode }) {


  const [theme, setTheme] = useState<Theme>(initialTheme);
  const [mode, setMode] = useState<Mode>(initialMode);



  const colors = normalizeTheme(theme, mode);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, mode, setMode, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
}
