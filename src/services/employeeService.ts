import { supabase } from '../lib/supabase';

export const employeeService = {
  async getEmployees() {
    const { data, error } = await supabase
      .from('employee_profiles')
      .select('*, departments(name)')
      .eq('is_deleted', false)
      .order('name');
    
    if (error) throw error;
    return data;
  }
};
