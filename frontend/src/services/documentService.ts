import type { KnowledgeDocument } from '@/types';
import { simulateLatency } from './apiClient';
import { KNOWLEDGE_DOCUMENTS } from '@/constants/mockData';

/**
 * Document / Knowledge Base service.
 * Real endpoints:
 *   GET  /api/documents
 *   POST /api/upload
 *   DELETE /api/documents/:id
 */
export const documentService = {
  async listDocuments(): Promise<KnowledgeDocument[]> {
    return simulateLatency(KNOWLEDGE_DOCUMENTS, 350);
  },

  async uploadDocument(file: { name: string; size: number }): Promise<KnowledgeDocument> {
    const doc: KnowledgeDocument = {
      id: `d-${Date.now()}`,
      name: file.name,
      type: (file.name.split('.').pop() as KnowledgeDocument['type']) ?? 'txt',
      sizeKb: Math.round(file.size / 1024),
      status: 'pending',
      source: 'Manual Upload',
      uploadedBy: 'You',
      uploadedAt: new Date().toISOString(),
    };
    return simulateLatency(doc, 600);
  },

  async deleteDocument(_id: string): Promise<void> {
    return simulateLatency(undefined, 300);
  },
};
