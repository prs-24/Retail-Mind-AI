import { useCallback, useRef, useState } from 'react';
import { UploadCloud } from 'lucide-react';
import { cn } from '@/utils/cn';

interface UploadZoneProps {
  onFilesSelected: (files: File[]) => void;
}

export function UploadZone({ onFilesSelected }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      const files = Array.from(e.dataTransfer.files);
      if (files.length) onFilesSelected(files);
    },
    [onFilesSelected]
  );

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      className={cn(
        'flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-6 py-10 text-center transition-colors',
        isDragging ? 'border-primary bg-primary-50' : 'border-border bg-slate-50/50 hover:bg-slate-50'
      )}
    >
      <div className="rounded-full bg-white p-3 shadow-subtle">
        <UploadCloud className="h-5 w-5 text-primary" />
      </div>
      <p className="mt-3 text-sm font-medium text-slate-900">
        Drag and drop files, or <span className="text-primary">browse</span>
      </p>
      <p className="mt-1 text-xs text-slate-500">Supports PDF, DOCX, CSV, TXT, HTML, JSON — up to 50 MB per file</p>
      <input
        ref={inputRef}
        type="file"
        multiple
        className="hidden"
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []);
          if (files.length) onFilesSelected(files);
          e.target.value = '';
        }}
      />
    </div>
  );
}
