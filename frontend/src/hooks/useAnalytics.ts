import { useQuery } from '@tanstack/react-query';
import { analyticsService } from '@/services/analyticsService';

export function useQueryVolume() {
  return useQuery({ queryKey: ['analytics', 'query-volume'], queryFn: analyticsService.getQueryVolume });
}

export function useDocumentTypeDistribution() {
  return useQuery({ queryKey: ['analytics', 'doc-types'], queryFn: analyticsService.getDocumentTypeDistribution });
}

export function useEmbeddingDistribution() {
  return useQuery({ queryKey: ['analytics', 'embeddings'], queryFn: analyticsService.getEmbeddingDistribution });
}

export function useTopSources() {
  return useQuery({ queryKey: ['analytics', 'top-sources'], queryFn: analyticsService.getTopSources });
}

export function useLatencyTrend() {
  return useQuery({ queryKey: ['analytics', 'latency'], queryFn: analyticsService.getLatencyTrend });
}

export function useAccuracyTrend() {
  return useQuery({ queryKey: ['analytics', 'accuracy'], queryFn: analyticsService.getAccuracyTrend });
}
