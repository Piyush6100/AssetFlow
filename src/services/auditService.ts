import { supabase } from '../lib/supabase';

export const auditService = {
  async getAudits() {
    const { data, error } = await supabase
      .from('audit_cycles')
      .select('*, auditor:employee_profiles!audit_cycles_auditor_id_fkey(name), departments(name), audit_items(*)')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async createAudit(title: string, auditorId: string, assetIds: string[]) {
    // 1. Create cycle
    const { data: cycle, error: cycleError } = await supabase
      .from('audit_cycles')
      .insert({ title, auditor_id: auditorId, scheduled_date: new Date().toISOString() })
      .select()
      .single();
      
    if (cycleError) throw cycleError;

    // 2. Create items
    const items = assetIds.map(assetId => ({
      audit_id: cycle.id,
      asset_id: assetId
    }));
    
    const { error: itemsError } = await supabase.from('audit_items').insert(items);
    if (itemsError) throw itemsError;
    
    return cycle;
  },

  async updateAuditItem(itemId: string, verified: boolean, notes: string) {
    const { data, error } = await supabase
      .from('audit_items')
      .update({ verified, notes, scanned_at: new Date().toISOString() })
      .eq('id', itemId)
      .select()
      .single();
      
    if (error) throw error;
    return data;
  },
  
  async completeAudit(auditId: string) {
    const { data, error } = await supabase
      .from('audit_cycles')
      .update({ status: 'Completed', completed_date: new Date().toISOString() })
      .eq('id', auditId)
      .select()
      .single();
      
    if (error) throw error;
    return data;
  }
};
