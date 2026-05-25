'use client';

import { useState } from 'react';
import { Box, Typography, Switch, FormControlLabel, Select, MenuItem, Button, Divider, TextField } from '@mui/material';
import { Palette, Globe, Bell, Shield, UserCog } from 'lucide-react';
import { useAppTheme } from '@/app/providers/AppThemeProvider';
import { useTranslation, languageNames } from '@/app/providers/LanguageProvider';
import type { Language } from '@/app/lib/translations';

export default function SettingsPage() {
  const { mode, toggleTheme } = useAppTheme();
  const { language, setLanguage, t } = useTranslation();
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(false);
  const [profileVisible, setProfileVisible] = useState(true);
  const [docSharing, setDocSharing] = useState(true);

  const Section = ({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) => (
    <Box sx={{ backgroundColor: 'background.paper', borderRadius: 1, border: '1px solid', borderColor: 'divider', p: { xs: 2.5, md: 3 }, mb: 2.5 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
        <Box sx={{ color: 'primary.main' }}>{icon}</Box>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>{title}</Typography>
      </Box>
      {children}
    </Box>
  );

  return (
    <Box sx={{ maxWidth: 700 }}>
      <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>{t('settings.title')}</Typography>

      <Section icon={<Palette size={22} />} title={t('settings.appearance')}>
        <FormControlLabel
          control={<Switch checked={mode === 'dark'} onChange={toggleTheme} />}
          label={mode === 'dark' ? t('settings.darkMode') : t('settings.lightMode')}
        />
      </Section>

      <Section icon={<Globe size={22} />} title={t('settings.language')}>
        <Select
          value={language}
          onChange={(e) => setLanguage(e.target.value as Language)}
          size="small"
          sx={{ minWidth: 200 }}
        >
          {(Object.entries(languageNames) as [Language, string][]).map(([code, name]) => (
            <MenuItem key={code} value={code}>{name}</MenuItem>
          ))}
        </Select>
      </Section>

      <Section icon={<Bell size={22} />} title={t('settings.notifications')}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <FormControlLabel control={<Switch checked={emailNotif} onChange={(e) => setEmailNotif(e.target.checked)} />} label={t('settings.emailNotif')} />
          <FormControlLabel control={<Switch checked={pushNotif} onChange={(e) => setPushNotif(e.target.checked)} />} label={t('settings.pushNotif')} />
        </Box>
      </Section>

      <Section icon={<Shield size={22} />} title={t('settings.privacy')}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <FormControlLabel control={<Switch checked={profileVisible} onChange={(e) => setProfileVisible(e.target.checked)} />} label={t('settings.profileVisible')} />
          <FormControlLabel control={<Switch checked={docSharing} onChange={(e) => setDocSharing(e.target.checked)} />} label={t('settings.docSharing')} />
        </Box>
      </Section>

      <Section icon={<UserCog size={22} />} title={t('settings.account')}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField label={t('settings.changePass')} type="password" size="small" sx={{ maxWidth: 300 }} />
          <Divider />
          <Button variant="outlined" color="error" sx={{ alignSelf: 'flex-start' }}>{t('settings.deleteAccount')}</Button>
        </Box>
      </Section>
    </Box>
  );
}
