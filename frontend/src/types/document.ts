export type DocumentStatus = 'indexed' | 'pending' | 'processing' | 'failed';

export type DocumentType = 'pdf' | 'docx' | 'csv' | 'txt' | 'html' | 'json' | 'xlsx';

export interface KnowledgeDocument {
  id: string;
  name: string;
  type: DocumentType;
  sizeKb: number;
  status: DocumentStatus;
  source: string;
  uploadedBy: string;
  uploadedAt: string;
  chunkCount?: number;
  errorMessage?: string;
}

export interface UploadItem {
  id: string;
  fileName: string;
  sizeKb: number;
  progress: number;
  status: 'uploading' | 'processing' | 'complete' | 'error';
}
