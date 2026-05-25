'use client';

import { Box, Typography, Button, Grid } from '@mui/material';
import { FileText, Clock, HardDrive, Share2, Upload, FolderPlus, Send } from 'lucide-react';
import { useAuth } from '@/app/providers/AuthProvider';
import { useTranslation } from '@/app/providers/LanguageProvider';
import StatsCard from '@/app/components/ui/StatsCard';
import Link from 'next/link';

export default function DashboardPage() {
  const { user } = useAuth();
  const { t } = useTranslation();

  const stats = [
    { icon: <FileText size={22} />, label: t('dash.totalDocs'), value: 24, color: '#6366F1' },
    { icon: <Clock size={22} />, label: t('dash.recentViewed'), value: 8, color: '#06B6D4' },
    { icon: <HardDrive size={22} />, label: t('dash.storageUsed'), value: '1.2 GB', color: '#F59E0B' },
    { icon: <Share2 size={22} />, label: t('dash.shared'), value: 5, color: '#10B981' },
  ];

  const quickActions = [
    { icon: <Upload size={20} />, label: t('dash.upload'), href: '/dashboard/upload', color: '#6366F1' },
    { icon: <FolderPlus size={20} />, label: t('dash.myDocs'), href: '/dashboard/documents', color: '#10B981' },
    { icon: <Send size={20} />, label: t('dash.shared'), href: '/dashboard/documents', color: '#06B6D4' },
  ];

  const recentDocs = [
    { name: 'Project_Proposal.pdf', type: 'PDF', date: 'May 3, 2026', size: '2.4 MB' },
    { name: 'Meeting_Notes.txt', type: 'TXT', date: 'May 2, 2026', size: '12 KB' },
    { name: 'Design_Mockup.png', type: 'IMG', date: 'May 1, 2026', size: '4.8 MB' },
    { name: 'Q1_Report.pdf', type: 'PDF', date: 'Apr 30, 2026', size: '1.1 MB' },
  ];

  const typeColors: Record<string, string> = { PDF: '#EF4444', TXT: '#F59E0B', IMG: '#10B981' };

  return (
    <Box>
      {/* Welcome */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>
          {t('dash.welcome')}, {user?.name?.split(' ')[0]} 👋
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          Here&apos;s what&apos;s happening with your documents today.
        </Typography>
      </Box>

      {/* Stats */}
      <Grid container spacing={2.5} sx={{ mb: 4 }}>
        {stats.map((s, i) => (
          <Grid key={i} size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatsCard {...s} />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Recent docs */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <Box
            sx={{
              backgroundColor: 'background.paper',
              borderRadius: 1,
              border: '1px solid',
              borderColor: 'divider',
              p: 3,
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                {t('dash.recentDocs')}
              </Typography>
              <Link href="/dashboard/documents" style={{ textDecoration: 'none' }}>
                <Button size="small" sx={{ color: 'primary.main' }}>
                  View All
                </Button>
              </Link>
            </Box>
            {recentDocs.map((doc, i) => (
              <Box
                key={i}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  py: 1.5,
                  borderBottom: i < recentDocs.length - 1 ? '1px solid' : 'none',
                  borderColor: 'divider',
                  '&:hover': { backgroundColor: 'rgba(99,102,241,0.02)' },
                  borderRadius: 1,
                  px: 1,
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 0.5,
                      backgroundColor: `${typeColors[doc.type] || '#6366F1'}12`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: typeColors[doc.type] || '#6366F1',
                    }}
                  >
                    <FileText size={18} />
                  </Box>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {doc.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {doc.date}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Typography variant="caption" sx={{ color: 'text.secondary', display: { xs: 'none', sm: 'block' } }}>
                    {doc.size}
                  </Typography>
                  <Box
                    sx={{
                      px: 1.5,
                      py: 0.3,
                      borderRadius: 1,
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      backgroundColor: `${typeColors[doc.type] || '#6366F1'}14`,
                      color: typeColors[doc.type] || '#6366F1',
                    }}
                  >
                    {doc.type}
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Grid>

        {/* Quick actions */}
        <Grid size={{ xs: 12, lg: 4 }}>
          <Box
            sx={{
              backgroundColor: 'background.paper',
              borderRadius: 1,
              border: '1px solid',
              borderColor: 'divider',
              p: 3,
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2.5 }}>
              {t('dash.quickActions')}
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {quickActions.map((action, i) => (
                <Link key={i} href={action.href} style={{ textDecoration: 'none' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      p: 2,
                      borderRadius: 2.5,
                      border: '1px solid',
                      borderColor: 'divider',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      '&:hover': {
                        borderColor: action.color,
                        backgroundColor: `${action.color}06`,
                        transform: 'translateX(4px)',
                      },
                    }}
                  >
                    <Box sx={{ color: action.color }}>{action.icon}</Box>
                    <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 600 }}>
                      {action.label}
                    </Typography>
                  </Box>
                </Link>
              ))}
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
