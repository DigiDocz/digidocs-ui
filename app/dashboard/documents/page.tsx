'use client';

import { useState } from 'react';
import { Box, Typography, ToggleButtonGroup, ToggleButton, TextField, InputAdornment, Chip, Dialog, IconButton, Pagination } from '@mui/material';
import { LayoutGrid, List, Search, X } from 'lucide-react';
import { useTranslation } from '@/app/providers/LanguageProvider';
import DocumentCard, { type DocFile } from '@/app/components/ui/DocumentCard';

const mockDocs: DocFile[] = [
  { id: '1', name: 'Project_Proposal.pdf', type: 'application/pdf', size: 2457600, date: '2026-05-03' },
  { id: '2', name: 'Meeting_Notes.txt', type: 'text/plain', size: 12288, date: '2026-05-02' },
  { id: '3', name: 'Design_Mockup.png', type: 'image/png', size: 4915200, date: '2026-05-01' },
  { id: '4', name: 'Q1_Report.pdf', type: 'application/pdf', size: 1126400, date: '2026-04-30' },
  { id: '5', name: 'Invoice_042.pdf', type: 'application/pdf', size: 524288, date: '2026-04-28' },
  { id: '6', name: 'Screenshot_01.jpg', type: 'image/jpeg', size: 3145728, date: '2026-04-25' },
  { id: '7', name: 'Budget_2026.pdf', type: 'application/pdf', size: 850000, date: '2026-04-20' },
  { id: '8', name: 'Client_Feedback.txt', type: 'text/plain', size: 5120, date: '2026-04-18' },
  { id: '9', name: 'Logo_Final.png', type: 'image/png', size: 2100000, date: '2026-04-15' },
  { id: '10', name: 'Contract_Draft.pdf', type: 'application/pdf', size: 1500000, date: '2026-04-12' },
  { id: '11', name: 'User_Research.pdf', type: 'application/pdf', size: 3200000, date: '2026-04-10' },
  { id: '12', name: 'Header_Image.jpg', type: 'image/jpeg', size: 1200000, date: '2026-04-08' },
];

const ITEMS_PER_PAGE = 6;

const filterTypes = ['All', 'PDF', 'TXT', 'IMG'];

export default function DocumentsPage() {
  const { t } = useTranslation();
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [docs, setDocs] = useState(mockDocs);
  const [previewDoc, setPreviewDoc] = useState<DocFile | null>(null);
  const [page, setPage] = useState(1);

  const handleSearchChange = (val: string) => {
    setSearch(val);
    setPage(1);
  };

  const handleFilterChange = (f: string) => {
    setFilter(f);
    setPage(1);
  };

  const filtered = docs.filter((d) => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase());
    if (filter === 'All') return matchSearch;
    if (filter === 'PDF') return matchSearch && d.type.includes('pdf');
    if (filter === 'TXT') return matchSearch && (d.type.includes('text') || d.type.includes('txt'));
    if (filter === 'IMG') return matchSearch && d.type.startsWith('image/');
    return matchSearch;
  });

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginatedDocs = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>
        {t('docs.title')}
      </Typography>

      {/* Toolbar */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 3, alignItems: 'center' }}>
        <TextField
          size="small"
          placeholder={t('dash.search')}
          value={search}
          onChange={(e) => handleSearchChange(e.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search size={18} />
                </InputAdornment>
              ),
            },
          }}
          sx={{ flex: 1, minWidth: 200, maxWidth: 360 }}
        />
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          {filterTypes.map((f) => (
            <Chip
              key={f}
              label={f}
              variant={filter === f ? 'filled' : 'outlined'}
              onClick={() => handleFilterChange(f)}
              sx={{
                fontWeight: 600,
                ...(filter === f && { backgroundColor: 'primary.main', color: '#fff' }),
              }}
            />
          ))}
        </Box>
        <ToggleButtonGroup
          value={view}
          exclusive
          onChange={(_, v) => v && setView(v)}
          size="small"
        >
          <ToggleButton value="grid"><LayoutGrid size={18} /></ToggleButton>
          <ToggleButton value="list"><List size={18} /></ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {/* Grid/List */}
      {filtered.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 8, color: 'text.secondary' }}>
          <Typography>{t('docs.empty')}</Typography>
        </Box>
      ) : view === 'grid' ? (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: '1fr 1fr 1fr' }, gap: 2.5 }}>
          {paginatedDocs.map((doc) => (
            <DocumentCard
              key={doc.id}
              doc={doc}
              onView={setPreviewDoc}
              onDelete={(id) => {
                setDocs((p) => p.filter((d) => d.id !== id));
                if (paginatedDocs.length === 1 && page > 1) setPage(page - 1);
              }}
            />
          ))}
        </Box>
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          {paginatedDocs.map((doc) => {
            const tk = doc.type.includes('pdf') ? 'PDF' : doc.type.startsWith('image/') ? 'IMG' : 'TXT';
            const tc: Record<string, string> = { PDF: '#EF4444', IMG: '#10B981', TXT: '#F59E0B' };
            return (
              <Box
                key={doc.id}
                onClick={() => setPreviewDoc(doc)}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  p: 2,
                  borderRadius: 2.5,
                  backgroundColor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  '&:hover': { borderColor: 'primary.main' },
                }}
              >
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{doc.name}</Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>{doc.date}</Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>{(doc.size / 1048576).toFixed(1)} MB</Typography>
                  <Chip label={tk} size="small" sx={{ fontWeight: 700, fontSize: '0.7rem', backgroundColor: `${tc[tk]}14`, color: tc[tk] }} />
                </Box>
              </Box>
            );
          })}
        </Box>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, mb: 2 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={(_, v) => setPage(v)}
            color="primary"
            sx={{
              '& .MuiPaginationItem-root': {
                fontWeight: 600,
                borderRadius: 2,
                transition: 'all 0.2s',
                '&:hover': {
                  backgroundColor: 'primary.light',
                  color: '#fff',
                },
                '&.Mui-selected': {
                  background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
                  color: '#fff',
                  boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
                },
              },
            }}
          />
        </Box>
      )}

      {/* Preview dialog */}
      <Dialog open={!!previewDoc} onClose={() => setPreviewDoc(null)} maxWidth="md" fullWidth>
        <Box sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>{previewDoc?.name}</Typography>
            <IconButton onClick={() => setPreviewDoc(null)}><X size={20} /></IconButton>
          </Box>
          <Box sx={{ minHeight: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'background.default', borderRadius: 1, p: 4 }}>
            <Typography sx={{ color: 'text.secondary' }}>Preview for {previewDoc?.name}</Typography>
          </Box>
        </Box>
      </Dialog>
    </Box>
  );
}
