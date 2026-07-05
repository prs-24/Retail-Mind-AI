import { FileText, MoreVertical, Trash2, Eye, Download } from 'lucide-react';
import { StatusBadge } from './StatusBadge';
import { formatFileSize, formatRelativeTime } from '@/utils/formatters';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { KnowledgeDocument } from '@/types';

interface DocumentTableProps {
  documents: KnowledgeDocument[];
  onPreview?: (doc: KnowledgeDocument) => void;
  onDelete?: (doc: KnowledgeDocument) => void;
}

export function DocumentTable({ documents, onPreview, onDelete }: DocumentTableProps) {
  return (
    <table className="w-full text-left">
      <thead>
        <tr className="border-b border-border text-xs font-medium text-slate-500">
          <th className="px-5 py-2.5">Name</th>
          <th className="px-5 py-2.5">Source</th>
          <th className="px-5 py-2.5">Size</th>
          <th className="px-5 py-2.5">Status</th>
          <th className="px-5 py-2.5">Uploaded by</th>
          <th className="px-5 py-2.5">Uploaded</th>
          <th className="px-5 py-2.5 w-10" />
        </tr>
      </thead>
      <tbody>
        {documents.map((doc) => (
          <tr key={doc.id} className="border-b border-border last:border-b-0 text-sm hover:bg-slate-50/70">
            <td className="px-5 py-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="h-4 w-4 shrink-0 text-slate-400" />
                <span className="truncate font-medium text-slate-800">{doc.name}</span>
              </div>
              {doc.status === 'failed' && doc.errorMessage && (
                <p className="mt-0.5 text-xs text-danger pl-6.5">{doc.errorMessage}</p>
              )}
            </td>
            <td className="px-5 py-3 text-slate-500">{doc.source}</td>
            <td className="px-5 py-3 text-slate-500">{formatFileSize(doc.sizeKb)}</td>
            <td className="px-5 py-3">
              <StatusBadge status={doc.status} />
            </td>
            <td className="px-5 py-3 text-slate-500">{doc.uploadedBy}</td>
            <td className="px-5 py-3 text-slate-500">{formatRelativeTime(doc.uploadedAt)}</td>
            <td className="px-5 py-3">
              <DropdownMenu>
                <DropdownMenuTrigger className="flex h-7 w-7 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-600">
                  <MoreVertical className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onSelect={() => onPreview?.(doc)}>
                    <Eye className="h-3.5 w-3.5" /> Preview
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Download className="h-3.5 w-3.5" /> Download
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-danger" onSelect={() => onDelete?.(doc)}>
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
