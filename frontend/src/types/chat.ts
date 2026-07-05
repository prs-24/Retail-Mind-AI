export type MessageRole = 'user' | 'assistant';

export interface Citation {
  id: string;
  sourceTitle: string;
  sourceType: 'document' | 'webpage' | 'database' | 'api';
  snippet: string;
  confidence: number;
  page?: number;
  url?: string;
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
  citations?: Citation[];
  latencyMs?: number;
  confidence?: number;
  feedback?: 'up' | 'down' | null;
  isStreaming?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  updatedAt: string;
  messageCount: number;
  pinned?: boolean;
}

export interface SuggestedQuestion {
  id: string;
  text: string;
  category: string;
}
