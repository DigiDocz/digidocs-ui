'use client';

import * as React from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { useAppTheme } from './AppThemeProvider';

export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
  const { mode } = useAppTheme();

  const theme = React.useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          ...(mode === 'light'
            ? {
                primary: { main: '#6366F1', light: '#818CF8', dark: '#4F46E5' },
                background: { default: '#F8FAFC', paper: '#FFFFFF' },
                text: { primary: '#0F172A', secondary: '#475569' },
                divider: '#E2E8F0',
              }
            : {
                primary: { main: '#818CF8', light: '#A5B4FC', dark: '#6366F1' },
                background: { default: '#020617', paper: '#0F172A' },
                text: { primary: '#F8FAFC', secondary: '#94A3B8' },
                divider: '#1E293B',
              }),
        },
        typography: {
          fontFamily: 'var(--font-inter), system-ui, sans-serif',
          h1: { fontWeight: 800 },
          h2: { fontWeight: 700 },
          h3: { fontWeight: 700 },
          h4: { fontWeight: 600 },
          h5: { fontWeight: 600 },
          h6: { fontWeight: 600 },
          button: { textTransform: 'none', fontWeight: 600 },
        },
        shape: { borderRadius: 12 },
        components: {
          MuiButton: {
            styleOverrides: {
              root: ({ ownerState }) => ({
                borderRadius: 10,
                padding: '10px 24px',
                fontSize: '0.938rem',
                ...(ownerState.variant === 'contained' && ownerState.color === 'primary' && {
                  background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                  '&:hover': { background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)' },
                }),
              }),
            },
          },
          MuiPaper: {
            styleOverrides: {
              root: { backgroundImage: 'none' },
            },
          },
          MuiTextField: {
            defaultProps: { variant: 'outlined', fullWidth: true },
          },
        },
      }),
    [mode],
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
