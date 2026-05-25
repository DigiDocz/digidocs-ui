'use client';

import { useState } from 'react';
import { IconButton, Menu, MenuItem, ListItemText, Tooltip } from '@mui/material';
import { Globe } from 'lucide-react';
import { useTranslation, languageNames } from '@/app/providers/LanguageProvider';
import type { Language } from '@/app/lib/translations';

export default function LanguageSelector() {
  const { language, setLanguage } = useTranslation();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const langs = Object.entries(languageNames) as [Language, string][];

  return (
    <>
      <Tooltip title="Language">
        <IconButton
          onClick={(e) => setAnchorEl(e.currentTarget)}
          id="language-selector-btn"
          sx={{
            color: 'text.primary',
            '&:hover': { backgroundColor: 'rgba(99, 102, 241, 0.1)' },
          }}
        >
          <Globe size={20} />
        </IconButton>
      </Tooltip>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        slotProps={{ paper: { sx: { minWidth: 160, borderRadius: 2, mt: 1 } } }}
      >
        {langs.map(([code, name]) => (
          <MenuItem
            key={code}
            selected={language === code}
            onClick={() => {
              setLanguage(code);
              setAnchorEl(null);
            }}
            sx={{
              borderRadius: 1,
              mx: 0.5,
              '&.Mui-selected': { backgroundColor: 'rgba(99, 102, 241, 0.12)' },
            }}
          >
            <ListItemText>{name}</ListItemText>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
