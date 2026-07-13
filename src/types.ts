export interface AssetHistoryEntry {
  id: string;
  type: "Allocation" | "Maintenance" | "Transfer" | "Audit";
  title: string;
  user: string;
  date: string;
  description: string;
}
export interface AssetSpec {
  label: string;
  value: string;
}
export interface Asset {
  id: string;
  name: string;
  category: string;
  status: "Available" | "Allocated" | "Maintenance" | "Overdue" | "Disposed";
  serialNumber: string;
  holder: string | null;
  department: string | null;
  location: string;
  value: number;
  purchaseDate: string;
  warrantyExpiry: string;
  condition: "Excellent" | "Good" | "Fair" | "Poor";
  qrCodeUrl: string;
  imageUrl: string;
  history: AssetHistoryEntry[];
  notes: string;
  specs: AssetSpec[];
}
export interface Department {
  id: string;
  name: string;
  manager: string;
  code: string;
  employeesCount: number;
  budget: number;
  parentDeptId: string | null;
}
export interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: "Active" | "On Leave" | "Suspended";
  avatar: string;
  assetsCount: number;
}
export interface Booking {
  id: string;
  assetId: string;
  assetName: string;
  employeeId: string;
  employeeName: string;
  startDate: string;
  endDate: string;
  notes: string;
  status: "Pending" | "Approved" | "Rejected" | "Active" | "Completed";
}
export interface MaintenanceChecklistItem {
  id: string;
  text: string;
  checked: boolean;
}
export interface MaintenanceComment {
  id: string;
  user: string;
  avatar: string;
  text: string;
  timestamp: string;
}
export interface MaintenanceTicket {
  id: string;
  assetId: string;
  assetName: string;
  type: "Preventative" | "Corrective" | "Calibration";
  description: string;
  status:
    | "Pending"
    | "Approved"
    | "Technician Assigned"
    | "In Progress"
    | "Completed"
    | "Rejected";
  priority: "Low" | "Medium" | "High" | "Critical";
  technician: string;
  progress: number;
  checklist: MaintenanceChecklistItem[];
  comments: MaintenanceComment[];
  timeline: { title: string; date: string; user: string }[];
  createdAt: string;
}
export interface AuditChecklistItem {
  id: string;
  assetId: string;
  assetName: string;
  assignedAuditor: string;
  verified: boolean | null; // true = Yes, false = Discrepancy, null = Unverified
  notes: string;
  evidenceUrl?: string;
}
export interface AuditRecord {
  id: string;
  title: string;
  status: "Draft" | "In Progress" | "Under Review" | "Completed";
  auditor: string;
  scheduledDate: string;
  completedDate: string | null;
  checklist: AuditChecklistItem[];
  discrepancyCount: number;
  progress: number;
}
export interface ActivityLog {
  id: string;
  user: string;
  role: string;
  action: string;
  details: string;
  timestamp: string;
  status: "success" | "warning" | "info" | "error";
  category: "Asset" | "User" | "Maintenance" | "Audit" | "Allocation";
}
