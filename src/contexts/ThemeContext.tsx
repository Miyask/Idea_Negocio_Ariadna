import { useState, createContext, useContext, useEffect, ReactNode } from 'react';

type Theme = 'cyber' | 'corporate' | 'minimal' | 'gradient';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  colors: {
    bg: string;
    surface: string;
    card: string;
    border: string;
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    textSecondary: string;
    glow: string;
  };
}

const THEMES: Record<Theme, { name: string; desc: string; colors: string[]; config: ThemeContextType['colors'] }> = {
  cyber: { 
    name: 'Cyber', 
    desc: 'Estetica neon con fondo oscuro', 
    colors: ['#22d3ee', '#a855f7', '#6366f1'],
    config: {
      bg: '#0a0e1a',
      surface: '#0f1525',
      card: 'rgba(15, 21, 37, 0.6)',
      border: 'rgba(255, 255, 255, 0.08)',
      primary: '#22d3ee',
      secondary: '#a855f7',
      accent: '#6366f1',
      text: '#f8fafc',
      textSecondary: '#94a3b8',
      glow: 'rgba(34, 211, 238, 0.3)',
    }
  },
  corporate: { 
    name: 'Corporate', 
    desc: 'Apariencia profesional de negocios', 
    colors: ['#3b82f6', '#1e40af', '#1e3a8a'],
    config: {
      bg: '#0f172a',
      surface: '#1e293b',
      card: 'rgba(30, 41, 59, 0.8)',
      border: '#334155',
      primary: '#3b82f6',
      secondary: '#1d4ed8',
      accent: '#1e40af',
      text: '#f1f5f9',
      textSecondary: '#64748b',
      glow: 'rgba(59, 130, 246, 0.2)',
    }
  },
  minimal: { 
    name: 'Minimal', 
    desc: 'Interfaz limpia y simple', 
    colors: ['#737373', '#525252', '#404040'],
    config: {
      bg: '#0a0a0a',
      surface: '#141414',
      card: 'rgba(20, 20, 20, 0.8)',
      border: '#262626',
      primary: '#a1a1aa',
      secondary: '#71717a',
      accent: '#525252',
      text: '#fafafa',
      textSecondary: '#a1a1aa',
      glow: 'rgba(161, 161, 170, 0.2)',
    }
  },
  gradient: { 
    name: 'Gradient', 
    desc: 'Gradientes de colores vibrantes', 
    colors: ['#ec4899', '#8b5cf6', '#06b6d4'],
    config: {
      bg: '#0c0c12',
      surface: '#18181f',
      card: 'rgba(24, 24, 31, 0.8)',
      border: 'rgba(255, 255, 255, 0.15)',
      primary: '#ec4899',
      secondary: '#a855f7',
      accent: '#06b6d4',
      text: '#fafafa',
      textSecondary: '#d4d4d8',
      glow: 'rgba(236, 72, 153, 0.3)',
    }
  },
};

const ThemeContext = createContext<ThemeContextType>({ 
  theme: 'cyber', 
  setTheme: () => {},
  colors: THEMES.cyber.config
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('cyber');

  useEffect(() => {
    const saved = localStorage.getItem('ai-theme') as Theme;
    if (saved && THEMES[saved]) {
      setTheme(saved);
      applyTheme(saved);
    }
  }, []);

  const applyTheme = (newTheme: Theme) => {
    document.documentElement.classList.remove('theme-cyber', 'theme-corporate', 'theme-minimal', 'theme-gradient');
    document.documentElement.classList.add(`theme-${newTheme}`);
  };

  const handleSetTheme = (newTheme: Theme) => {
    setTheme(newTheme);
    applyTheme(newTheme);
    localStorage.setItem('ai-theme', newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme: handleSetTheme, colors: THEMES[theme].config }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

export { THEMES };