import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { auditService } from '../services/auditService';

export const useAudit = () => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['audits'],
    queryFn: () => auditService.getAudits(),
  });

  const createMutation = useMutation({
    mutationFn: ({ title, auditorId, assetIds }: { title: string; auditorId: string; assetIds: string[] }) => 
      auditService.createAudit(title, auditorId, assetIds),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['audits'] }),
  });

  const updateItemMutation = useMutation({
    mutationFn: ({ itemId, verified, notes }: { itemId: string; verified: boolean; notes: string }) => 
      auditService.updateAuditItem(itemId, verified, notes),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['audits'] }),
  });

  const completeMutation = useMutation({
    mutationFn: (auditId: string) => auditService.completeAudit(auditId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['audits'] }),
  });

  return {
    audits: query.data || [],
    isLoading: query.isLoading,
    createAudit: createMutation.mutateAsync,
    updateAuditItem: updateItemMutation.mutateAsync,
    completeAudit: completeMutation.mutateAsync,
  };
};
