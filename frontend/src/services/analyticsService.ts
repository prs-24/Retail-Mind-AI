import { simulateLatency } from './apiClient';
import {
  QUERY_VOLUME,
  DOCUMENT_TYPE_DISTRIBUTION,
  EMBEDDING_DISTRIBUTION,
  TOP_SOURCES,
  LATENCY_TREND,
  ACCURACY_TREND,
} from '@/constants/mockData';

/**
 * Analytics service.
 * Real endpoint: GET /api/analytics
 */
export const analyticsService = {
  async getQueryVolume() {
    return simulateLatency(QUERY_VOLUME, 300);
  },
  async getDocumentTypeDistribution() {
    return simulateLatency(DOCUMENT_TYPE_DISTRIBUTION, 300);
  },
  async getEmbeddingDistribution() {
    return simulateLatency(EMBEDDING_DISTRIBUTION, 300);
  },
  async getTopSources() {
    return simulateLatency(TOP_SOURCES, 300);
  },
  async getLatencyTrend() {
    return simulateLatency(LATENCY_TREND, 300);
  },
  async getAccuracyTrend() {
    return simulateLatency(ACCURACY_TREND, 300);
  },
};
