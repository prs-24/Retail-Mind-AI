export interface LlmOption {
  id: string;
  name: string;
  provider: string;
  contextWindow: string;
}

export interface EmbeddingModelOption {
  id: string;
  name: string;
  dimensions: number;
}

export interface RetrievalSettings {
  llmId: string;
  embeddingModelId: string;
  chunkSize: number;
  topK: number;
  temperature: number;
  theme: 'light' | 'dark';
}
