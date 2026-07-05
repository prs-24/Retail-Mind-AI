import type { RetrievalSettings } from '@/types';
import { simulateLatency } from './apiClient';
import { LLM_OPTIONS, EMBEDDING_MODEL_OPTIONS } from '@/constants/mockData';

const DEFAULT_SETTINGS: RetrievalSettings = {
  llmId: 'claude-sonnet-5',
  embeddingModelId: 'voyage-3-large',
  chunkSize: 512,
  topK: 8,
  temperature: 0.3,
  theme: 'light',
};

/**
 * Settings service.
 * Real endpoints:
 *   GET  /api/settings
 *   PUT  /api/settings
 */
export const settingsService = {
  async getSettings(): Promise<RetrievalSettings> {
    return simulateLatency(DEFAULT_SETTINGS, 200);
  },
  async updateSettings(settings: RetrievalSettings): Promise<RetrievalSettings> {
    return simulateLatency(settings, 350);
  },
  async getLlmOptions() {
    return simulateLatency(LLM_OPTIONS, 200);
  },
  async getEmbeddingModelOptions() {
    return simulateLatency(EMBEDDING_MODEL_OPTIONS, 200);
  },
};
