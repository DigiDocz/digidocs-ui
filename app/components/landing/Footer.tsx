'use client';

import { Box, Container, Typography, Grid, IconButton } from '@mui/material';
import { FileText, Mail, MessageCircle, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { useTranslation } from '@/app/providers/LanguageProvider';

export default function Footer() {
  const { t } = useTranslation();

  const columns = [
    {
      title: t('footer.product'),
      links: [t('nav.features'), t('nav.pricing'), t('footer.docs'), t('footer.help')],
    },
    {
      title: t('footer.company'),
      links: [t('footer.about'), t('footer.careers'), t('footer.blog')],
    },
    {
      title: t('footer.legal'),
      links: [t('footer.privacy'), t('footer.terms')],
    },
  ];

  return (
    <Box
      component="footer"
      sx={{
        py: { xs: 6, md: 8 },
        borderTop: '1px solid',
        borderColor: 'divider',
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Brand */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: 1.5,
                  background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                }}
              >
                <FileText size={16} />
              </Box>
              <Typography sx={{ color: 'text.primary', fontWeight: 800 }}>
                {t('nav.brand')}
              </Typography>
            </Link>
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 2, maxWidth: 280 }}>
              {t('footer.desc')}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
              {[Mail, MessageCircle, ExternalLink].map((Icon, i) => (
                <IconButton
                  key={i}
                  size="small"
                  sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
                >
                  <Icon size={18} />
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Link columns */}
          {columns.map((col) => (
            <Grid key={col.title} size={{ xs: 6, sm: 4, md: 2.5 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: 'text.primary' }}>
                {col.title}
              </Typography>
              {col.links.map((link) => (
                <Typography
                  key={link}
                  variant="body2"
                  sx={{ color: 'text.secondary',
                    mb: 1.2,
                    cursor: 'pointer',
                    transition: 'color 0.2s',
                    '&:hover': { color: 'primary.main' },
                  }}
                >
                  {link}
                </Typography>
              ))}
            </Grid>
          ))}
        </Grid>

        <Typography
          variant="caption"
          sx={{ color: 'text.secondary', display: 'block', textAlign: 'center', mt: 6, pt: 3, borderTop: '1px solid', borderColor: 'divider' }}
        >
          {t('footer.rights')}
        </Typography>
      </Container>
    </Box>
  );
}
