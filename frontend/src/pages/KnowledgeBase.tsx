import { useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { UploadZone } from '@/components/shared/UploadZone';
import { DocumentTable } from '@/components/shared/DocumentTable';
import { EmptyState } from '@/components/shared/EmptyState';
import { LoadingSkeletonRows } from '@/components/shared/LoadingSkeletonRows';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useToast } from '@/components/ui/toast';
import { useDocuments, useDeleteDocument } from '@/hooks/useDocuments';
import type { DocumentStatus, KnowledgeDocument, UploadItem } from '@/types';
import { FileText } from 'lucide-react';

export function KnowledgeBase() {
  const { data: documents, isLoading } = useDocuments();
  const deleteDocument = useDeleteDocument();
  const { showToast } = useToast();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | DocumentStatus>('all');
  const [uploads, setUploads] = useState<UploadItem[]>([]);
  const [previewDoc, setPreviewDoc] = useState<KnowledgeDocument | null>(null);

  const handleFilesSelected = (files: File[]) => {
    const items: UploadItem[] = files.map((file, i) => ({
      id: `up-${Date.now()}-${i}`,
      fileName: file.name,
      sizeKb: Math.round(file.size / 1024) || 120,
      progress: 0,
      status: 'uploading',
    }));
    setUploads((prev) => [...prev, ...items]);

    items.forEach((item) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 15 + Math.random() * 20;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          setUploads((prev) => prev.map((u) => (u.id === item.id ? { ...u, progress, status: 'processing' } : u)));
          setTimeout(() => {
            setUploads((prev) => prev.map((u) => (u.id === item.id ? { ...u, status: 'complete' } : u)));
            showToast({ title: 'Upload complete', description: `${item.fileName} queued for indexing`, variant: 'success' });
          }, 900);
        } else {
          setUploads((prev) => prev.map((u) => (u.id === item.id ? { ...u, progress } : u)));
        }
      }, 250);
    });
  };

  const filteredDocuments = (documents ?? []).filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || doc.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 p-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Upload documents</CardTitle>
          </CardHeader>
          <CardContent className="pt-2">
            <UploadZone onFilesSelected={handleFilesSelected} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upload progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-2">
            {uploads.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-400">No active uploads</p>
            ) : (
              uploads.map((item) => (
                <div key={item.id}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="truncate font-medium text-slate-700">{item.fileName}</span>
                    <span className="shrink-0 text-slate-400">
                      {item.status === 'processing' ? 'Indexing…' : item.status === 'complete' ? 'Done' : `${Math.round(item.progress)}%`}
                    </span>
                  </div>
                  <Progress value={item.progress} indicatorClassName={item.status === 'complete' ? 'bg-success' : undefined} />
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <CardTitle>Uploaded documents</CardTitle>
          <div className="flex flex-1 items-center gap-2 sm:justify-end">
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search documents…" className="pl-8" />
            </div>
            <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as typeof statusFilter)}>
              <SelectTrigger className="w-40">
                <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400 mr-1" />
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="indexed">Indexed</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        {isLoading ? (
          <LoadingSkeletonRows rows={6} />
        ) : filteredDocuments.length === 0 ? (
          <EmptyState
            icon={FileText}
            title="No documents found"
            description="Try adjusting your search or filter, or upload a new document to get started."
          />
        ) : (
          <div className="overflow-x-auto">
            <DocumentTable
              documents={filteredDocuments}
              onPreview={setPreviewDoc}
              onDelete={(doc) => {
                deleteDocument.mutate(doc.id);
                showToast({ title: 'Document removed', description: doc.name, variant: 'info' });
              }}
            />
          </div>
        )}
      </Card>

      <Dialog open={!!previewDoc} onOpenChange={(open) => !open && setPreviewDoc(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{previewDoc?.name}</DialogTitle>
            <DialogDescription>
              {previewDoc?.chunkCount ? `${previewDoc.chunkCount} chunks indexed` : 'Preview not yet available'}
            </DialogDescription>
          </DialogHeader>
          <div className="flex h-56 items-center justify-center bg-slate-50 mx-5 my-4 rounded-md border border-dashed border-border">
            <div className="text-center">
              <FileText className="mx-auto h-6 w-6 text-slate-300" />
              <p className="mt-2 text-xs text-slate-400">Document preview placeholder</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
