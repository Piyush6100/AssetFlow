import { supabase } from '../lib/supabase';

export const departmentService = {
  async getDepartments() {
    const { data, error } = await supabase
      .from('departments')
      .select('*')
      .eq('is_deleted', false)
      .order('name');
    
    if (error) throw error;
    return data;
  }
};
