'use client';

import { Box, Typography, IconButton, Chip } from '@mui/material';
import { Eye, Trash2, Download, FileText, Image, FileCode } from 'lucide-react';

export interface DocFile {
  id: string;
  name: string;
  type: string;
  size: number;
  date: string;
  preview?: string;
}

const typeIcons: Record<string, React.ReactNode> = {
  pdf: <FileText size={24} />,
  image: <Image size={24} />,
  text: <FileCode size={24} />,
  default: <FileText size={24} />,
};

const typeColors: Record<string, string> = {
  pdf: '#EF4444',
  image: '#10B981',
  text: '#F59E0B',
  default: '#6366F1',
};

function getTypeKey(type: string): string {
  if (type.includes('pdf')) return 'pdf';
  if (type.startsWith('image/')) return 'image';
  if (type.includes('text') || type.includes('txt')) return 'text';
  return 'default';
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / 1048576).toFixed(1) + ' MB';
}

interface Props {
  doc: DocFile;
  onView?: (doc: DocFile) => void;
  onDelete?: (id: string) => void;
}

export default function DocumentCard({ doc, onView, onDelete }: Props) {
  const tk = getTypeKey(doc.type);

  return (
    <Box
      className="feature-card"
      sx={{
        p: 2.5,
        borderRadius: 1,
        backgroundColor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
      }}
      onClick={() => onView?.(doc)}
    >
      {/* Thumbnail */}
      <Box
        sx={{
          height: 120,
          borderRadius: 0.5,
          backgroundColor: `${typeColors[tk]}10`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {doc.preview && doc.type.startsWith('image/') ? (
          <img
            src={doc.preview}
            alt={doc.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <Box sx={{ color: typeColors[tk] }}>{typeIcons[tk]}</Box>
        )}
      </Box>

      {/* Info */}
      <Box>
        <Typography variant="subtitle2" sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: 600 }}>
          {doc.name}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
          <Chip
            label={tk.toUpperCase()}
            size="small"
            sx={{
              height: 22,
              fontSize: '0.7rem',
              fontWeight: 700,
              backgroundColor: `${typeColors[tk]}18`,
              color: typeColors[tk],
            }}
          />
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {formatSize(doc.size)}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', ml: 'auto' }}>
            {doc.date}
          </Typography>
        </Box>
      </Box>

      {/* Actions */}
      <Box sx={{ display: 'flex', gap: 0.5, mt: 'auto' }}>
        <IconButton size="small" onClick={(e) => { e.stopPropagation(); onView?.(doc); }}>
          <Eye size={16} />
        </IconButton>
        <IconButton size="small">
          <Download size={16} />
        </IconButton>
        <IconButton
          size="small"
          onClick={(e) => { e.stopPropagation(); onDelete?.(doc.id); }}
          sx={{ color: 'error.main' }}
        >
          <Trash2 size={16} />
        </IconButton>
      </Box>
    </Box>
  );
}
