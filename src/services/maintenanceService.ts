import { supabase } from '../lib/supabase';
import type { Database } from '../types/supabase';

type MaintenanceInsert = Database['public']['Tables']['maintenance_requests']['Insert'];

export const maintenanceService = {
  async getMaintenanceRequests() {
    const { data, error } = await supabase
      .from('maintenance_requests')
      .select('*, assets(name), reported_by:employee_profiles!maintenance_requests_reported_by_fkey(name), assigned_to:employee_profiles!maintenance_requests_assigned_to_fkey(name)')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async createTicket(ticket: MaintenanceInsert) {
    const { data, error } = await supabase
      .from('maintenance_requests')
      .insert(ticket)
      .select()
      .single();
      
    if (error) throw error;
    return data;
  },

  async updateTicketStatus(id: string, status: Database['public']['Enums']['maintenance_status'], progress: number) {
    const { data, error } = await supabase
      .from('maintenance_requests')
      .update({ status, progress, resolved_at: status === 'Completed' ? new Date().toISOString() : null })
      .eq('id', id)
      .select()
      .single();
      
    if (error) throw error;
    return data;
  },
  
  async addUpdateComment(requestId: string, userId: string, updateText: string) {
    const { data, error } = await supabase
      .from('maintenance_updates')
      .insert({ request_id: requestId, user_id: userId, update_text: updateText })
      .select()
      .single();
      
    if (error) throw error;
    return data;
  }
};
