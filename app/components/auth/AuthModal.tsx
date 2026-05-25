'use client';

import { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  IconButton,
  Checkbox,
  FormControlLabel,
  Alert,
  Tabs,
  Tab,
} from '@mui/material';
import { X, FileText } from 'lucide-react';
import { useAuth } from '@/app/providers/AuthProvider';
import { useTranslation } from '@/app/providers/LanguageProvider';

interface Props {
  open: boolean;
  onClose: () => void;
  initialTab?: number;
}

export default function AuthModal({ open, onClose, initialTab = 0 }: Props) {
  const { login, register } = useAuth();
  const { t } = useTranslation();
  const [tab, setTab] = useState(initialTab);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [remember, setRemember] = useState(false);

  // Register fields
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPass, setRegPass] = useState('');
  const [regConfirm, setRegConfirm] = useState('');

  if (!open) return null;

  const handleLogin = async () => {
    setError('');
    if (!loginEmail || !loginPass) {
      setError('Please fill in all fields');
      return;
    }
    setLoading(true);
    const ok = await login(loginEmail, loginPass);
    setLoading(false);
    if (ok) onClose();
    else setError('Invalid credentials');
  };

  const handleRegister = async () => {
    setError('');
    if (!regName || !regEmail || !regPass || !regConfirm) {
      setError('Please fill in all fields');
      return;
    }
    if (regPass !== regConfirm) {
      setError('Passwords do not match');
      return;
    }
    if (regPass.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    const ok = await register(regName, regEmail, regPass);
    setLoading(false);
    if (ok) onClose();
    else setError('Registration failed');
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: 1300,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(8px)',
        p: 2,
      }}
      onClick={onClose}
    >
      <Box
        onClick={(e) => e.stopPropagation()}
        sx={{
          width: '100%',
          maxWidth: 440,
          backgroundColor: 'background.paper',
          borderRadius: 1,
          p: { xs: 3, sm: 4 },
          position: 'relative',
          border: '1px solid',
          borderColor: 'divider',
          boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
        }}
      >
        {/* Close */}
        <IconButton
          onClick={onClose}
          sx={{ position: 'absolute', top: 12, right: 12, color: 'text.secondary' }}
        >
          <X size={20} />
        </IconButton>

        {/* Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 2,
              background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
            }}
          >
            <FileText size={18} />
          </Box>
          <Typography sx={{ fontWeight: 800, fontSize: '1.15rem' }}>
            DigiDocs
          </Typography>
        </Box>

        {/* Tabs */}
        <Tabs
          value={tab}
          onChange={(_, v) => { setTab(v); setError(''); }}
          sx={{
            mb: 3,
            '& .MuiTab-root': { fontWeight: 600, textTransform: 'none', fontSize: '0.95rem' },
          }}
        >
          <Tab label={t('auth.loginBtn')} id="auth-tab-login" />
          <Tab label={t('auth.registerBtn')} id="auth-tab-register" />
        </Tabs>

        {error && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        {tab === 0 ? (
          /* Login Form */
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                {t('auth.login')}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {t('auth.loginSub')}
              </Typography>
            </Box>
            <TextField
              label={t('auth.email')}
              type="email"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              id="login-email"
              autoFocus
            />
            <TextField
              label={t('auth.password')}
              type="password"
              value={loginPass}
              onChange={(e) => setLoginPass(e.target.value)}
              id="login-password"
            />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <FormControlLabel
                control={
                  <Checkbox
                    size="small"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                }
                label={<Typography variant="body2">{t('auth.remember')}</Typography>}
              />
              <Typography
                variant="body2"
                color="primary"
                sx={{ cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
              >
                {t('auth.forgot')}
              </Typography>
            </Box>
            <Button
              variant="contained"
              size="large"
              onClick={handleLogin}
              disabled={loading}
              id="login-submit-btn"
              sx={{ py: 1.3 }}
            >
              {t('auth.loginBtn')}
            </Button>
            <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center' }}>
              {t('auth.noAccount')}{' '}
              <Box
                component="span"
                sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 600 }}
                onClick={() => setTab(1)}
              >
                {t('auth.switchRegister')}
              </Box>
            </Typography>
          </Box>
        ) : (
          /* Register Form */
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                {t('auth.register')}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {t('auth.registerSub')}
              </Typography>
            </Box>
            <TextField
              label={t('auth.fullName')}
              value={regName}
              onChange={(e) => setRegName(e.target.value)}
              id="register-name"
              autoFocus
            />
            <TextField
              label={t('auth.email')}
              type="email"
              value={regEmail}
              onChange={(e) => setRegEmail(e.target.value)}
              id="register-email"
            />
            <TextField
              label={t('auth.password')}
              type="password"
              value={regPass}
              onChange={(e) => setRegPass(e.target.value)}
              id="register-password"
            />
            <TextField
              label={t('auth.confirmPassword')}
              type="password"
              value={regConfirm}
              onChange={(e) => setRegConfirm(e.target.value)}
              id="register-confirm-password"
            />
            <Button
              variant="contained"
              size="large"
              onClick={handleRegister}
              disabled={loading}
              id="register-submit-btn"
              sx={{ py: 1.3 }}
            >
              {t('auth.registerBtn')}
            </Button>
            <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center' }}>
              {t('auth.hasAccount')}{' '}
              <Box
                component="span"
                sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 600 }}
                onClick={() => setTab(0)}
              >
                {t('auth.switchLogin')}
              </Box>
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
}
