import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { maintenanceService } from '../services/maintenanceService';
import type { Database } from '../types/supabase';

type MaintenanceInsert = Database['public']['Tables']['maintenance_requests']['Insert'];

export const useMaintenance = () => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['maintenance'],
    queryFn: () => maintenanceService.getMaintenanceRequests(),
  });

  const createMutation = useMutation({
    mutationFn: (ticket: MaintenanceInsert) => maintenanceService.createTicket(ticket),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['maintenance'] }),
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status, progress }: { id: string; status: Database['public']['Enums']['maintenance_status']; progress: number }) => 
      maintenanceService.updateTicketStatus(id, status, progress),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['maintenance'] }),
  });

  const addCommentMutation = useMutation({
    mutationFn: ({ requestId, userId, updateText }: { requestId: string; userId: string; updateText: string }) => 
      maintenanceService.addUpdateComment(requestId, userId, updateText),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['maintenance'] }),
  });

  return {
    maintenance: query.data || [],
    isLoading: query.isLoading,
    createTicket: createMutation.mutateAsync,
    updateTicketStatus: updateStatusMutation.mutateAsync,
    addComment: addCommentMutation.mutateAsync,
  };
};
