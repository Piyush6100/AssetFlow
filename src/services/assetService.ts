import { supabase } from '../lib/supabase';
import type { Database } from '../types/supabase';

type Asset = Database['public']['Tables']['assets']['Row'];
type AssetInsert = Database['public']['Tables']['assets']['Insert'];

export const assetService = {
  async getAssets() {
    const { data, error } = await supabase
      .from('assets')
      .select('*, asset_categories(name), departments(name), employee_profiles(name)')
      .eq('is_deleted', false)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async getAssetById(id: string) {
    const { data, error } = await supabase
      .from('assets')
      .select('*, asset_categories(*), departments(*), employee_profiles(*)')
      .eq('id', id)
      .single();
      
    if (error) throw error;
    return data;
  },

  async createAsset(asset: AssetInsert) {
    const { data, error } = await supabase
      .from('assets')
      .insert(asset)
      .select()
      .single();
      
    if (error) throw error;
    return data;
  },

  async updateAsset(id: string, updates: Partial<AssetInsert>) {
    const { data, error } = await supabase
      .from('assets')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
      
    if (error) throw error;
    return data;
  },

  async deleteAsset(id: string) {
    // Soft delete
    const { error } = await supabase
      .from('assets')
      .update({ is_deleted: true, status: 'Retired' })
      .eq('id', id);
      
    if (error) throw error;
  },
  
  async allocateAsset(assetId: string, employeeId: string, allocatedBy: string) {
    // 1. Insert allocation record
    const { error: allocationError } = await supabase
      .from('asset_allocations')
      .insert({
        asset_id: assetId,
        employee_id: employeeId,
        allocated_by: allocatedBy,
        status: 'Active'
      });
      
    if (allocationError) throw allocationError;
    // The DB trigger trigger_sync_asset_allocation will automatically update the assets table
  },
  
  async returnAsset(assetId: string) {
    // 1. Update allocation record
    const { error } = await supabase
      .from('asset_allocations')
      .update({
        status: 'Returned',
        actual_return_date: new Date().toISOString()
      })
      .eq('asset_id', assetId)
      .eq('status', 'Active');
      
    if (error) throw error;
    // The DB trigger trigger_sync_asset_allocation will automatically update the assets table
  }
};
