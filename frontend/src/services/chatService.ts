import type { ChatMessage, Conversation } from '@/types';
import { simulateLatency } from './apiClient';
import { SAMPLE_CONVERSATIONS, SAMPLE_MESSAGES } from '@/constants/mockData';

/**
 * Chat service — talks to the Enterprise Chat / RAG endpoint.
 * Real endpoint: POST /api/chat
 */
export const chatService = {
  async listConversations(): Promise<Conversation[]> {
    return simulateLatency(SAMPLE_CONVERSATIONS, 300);
  },

  async getMessages(_conversationId: string): Promise<ChatMessage[]> {
    return simulateLatency(SAMPLE_MESSAGES, 300);
  },

  async sendMessage(_conversationId: string | null, content: string): Promise<ChatMessage> {
    const response: ChatMessage = {
      id: `m-${Date.now()}`,
      role: 'assistant',
      content: `Based on the indexed knowledge base, here is what I found relevant to: "${content}". This is a mock response — connect the /api/chat endpoint to return live, grounded answers.`,
      timestamp: new Date().toISOString(),
      latencyMs: 1200 + Math.round(Math.random() * 900),
      confidence: 85 + Math.round(Math.random() * 10),
      feedback: null,
      citations: [
        {
          id: `cit-${Date.now()}`,
          sourceTitle: 'Warehouse_SOP_v4.docx',
          sourceType: 'document',
          snippet: 'Relevant excerpt retrieved from the top-ranked chunk for this query.',
          confidence: 90,
          page: 8,
        },
      ],
    };
    return simulateLatency(response, 1400);
  },

  async submitFeedback(_messageId: string, _feedback: 'up' | 'down'): Promise<void> {
    return simulateLatency(undefined, 150);
  },
};
