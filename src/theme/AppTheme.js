import { createContext, useContext, useState } from 'react';

import { colors } from './tokens';

/** @type {import('react').Context<{ theme: 'light' | 'dark', setTheme: (theme: 'light' | 'dark') => void, palette: typeof colors.light | typeof colors.dark } | null>} */
const ThemeContext = createContext(null);

export function AppThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  return (
    <ThemeContext.Provider value={{ theme, setTheme, palette: colors[theme] }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useAppTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('AppThemeProvider is required');
  return context;
}
