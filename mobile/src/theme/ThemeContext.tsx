import React, { createContext, useContext, useMemo, useState } from 'react';
import { Appearance } from 'react-native';

type Theme = {
  mode: 'light' | 'dark';
  primary: string;
  setPrimary: (color: string) => void;
  toggle: () => void;
};

const ThemeContext = createContext<Theme | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [primary, setPrimary] = useState('#2563eb');
  const [mode, setMode] = useState<'light' | 'dark'>(Appearance.getColorScheme() || 'light');

  const value = useMemo(
    () => ({
      mode,
      primary,
      setPrimary,
      toggle: () => setMode((m) => (m === 'light' ? 'dark' : 'light')),
    }),
    [mode, primary],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useThemeConfig = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('ThemeProvider missing');
  return ctx;
};

