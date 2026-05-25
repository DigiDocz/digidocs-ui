'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Box,
  Drawer,
  IconButton,
  Typography,
  Avatar,
  Tooltip,
  InputBase,
} from '@mui/material';
import {
  LayoutDashboard,
  FileText,
  Upload,
  User,
  Settings,
  LogOut,
  Menu,
  X,
  Search,
  Bell,
} from 'lucide-react';
import ThemeToggle from '@/app/components/ui/ThemeToggle';
import LanguageSelector from '@/app/components/ui/LanguageSelector';
import { useAuth } from '@/app/providers/AuthProvider';
import { useTranslation } from '@/app/providers/LanguageProvider';

const SIDEBAR_WIDTH = 260;

const navItems = [
  { key: 'dash.overview', href: '/dashboard', icon: LayoutDashboard },
  { key: 'dash.myDocs', href: '/dashboard/documents', icon: FileText },
  { key: 'dash.upload', href: '/dashboard/upload', icon: Upload },
  { key: 'dash.profile', href: '/dashboard/profile', icon: User },
  { key: 'dash.settings', href: '/dashboard/settings', icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated, logout } = useAuth();
  const { t } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) return null;

  const initials = user?.name
    ? user.name
      .split(' ')
      .map((w) => w[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
    : 'U';

  const sidebarContent = (
    <Box
      sx={{
        width: SIDEBAR_WIDTH,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'background.paper',
        borderRight: '1px solid',
        borderColor: 'divider',
        p: 2,
      }}
    >
      {/* Logo */}
      <Link href="/dashboard" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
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
        <Typography sx={{ color: 'text.primary', fontSize: '1.15rem', fontWeight: 800 }}>
          DigiDocs
        </Typography>
      </Link>

      {/* Nav items */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} style={{ textDecoration: 'none' }} onClick={() => setMobileOpen(false)}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  px: 2,
                  py: 1.3,
                  borderRadius: 2.5,
                  color: isActive ? 'primary.main' : 'text.secondary',
                  backgroundColor: isActive ? 'rgba(99,102,241,0.08)' : 'transparent',
                  fontWeight: isActive ? 600 : 500,
                  fontSize: '0.9rem',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    backgroundColor: isActive ? 'rgba(99,102,241,0.12)' : 'rgba(99,102,241,0.04)',
                    color: 'primary.main',
                  },
                }}
              >
                <Icon size={20} />
                {t(item.key)}
              </Box>
            </Link>
          );
        })}
      </Box>

      {/* Logout */}
      <Box
        onClick={() => { logout(); router.push('/'); }}
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          px: 2,
          py: 1.3,
          borderRadius: 2.5,
          color: 'text.secondary',
          cursor: 'pointer',
          fontSize: '0.9rem',
          transition: 'all 0.2s',
          '&:hover': { backgroundColor: 'rgba(239,68,68,0.06)', color: '#EF4444' },
        }}
      >
        <LogOut size={20} />
        {t('dash.logout')}
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: 'background.default' }}>
      {/* Desktop sidebar */}
      <Box sx={{ display: { xs: 'none', md: 'block' }, flexShrink: 0 }}>
        {sidebarContent}
      </Box>

      {/* Mobile sidebar */}
      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        slotProps={{ paper: { sx: { width: SIDEBAR_WIDTH, border: 'none' } } }}
        sx={{ display: { md: 'none' } }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1 }}>
          <IconButton onClick={() => setMobileOpen(false)}>
            <X size={20} />
          </IconButton>
        </Box>
        {sidebarContent}
      </Drawer>

      {/* Main content */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Top bar */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: { xs: 2, md: 4 },
            py: 1.5,
            borderBottom: '1px solid',
            borderColor: 'divider',
            backgroundColor: 'background.paper',
            gap: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1 }}>
            <IconButton
              onClick={() => setMobileOpen(true)}
              sx={{ display: { md: 'none' }, color: 'text.primary' }}
            >
              <Menu size={22} />
            </IconButton>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <LanguageSelector />
            <ThemeToggle />
            <Tooltip title="Notifications">
              <IconButton sx={{ color: 'text.secondary' }}>
                <Bell size={20} />
              </IconButton>
            </Tooltip>
            <Avatar
              sx={{
                width: 36,
                height: 36,
                ml: 1,
                background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
                fontSize: '0.85rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
              onClick={() => router.push('/dashboard/profile')}
            >
              {initials}
            </Avatar>
          </Box>
        </Box>

        {/* Page content */}
        <Box sx={{ flex: 1, p: { xs: 2, md: 4 }, overflow: 'auto' }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
