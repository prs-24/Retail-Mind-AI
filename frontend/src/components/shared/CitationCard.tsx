import { FileText, Globe, Database as DatabaseIcon, Code2 } from 'lucide-react';
import type { Citation } from '@/types';

const SOURCE_ICON: Record<Citation['sourceType'], typeof FileText> = {
  document: FileText,
  webpage: Globe,
  database: DatabaseIcon,
  api: Code2,
};

export function CitationCard({ citation }: { citation: Citation }) {
  const Icon = SOURCE_ICON[citation.sourceType];
  return (
    <div className="min-w-[220px] max-w-[260px] rounded-md border border-border bg-white p-3 shadow-subtle">
      <div className="flex items-center gap-2">
        <Icon className="h-3.5 w-3.5 shrink-0 text-primary" />
        <p className="truncate text-xs font-medium text-slate-800">{citation.sourceTitle}</p>
      </div>
      <p className="mt-1.5 text-xs leading-relaxed text-slate-500 line-clamp-3">{citation.snippet}</p>
      <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
        {citation.page && <span>Page {citation.page}</span>}
        <span className="font-medium text-success">{citation.confidence}% match</span>
      </div>
    </div>
  );
}
