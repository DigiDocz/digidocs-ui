'use client';

import { Box, Typography, Container, Grid } from '@mui/material';
import { Upload, Eye, Languages, Moon, FolderSearch, ShieldCheck } from 'lucide-react';
import { useTranslation } from '@/app/providers/LanguageProvider';

const featureIcons = [Upload, Eye, Languages, Moon, FolderSearch, ShieldCheck];
const featureColors = ['#6366F1', '#06B6D4', '#F59E0B', '#8B5CF6', '#10B981', '#EF4444'];

export default function FeaturesSection() {
  const { t } = useTranslation();

  const features = [
    { title: t('features.upload.title'), desc: t('features.upload.desc') },
    { title: t('features.preview.title'), desc: t('features.preview.desc') },
    { title: t('features.translate.title'), desc: t('features.translate.desc') },
    { title: t('features.dark.title'), desc: t('features.dark.desc') },
    { title: t('features.organize.title'), desc: t('features.organize.desc') },
    { title: t('features.secure.title'), desc: t('features.secure.desc') },
  ];

  return (
    <Box id="features" sx={{ py: { xs: 10, md: 14 } }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 8 } }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              letterSpacing: '-0.025em',
              fontSize: { xs: '1.75rem', md: '2.25rem' },
              mb: 2,
            }}
          >
            {t('features.title')}
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: 'text.secondary', maxWidth: 540, mx: 'auto', fontSize: '1.05rem' }}
          >
            {t('features.subtitle')}
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {features.map((feature, i) => {
            const Icon = featureIcons[i];
            const color = featureColors[i];
            return (
              <Grid key={i} size={{ xs: 12, sm: 6, md: 4 }}>
                <Box
                  className="feature-card"
                  sx={{
                    p: 4,
                    borderRadius: 4,
                    backgroundColor: 'background.paper',
                    border: '1px solid',
                    borderColor: 'divider',
                    height: '100%',
                  }}
                >
                  <Box
                    sx={{
                      width: 52,
                      height: 52,
                      borderRadius: 3,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: `${color}12`,
                      color: color,
                      mb: 2.5,
                    }}
                  >
                    <Icon size={24} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" sx={{ lineHeight: 1.7, color: 'text.secondary' }}>
                    {feature.desc}
                  </Typography>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
