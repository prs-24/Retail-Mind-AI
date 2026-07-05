import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { documentService } from '@/services/documentService';

export function useDocuments() {
  return useQuery({ queryKey: ['documents'], queryFn: documentService.listDocuments });
}

export function useDeleteDocument() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => documentService.deleteDocument(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] });
    },
  });
}
