'use client';

import { useState } from 'react';
import { Box, Typography, TextField, Button, Avatar, Snackbar, Alert, Grid } from '@mui/material';
import { Camera } from 'lucide-react';
import { useAuth } from '@/app/providers/AuthProvider';
import { useTranslation } from '@/app/providers/LanguageProvider';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { t } = useTranslation();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [snackbar, setSnackbar] = useState(false);

  const initials = name ? name.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2) : 'U';

  const handleSave = () => {
    updateProfile({ name, email, bio, phone });
    setSnackbar(true);
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 800, mb: 4 }}>{t('profile.title')}</Typography>
      <Box sx={{ backgroundColor: 'background.paper', borderRadius: 1, border: '1px solid', borderColor: 'divider', p: { xs: 3, md: 4 }, maxWidth: 700 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 4 }}>
          <Box sx={{ position: 'relative' }}>
            <Avatar sx={{ width: 80, height: 80, background: 'linear-gradient(135deg, #6366F1, #8B5CF6)', fontSize: '1.5rem', fontWeight: 700 }}>{initials}</Avatar>
            <Box sx={{ position: 'absolute', bottom: -2, right: -2, width: 28, height: 28, borderRadius: '50%', backgroundColor: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer', border: '2px solid', borderColor: 'background.paper' }}>
              <Camera size={14} />
            </Box>
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{name}</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>{email}</Typography>
          </Box>
        </Box>
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, sm: 6 }}><TextField label={t('profile.name')} value={name} onChange={(e) => setName(e.target.value)} id="profile-name" /></Grid>
          <Grid size={{ xs: 12, sm: 6 }}><TextField label={t('profile.email')} value={email} onChange={(e) => setEmail(e.target.value)} id="profile-email" /></Grid>
          <Grid size={{ xs: 12 }}><TextField label={t('profile.bio')} value={bio} onChange={(e) => setBio(e.target.value)} multiline rows={3} id="profile-bio" /></Grid>
          <Grid size={{ xs: 12, sm: 6 }}><TextField label={t('profile.phone')} value={phone} onChange={(e) => setPhone(e.target.value)} id="profile-phone" /></Grid>
        </Grid>
        <Button variant="contained" onClick={handleSave} sx={{ mt: 3, px: 4, py: 1.2 }} id="profile-save-btn">{t('profile.save')}</Button>
      </Box>
      <Snackbar open={snackbar} autoHideDuration={3000} onClose={() => setSnackbar(false)}>
        <Alert severity="success" sx={{ borderRadius: 2 }}>{t('profile.saved')}</Alert>
      </Snackbar>
    </Box>
  );
}
