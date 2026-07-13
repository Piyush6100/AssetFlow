import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { activityLogService } from '../services/activityLogService';

export const useActivityLogs = () => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['activityLogs'],
    queryFn: () => activityLogService.getLogs(),
  });

  const addLogMutation = useMutation({
    mutationFn: ({ action, entityType, details, status }: { action: string; entityType: string; details: string; status?: string }) => 
      activityLogService.addLog(action, entityType, details, status),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['activityLogs'] }),
  });

  return {
    activityLogs: query.data || [],
    isLoading: query.isLoading,
    addLog: addLogMutation.mutateAsync,
  };
};
