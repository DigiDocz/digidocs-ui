'use client';

import { useState } from 'react';
import { Box, Button, IconButton, Drawer, List, ListItemButton, ListItemText } from '@mui/material';
import { Menu, X, FileText } from 'lucide-react';
import Link from 'next/link';
import ThemeToggle from '@/app/components/ui/ThemeToggle';
import LanguageSelector from '@/app/components/ui/LanguageSelector';
import { useTranslation } from '@/app/providers/LanguageProvider';

interface Props {
  onLoginClick: () => void;
  onRegisterClick: () => void;
}

export default function Navbar({ onLoginClick, onRegisterClick }: Props) {
  const { t } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t('nav.features'), href: '#features' },
    { label: t('nav.about'), href: '#about' },
    { label: t('nav.pricing'), href: '#pricing' },
  ];

  return (
    <>
      <Box
        component="nav"
        className="glass"
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1100,
          px: { xs: 2, md: 6 },
          py: 1.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 2,
              background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
            }}
          >
            <FileText size={20} />
          </Box>
          <Box
            component="span"
            sx={{
              fontSize: '1.25rem',
              fontWeight: 800,
              color: 'text.primary',
              letterSpacing: '-0.025em',
            }}
          >
            {t('nav.brand')}
          </Box>
        </Link>

        {/* Desktop links */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
          {navLinks.map((link) => (
            <Button
              key={link.href}
              href={link.href}
              sx={{
                color: 'text.secondary',
                fontWeight: 500,
                '&:hover': { color: 'primary.main', backgroundColor: 'transparent' },
              }}
            >
              {link.label}
            </Button>
          ))}
        </Box>

        {/* Desktop actions */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
          <LanguageSelector />
          <ThemeToggle />
          <Button
            onClick={onLoginClick}
            sx={{ color: 'text.primary', fontWeight: 600 }}
            id="nav-login-btn"
          >
            {t('nav.login')}
          </Button>
          <Button
            variant="contained"
            onClick={onRegisterClick}
            id="nav-register-btn"
            sx={{ ml: 0.5 }}
          >
            {t('nav.register')}
          </Button>
        </Box>

        {/* Mobile hamburger */}
        <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 0.5 }}>
          <ThemeToggle />
          <IconButton onClick={() => setMobileOpen(true)} sx={{ color: 'text.primary' }}>
            <Menu size={24} />
          </IconButton>
        </Box>
      </Box>

      {/* Mobile drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        slotProps={{ paper: { sx: { width: 280, backgroundColor: 'background.default', p: 2 } } }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box sx={{ fontWeight: 800, fontSize: '1.1rem', color: 'text.primary' }}>{t('nav.brand')}</Box>
          <IconButton onClick={() => setMobileOpen(false)}>
            <X size={20} />
          </IconButton>
        </Box>
        <List>
          {navLinks.map((link) => (
            <ListItemButton
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              sx={{ borderRadius: 2, mb: 0.5 }}
            >
              <ListItemText primary={link.label} />
            </ListItemButton>
          ))}
        </List>
        <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <LanguageSelector />
          <Button
            fullWidth
            variant="outlined"
            onClick={() => { setMobileOpen(false); onLoginClick(); }}
          >
            {t('nav.login')}
          </Button>
          <Button
            fullWidth
            variant="contained"
            onClick={() => { setMobileOpen(false); onRegisterClick(); }}
          >
            {t('nav.register')}
          </Button>
        </Box>
      </Drawer>
    </>
  );
}
