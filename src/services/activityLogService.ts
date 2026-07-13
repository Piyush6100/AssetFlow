import { supabase } from '../lib/supabase';

export const activityLogService = {
  async getLogs() {
    const { data, error } = await supabase
      .from('activity_logs')
      .select('*, employee_profiles(name, role)')
      .order('created_at', { ascending: false })
      .limit(100);
    
    if (error) throw error;
    return data;
  },

  async addLog(action: string, entityType: string, details: string, status = 'success') {
    const { data: { session } } = await supabase.auth.getSession();
    
    const { error } = await supabase
      .from('activity_logs')
      .insert({
        user_id: session?.user?.id || null,
        action,
        entity_type: entityType,
        details,
        status
      });
      
    if (error) throw error;
  }
};
