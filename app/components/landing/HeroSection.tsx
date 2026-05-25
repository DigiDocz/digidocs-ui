'use client';

import { Box, Button, Typography, Container } from '@mui/material';
import { ArrowRight, FileText, Shield, Zap } from 'lucide-react';
import { useTranslation } from '@/app/providers/LanguageProvider';

interface Props {
  onGetStarted: () => void;
}

export default function HeroSection({ onGetStarted }: Props) {
  const { t } = useTranslation();

  return (
    <Box
      className="mesh-gradient"
      sx={{
        pt: { xs: 16, md: 20 },
        pb: { xs: 10, md: 16 },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Floating decorative elements */}
      <Box
        className="animate-float"
        sx={{
          position: 'absolute',
          top: '15%',
          right: '8%',
          width: 80,
          height: 100,
          borderRadius: 3,
          background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1))',
          border: '1px solid rgba(99,102,241,0.15)',
          display: { xs: 'none', lg: 'flex' },
          alignItems: 'center',
          justifyContent: 'center',
          color: 'primary.main',
        }}
      >
        <FileText size={32} />
      </Box>
      <Box
        className="animate-float-delayed"
        sx={{
          position: 'absolute',
          bottom: '20%',
          left: '5%',
          width: 64,
          height: 80,
          borderRadius: 2,
          background: 'linear-gradient(135deg, rgba(6,182,212,0.12), rgba(99,102,241,0.08))',
          border: '1px solid rgba(6,182,212,0.12)',
          display: { xs: 'none', lg: 'flex' },
          alignItems: 'center',
          justifyContent: 'center',
          color: '#06B6D4',
        }}
      >
        <Shield size={24} />
      </Box>
      <Box
        className="animate-float"
        sx={{
          position: 'absolute',
          top: '50%',
          right: '15%',
          width: 56,
          height: 56,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, rgba(245,158,11,0.12), rgba(239,68,68,0.08))',
          display: { xs: 'none', lg: 'flex' },
          alignItems: 'center',
          justifyContent: 'center',
          color: '#F59E0B',
          animationDelay: '4s',
        }}
      >
        <Zap size={20} />
      </Box>

      <Container maxWidth="md" sx={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <Box className="animate-fade-in-up">
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.25rem', sm: '3rem', md: '3.75rem' },
              lineHeight: 1.1,
              fontWeight: 800,
              letterSpacing: '-0.03em',
              mb: 1,
              color: 'text.primary',
            }}
          >
            {t('hero.title')}
          </Typography>
          <Typography
            variant="h1"
            className="gradient-text"
            sx={{
              fontSize: { xs: '2.25rem', sm: '3rem', md: '3.75rem' },
              lineHeight: 1.1,
              fontWeight: 800,
              letterSpacing: '-0.03em',
              mb: 3,
            }}
          >
            {t('hero.titleHighlight')}
          </Typography>
        </Box>

        <Box className="animate-fade-in-up" sx={{ animationDelay: '0.2s' }}>
          <Typography
            variant="h6"
            sx={{
              color: 'text.secondary',
              fontWeight: 400,
              maxWidth: 640,
              mx: 'auto',
              mb: 5,
              fontSize: { xs: '1rem', md: '1.15rem' },
              lineHeight: 1.7,
            }}
          >
            {t('hero.subtitle')}
          </Typography>
        </Box>

        <Box
          className="animate-fade-in-up"
          sx={{
            display: 'flex',
            gap: 2,
            justifyContent: 'center',
            flexWrap: 'wrap',
            animationDelay: '0.4s',
          }}
        >
          <Button
            variant="contained"
            size="large"
            onClick={onGetStarted}
            endIcon={<ArrowRight size={18} />}
            id="hero-cta-btn"
            sx={{
              px: 4,
              py: 1.5,
              fontSize: '1rem',
              borderRadius: 3,
              boxShadow: '0 8px 30px rgba(99, 102, 241, 0.3)',
              '&:hover': { boxShadow: '0 12px 40px rgba(99, 102, 241, 0.45)' },
            }}
          >
            {t('hero.cta')}
          </Button>
          <Button
            variant="outlined"
            size="large"
            href="#features"
            sx={{
              px: 4,
              py: 1.5,
              fontSize: '1rem',
              borderRadius: 3,
              borderColor: 'divider',
              color: 'text.primary',
              '&:hover': { borderColor: 'primary.main', backgroundColor: 'rgba(99,102,241,0.04)' },
            }}
          >
            {t('hero.ctaSecondary')}
          </Button>
        </Box>

        {/* Stats */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            gap: { xs: 4, md: 8 },
            mt: { xs: 8, md: 10 },
            flexWrap: 'wrap',
          }}
        >
          {[
            { value: '10K+', label: t('hero.stats.users') },
            { value: '1M+', label: t('hero.stats.docs') },
            { value: '4+', label: t('hero.stats.languages') },
          ].map((stat) => (
            <Box key={stat.label} sx={{ textAlign: 'center' }}>
              <Typography
                variant="h4"
                className="gradient-text"
                sx={{ fontWeight: 800, fontSize: { xs: '1.75rem', md: '2.25rem' } }}
              >
                {stat.value}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                {stat.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
