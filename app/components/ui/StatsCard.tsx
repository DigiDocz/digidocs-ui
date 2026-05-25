'use client';

import { useEffect, useState, useRef } from 'react';
import { Box, Typography } from '@mui/material';

interface Props {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  suffix?: string;
  color?: string;
}

export default function StatsCard({ icon, label, value, suffix = '', color = '#6366F1' }: Props) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const numericValue = typeof value === 'number' ? value : 0;

  useEffect(() => {
    if (typeof value !== 'number') return;
    let start = 0;
    const duration = 1500;
    const step = Math.ceil(numericValue / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= numericValue) {
        setDisplay(numericValue);
        clearInterval(timer);
      } else {
        setDisplay(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [numericValue, value]);

  return (
    <Box
      ref={ref}
      sx={{
        p: 3,
        borderRadius: 1,
        backgroundColor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        transition: 'all 0.3s ease',
        '&:hover': { transform: 'translateY(-2px)', boxShadow: 'var(--shadow-lg)' },
      }}
    >
      <Box
        sx={{
          width: 48,
          height: 48,
          borderRadius: 0.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: `${color}14`,
          color: color,
          flexShrink: 0,
        }}
      >
        {icon}
      </Box>
      <Box>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          {typeof value === 'number' ? display.toLocaleString() : value}
          {suffix}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {label}
        </Typography>
      </Box>
    </Box>
  );
}
