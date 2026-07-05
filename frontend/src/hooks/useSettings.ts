import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { settingsService } from '@/services/settingsService';
import type { RetrievalSettings } from '@/types';

export function useSettings() {
  return useQuery({ queryKey: ['settings'], queryFn: settingsService.getSettings });
}

export function useLlmOptions() {
  return useQuery({ queryKey: ['llm-options'], queryFn: settingsService.getLlmOptions });
}

export function useEmbeddingModelOptions() {
  return useQuery({ queryKey: ['embedding-options'], queryFn: settingsService.getEmbeddingModelOptions });
}

export function useUpdateSettings() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (settings: RetrievalSettings) => settingsService.updateSettings(settings),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['settings'] });
    },
  });
}
