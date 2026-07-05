import { useMemo, useState } from 'react';
import { FileText, Grid3x3, List, Search } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { DocumentTable } from '@/components/shared/DocumentTable';
import { EmptyState } from '@/components/shared/EmptyState';
import { LoadingSkeletonRows } from '@/components/shared/LoadingSkeletonRows';
import { useDocuments } from '@/hooks/useDocuments';
import { formatFileSize, formatRelativeTime } from '@/utils/formatters';
import { cn } from '@/utils/cn';

const TYPE_LABEL: Record<string, string> = {
  pdf: 'PDF', docx: 'DOCX', csv: 'CSV', txt: 'TXT', html: 'HTML', json: 'JSON', xlsx: 'XLSX',
};

export function Documents() {
  const { data: documents, isLoading } = useDocuments();
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'grid' | 'table'>('grid');

  const filtered = useMemo(
    () => (documents ?? []).filter((doc) => doc.name.toLowerCase().includes(search.toLowerCase())),
    [documents, search]
  );

  return (
    <div className="space-y-4 p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Document library</h2>
          <p className="text-xs text-slate-500">Browse every document indexed into the knowledge base.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search all documents…" className="pl-8" />
          </div>
          <div className="flex items-center rounded-md border border-border bg-white p-0.5">
            <button
              onClick={() => setView('grid')}
              className={cn('flex h-7 w-7 items-center justify-center rounded-sm', view === 'grid' ? 'bg-slate-100 text-slate-900' : 'text-slate-400')}
            >
              <Grid3x3 className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => setView('table')}
              className={cn('flex h-7 w-7 items-center justify-center rounded-sm', view === 'table' ? 'bg-slate-100 text-slate-900' : 'text-slate-400')}
            >
              <List className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {isLoading ? (
        <Card><LoadingSkeletonRows rows={6} /></Card>
      ) : filtered.length === 0 ? (
        <Card>
          <EmptyState icon={FileText} title="No documents match your search" description="Try a different keyword or clear the search field." />
        </Card>
      ) : view === 'table' ? (
        <Card className="overflow-x-auto">
          <DocumentTable documents={filtered} />
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((doc) => (
            <Card key={doc.id}>
              <CardContent className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="rounded-md bg-primary-50 p-2">
                    <FileText className="h-4 w-4 text-primary" />
                  </div>
                  <Badge variant="outline">{TYPE_LABEL[doc.type] ?? doc.type.toUpperCase()}</Badge>
                </div>
                <div>
                  <p className="truncate text-sm font-medium text-slate-900">{doc.name}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{doc.source}</p>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{formatFileSize(doc.sizeKb)}</span>
                  <span>{formatRelativeTime(doc.uploadedAt)}</span>
                </div>
                <StatusBadge status={doc.status} />
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
