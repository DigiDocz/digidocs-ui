'use client';

import { IconButton, Tooltip } from '@mui/material';
import { Sun, Moon } from 'lucide-react';
import { useAppTheme } from '@/app/providers/AppThemeProvider';
import { useTranslation } from '@/app/providers/LanguageProvider';

export default function ThemeToggle() {
  const { mode, toggleTheme } = useAppTheme();
  const { t } = useTranslation();

  return (
    <Tooltip title={mode === 'dark' ? t('settings.lightMode') : t('settings.darkMode')}>
      <IconButton
        onClick={toggleTheme}
        id="theme-toggle-btn"
        sx={{
          color: 'text.primary',
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: 'rgba(99, 102, 241, 0.1)',
            transform: 'rotate(180deg)',
          },
        }}
      >
        {mode === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
      </IconButton>
    </Tooltip>
  );
}
