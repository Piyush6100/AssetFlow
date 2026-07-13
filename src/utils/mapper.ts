import { Asset, Department, Employee, Booking, MaintenanceTicket, AuditRecord, ActivityLog } from '../types';

export const mapAsset = (data: any): Asset => {
  return {
    id: data.id,
    name: data.name,
    category: data.asset_categories?.name || 'Unknown',
    status: data.status,
    serialNumber: data.serial_number || '',
    holder: data.employee_profiles?.name || null,
    department: data.departments?.name || null,
    location: data.location || '',
    value: data.purchase_cost || 0,
    purchaseDate: data.purchase_date || '',
    warrantyExpiry: data.warranty_expiry || '',
    condition: data.condition || 'New',
    qrCodeUrl: data.qr_code_url || '',
    imageUrl: data.metadata?.imageUrl || '',
    history: data.metadata?.history || [],
    notes: data.metadata?.notes || '',
    specs: data.metadata?.specs || []
  };
};

export const mapDepartment = (data: any): Department => {
  return {
    id: data.id,
    name: data.name,
    manager: data.head_id || 'Unassigned',
    code: data.name.substring(0, 3).toUpperCase(),
    employeesCount: 0, // Would be aggregated properly in a real query
    budget: 0,
    parentDeptId: data.parent_id
  };
};

export const mapEmployee = (data: any): Employee => {
  return {
    id: data.id,
    name: data.name,
    email: data.email,
    role: data.role,
    department: data.departments?.name || 'Unassigned',
    status: data.status as any,
    avatar: data.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80',
    assetsCount: 0 // Would be aggregated
  };
};

export const mapBooking = (data: any): Booking => {
  return {
    id: data.id,
    assetId: data.asset_id,
    assetName: data.assets?.name || 'Unknown Asset',
    employeeId: data.employee_id,
    employeeName: data.employee_profiles?.name || 'Unknown Employee',
    startDate: data.start_date,
    endDate: data.end_date,
    notes: data.purpose || '',
    status: data.status
  };
};

export const mapMaintenance = (data: any): MaintenanceTicket => {
  return {
    id: data.id,
    assetId: data.asset_id,
    assetName: data.assets?.name || 'Unknown Asset',
    type: 'Corrective', // Default fallback
    description: data.description,
    status: data.status,
    priority: data.priority,
    technician: data.assigned_to?.name || 'Unassigned',
    progress: data.progress || 0,
    checklist: [],
    comments: [],
    timeline: [],
    createdAt: data.created_at
  };
};

export const mapAudit = (data: any): AuditRecord => {
  return {
    id: data.id,
    title: data.title,
    status: data.status as any,
    auditor: data.auditor?.name || 'Unknown',
    scheduledDate: data.scheduled_date,
    completedDate: data.completed_date,
    checklist: (data.audit_items || []).map((item: any) => ({
      id: item.id,
      assetId: item.asset_id,
      assetName: 'Mapped Asset',
      assignedAuditor: data.auditor?.name || 'Unknown',
      verified: item.verified,
      notes: item.notes || ''
    })),
    discrepancyCount: (data.audit_items || []).filter((i: any) => i.verified === false).length,
    progress: data.audit_items && data.audit_items.length > 0 
      ? Math.round(((data.audit_items.filter((i: any) => i.verified !== null).length) / data.audit_items.length) * 100) 
      : 0
  };
};

export const mapActivityLog = (data: any): ActivityLog => {
  return {
    id: data.id,
    user: data.employee_profiles?.name || 'System',
    role: data.employee_profiles?.role || 'System',
    action: data.action,
    details: data.details || '',
    timestamp: data.created_at,
    status: data.status as any,
    category: data.entity_type as any
  };
};
