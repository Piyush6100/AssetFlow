import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { assetService } from '../services/assetService';
import type { Database } from '../types/supabase';

type AssetInsert = Database['public']['Tables']['assets']['Insert'];

export const useAssets = () => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['assets'],
    queryFn: () => assetService.getAssets(),
  });

  const createMutation = useMutation({
    mutationFn: (asset: AssetInsert) => assetService.createAsset(asset),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['assets'] }),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<AssetInsert> }) => 
      assetService.updateAsset(id, updates),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['assets'] }),
  });

  const allocateMutation = useMutation({
    mutationFn: ({ assetId, employeeId, allocatedBy }: { assetId: string, employeeId: string, allocatedBy: string }) => 
      assetService.allocateAsset(assetId, employeeId, allocatedBy),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['assets'] }),
  });

  return {
    assets: query.data || [],
    isLoading: query.isLoading,
    createAsset: createMutation.mutateAsync,
    updateAsset: updateMutation.mutateAsync,
    allocateAsset: allocateMutation.mutateAsync,
  };
};
