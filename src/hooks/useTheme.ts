import { useState, useEffect } from 'react';

export type Theme = 'breeze' | 'sage' | 'lavender';

interface ThemeConfig {
  primary: string;
  gradient: string;
  name: string;
}

const themes: Record<Theme, ThemeConfig> = {
  breeze: {
    primary: '#A855F7',
    gradient: 'linear-gradient(135deg, #F3E8FF 0%, #F5F3FF 100%)',
    name: 'Breeze'
  },
  sage: {
    primary: '#22C55E',
    gradient: 'linear-gradient(135deg, #F0FDF4 0%, #F5F3FF 100%)',
    name: 'Sage'
  },
  lavender: {
    primary: '#A855F7',
    gradient: 'linear-gradient(135deg, #FAF5FF 0%, #F5F3FF 100%)',
    name: 'Lavender'
  }
};

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>('breeze');

  useEffect(() => {
    const savedTheme = localStorage.getItem('rentera-theme') as Theme;
    if (savedTheme && themes[savedTheme]) {
      setTheme(savedTheme);
    }
  }, []);

  const changeTheme = (newTheme: Theme) => {
    setTheme(newTheme);
    localStorage.setItem('rentera-theme', newTheme);
  };

  return {
    theme,
    changeTheme,
    currentTheme: themes[theme],
    themes
  };
};
