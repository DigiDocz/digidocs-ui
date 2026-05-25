'use client';

import { useState, useCallback, useRef } from 'react';
import { Box, Typography, Button, LinearProgress, IconButton, Chip } from '@mui/material';
import { Upload, FileText, Image, FileCode, X, Eye } from 'lucide-react';
import { useTranslation } from '@/app/providers/LanguageProvider';

interface UploadedFile {
  id: string;
  file: File;
  preview: string | null;
  progress: number;
}

const ACCEPTED = ['application/pdf', 'text/plain', 'image/png', 'image/jpeg', 'image/jpg',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

export default function UploadPage() {
  const { t } = useTranslation();
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [previewFile, setPreviewFile] = useState<UploadedFile | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const processFiles = useCallback((fileList: FileList | File[]) => {
    const arr = Array.from(fileList);
    arr.forEach((file) => {
      const id = crypto.randomUUID();
      let preview: string | null = null;

      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setFiles((prev) =>
            prev.map((f) => (f.id === id ? { ...f, preview: e.target?.result as string } : f)),
          );
        };
        reader.readAsDataURL(file);
      } else if (file.type === 'text/plain') {
        const reader = new FileReader();
        reader.onload = (e) => {
          setFiles((prev) =>
            prev.map((f) => (f.id === id ? { ...f, preview: e.target?.result as string } : f)),
          );
        };
        reader.readAsText(file);
      }

      setFiles((prev) => [...prev, { id, file, preview, progress: 0 }]);

      // Simulate upload progress
      let prog = 0;
      const interval = setInterval(() => {
        prog += Math.random() * 25;
        if (prog >= 100) {
          prog = 100;
          clearInterval(interval);
        }
        setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, progress: Math.min(prog, 100) } : f)));
      }, 200);
    });
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragActive(false);
      processFiles(e.dataTransfer.files);
    },
    [processFiles],
  );

  const getIcon = (type: string) => {
    if (type.startsWith('image/')) return <Image size={24} />;
    if (type.includes('text')) return <FileCode size={24} />;
    return <FileText size={24} />;
  };

  const getColor = (type: string) => {
    if (type.includes('pdf')) return '#EF4444';
    if (type.startsWith('image/')) return '#10B981';
    if (type.includes('text')) return '#F59E0B';
    return '#6366F1';
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>
        {t('upload.title')}
      </Typography>

      {/* Dropzone */}
      <Box
        className={`dropzone ${dragActive ? 'active' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        sx={{
          borderRadius: 1,
          py: { xs: 6, md: 8 },
          px: 4,
          textAlign: 'center',
          cursor: 'pointer',
          backgroundColor: 'background.paper',
          mb: 4,
        }}
      >
        <Box
          sx={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            backgroundColor: 'rgba(99,102,241,0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 2,
            color: 'primary.main',
          }}
        >
          <Upload size={28} />
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
          {t('upload.dragDrop')}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
          {t('upload.or')}
        </Typography>
        <Button variant="outlined" sx={{ borderRadius: 2 }}>
          {t('upload.browse')}
        </Button>
        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 2 }}>
          {t('upload.supported')}
        </Typography>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={ACCEPTED.join(',')}
          style={{ display: 'none' }}
          onChange={(e) => e.target.files && processFiles(e.target.files)}
        />
      </Box>

      {/* Uploaded files */}
      {files.length > 0 && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {files.map((uf) => (
            <Box
              key={uf.id}
              sx={{
                p: 2.5,
                borderRadius: 3,
                backgroundColor: 'background.paper',
                border: '1px solid',
                borderColor: 'divider',
                display: 'flex',
                alignItems: 'center',
                gap: 2,
              }}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  backgroundColor: `${getColor(uf.file.type)}12`,
                  color: getColor(uf.file.type),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {getIcon(uf.file.type)}
              </Box>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography variant="body2" sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: 600 }}>
                  {uf.file.name}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {(uf.file.size / 1048576).toFixed(2)} MB
                </Typography>
                {uf.progress < 100 && (
                  <LinearProgress
                    variant="determinate"
                    value={uf.progress}
                    sx={{ mt: 1, borderRadius: 1, height: 4 }}
                  />
                )}
                {uf.progress >= 100 && (
                  <Chip label="Complete" size="small" color="success" sx={{ mt: 0.5, height: 22, fontSize: '0.7rem' }} />
                )}
              </Box>
              <Box sx={{ display: 'flex', gap: 0.5 }}>
                {uf.progress >= 100 && (
                  <IconButton size="small" onClick={() => setPreviewFile(uf)}>
                    <Eye size={18} />
                  </IconButton>
                )}
                <IconButton
                  size="small"
                  onClick={() => setFiles((prev) => prev.filter((f) => f.id !== uf.id))}
                  sx={{ color: 'error.main' }}
                >
                  <X size={18} />
                </IconButton>
              </Box>
            </Box>
          ))}
        </Box>
      )}

      {/* Preview panel */}
      {previewFile && (
        <Box
          sx={{
            mt: 4,
            p: 3,
            borderRadius: 3,
            backgroundColor: 'background.paper',
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {t('upload.preview')}: {previewFile.file.name}
            </Typography>
            <IconButton onClick={() => setPreviewFile(null)}>
              <X size={20} />
            </IconButton>
          </Box>
          <Box
            sx={{
              minHeight: 300,
              borderRadius: 2,
              backgroundColor: 'background.default',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'auto',
              p: 2,
            }}
          >
            {previewFile.file.type.startsWith('image/') && previewFile.preview ? (
              <img
                src={previewFile.preview}
                alt={previewFile.file.name}
                style={{ maxWidth: '100%', maxHeight: 500, borderRadius: 8 }}
              />
            ) : previewFile.file.type === 'text/plain' && previewFile.preview ? (
              <Box
                component="pre"
                sx={{
                  width: '100%',
                  p: 2,
                  fontFamily: 'monospace',
                  fontSize: '0.85rem',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  color: 'text.primary',
                }}
              >
                {previewFile.preview}
              </Box>
            ) : previewFile.file.type === 'application/pdf' && previewFile.preview ? (
              <iframe src={previewFile.preview} title={previewFile.file.name} style={{ width: '100%', height: 500, border: 'none', borderRadius: 8 }} />
            ) : (
              <Typography sx={{ color: 'text.secondary' }}>Preview not available for this file type</Typography>
            )}
          </Box>
        </Box>
      )}
    </Box>
  );
}
