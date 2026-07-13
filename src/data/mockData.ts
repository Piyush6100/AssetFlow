import {
  Asset,
  Department,
  Employee,
  Booking,
  MaintenanceTicket,
  AuditRecord,
  ActivityLog,
} from "../types";
export const DEPARTMENTS: Department[] = [
  {
    id: "dept-eng",
    name: "Engineering",
    manager: "Sarah Jenkins",
    code: "ENG-01",
    employeesCount: 42,
    budget: 350000,
    parentDeptId: null,
  },
  {
    id: "dept-des",
    name: "Product & Design",
    manager: "Elena Rostova",
    code: "DES-02",
    employeesCount: 18,
    budget: 150000,
    parentDeptId: null,
  },
  {
    id: "dept-ops",
    name: "Operations & Logistics",
    manager: "Lucas Vance",
    code: "OPS-03",
    employeesCount: 25,
    budget: 280000,
    parentDeptId: null,
  },
  {
    id: "dept-fin",
    name: "Finance & Admin",
    manager: "Liam Murphy",
    code: "FIN-04",
    employeesCount: 12,
    budget: 95000,
    parentDeptId: null,
  },
  {
    id: "dept-sal",
    name: "Sales & Marketing",
    manager: "Aisha Al-Jamil",
    code: "SAL-05",
    employeesCount: 30,
    budget: 180000,
    parentDeptId: null,
  },
];
export const EMPLOYEES: Employee[] = [
  {
    id: "emp-01",
    name: "Sarah Jenkins",
    email: "sarah.j@assetflow.com",
    role: "VP of Engineering",
    department: "Engineering",
    status: "Active",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    assetsCount: 2,
  },
  {
    id: "emp-02",
    name: "Elena Rostova",
    email: "elena.r@assetflow.com",
    role: "Design Lead",
    department: "Product & Design",
    status: "Active",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
    assetsCount: 2,
  },
  {
    id: "emp-03",
    name: "Lucas Vance",
    email: "lucas.v@assetflow.com",
    role: "Director of Operations",
    department: "Operations & Logistics",
    status: "Active",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    assetsCount: 3,
  },
  {
    id: "emp-04",
    name: "Liam Murphy",
    email: "liam.m@assetflow.com",
    role: "Finance Director",
    department: "Finance & Admin",
    status: "Active",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    assetsCount: 1,
  },
  {
    id: "emp-05",
    name: "Aisha Al-Jamil",
    email: "aisha.a@assetflow.com",
    role: "Global Sales Head",
    department: "Sales & Marketing",
    status: "Active",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80",
    assetsCount: 1,
  },
  {
    id: "emp-06",
    name: "Marcus Stone",
    email: "marcus.s@assetflow.com",
    role: "Senior Dev",
    department: "Engineering",
    status: "Active",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80",
    assetsCount: 1,
  },
  {
    id: "emp-07",
    name: "David Chen",
    email: "david.c@assetflow.com",
    role: "Logistics Coordinator",
    department: "Operations & Logistics",
    status: "On Leave",
    avatar:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80",
    assetsCount: 0,
  },
];
export const CATEGORIES = [
  "IT & Computing Equipment",
  "Office Furniture & Design",
  "Facilities & Server Hardware",
  "Media & AV Equipment",
  "HQ Fleet Vehicles",
  "Lab & Diagnostic Gear",
];
export const LOCATIONS = [
  "San Francisco HQ (Building A)",
  "New York Office (Floor 24)",
  "London Hub (Shoreditch)",
  "Tokyo Facility (Lab 3)",
  "Operations Warehouse (Oakland)",
];
export const TECHNICIANS = [
  "Bill Henderson (Senior IT Support)",
  "Amara Okafor (Hardware Technician)",
  "Carlos Mendez (Facilities Lead)",
  "Yuki Sato (Logistics Engineer)",
];
export const INITIAL_ASSETS: Asset[] = [
  {
    id: "AF-001",
    name: 'MacBook Pro 16" (M3 Max, 64GB)',
    category: "IT & Computing Equipment",
    status: "Allocated",
    serialNumber: "C02F95K5MD6R",
    holder: "Sarah Jenkins",
    department: "Engineering",
    location: "San Francisco HQ (Building A)",
    value: 4500,
    purchaseDate: "2025-10-15",
    warrantyExpiry: "2028-10-15",
    condition: "Excellent",
    qrCodeUrl:
      "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=AssetFlow-AF-001",
    imageUrl:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=300&q=80",
    notes:
      "Assigned as primary development workstation. Enrolled in Apple Business Manager.",
    specs: [
      { label: "Processor", value: "Apple M3 Max (16-core)" },
      { label: "Memory", value: "64GB Unified RAM" },
      { label: "Storage", value: "2TB NVMe SSD" },
      { label: "OS", value: "macOS Sequoia" },
    ],
    history: [
      {
        id: "h-1",
        type: "Allocation",
        title: "Asset Deployed",
        user: "Lucas Vance",
        date: "2025-10-18",
        description: "Successfully assigned and dispatched to Sarah Jenkins.",
      },
      {
        id: "h-2",
        type: "Audit",
        title: "Compliance Check",
        user: "Internal Auditor",
        date: "2026-03-10",
        description: "Verified physical presence and MDM software compliance.",
      },
    ],
  },
  {
    id: "AF-002",
    name: "Precision Workstation Pro 7960",
    category: "IT & Computing Equipment",
    status: "Allocated",
    serialNumber: "DELL-59812-X",
    holder: "Elena Rostova",
    department: "Product & Design",
    location: "San Francisco HQ (Building A)",
    value: 7800,
    purchaseDate: "2025-11-01",
    warrantyExpiry: "2028-11-01",
    condition: "Excellent",
    qrCodeUrl:
      "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=AssetFlow-AF-002",
    imageUrl:
      "https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=300&q=80",
    notes:
      "Equipped with NVIDIA RTX 6000 Ada GPU for high-fidelity rendering and generative AI modeling.",
    specs: [
      { label: "CPU", value: "Intel Xeon W-2495X (24 Cores)" },
      { label: "GPU", value: "NVIDIA RTX 6000 Ada (48GB GDDR6)" },
      { label: "Memory", value: "128GB DDR5 ECC" },
      { label: "Storage", value: "4TB NVMe SSD Raid 1" },
    ],
    history: [
      {
        id: "h-3",
        type: "Allocation",
        title: "Deployment",
        user: "Lucas Vance",
        date: "2025-11-05",
        description: "Delivered to Product Design Studio.",
      },
      {
        id: "h-4",
        type: "Maintenance",
        title: "Memory Expansion",
        user: "Amara Okafor",
        date: "2026-02-14",
        description: "Upgraded RAM from 64GB to 128GB ECC.",
      },
    ],
  },
  {
    id: "AF-003",
    name: "Herman Miller Aeron Chair (Onyx)",
    category: "Office Furniture & Design",
    status: "Allocated",
    serialNumber: "HM-AERON-9981",
    holder: "Marcus Stone",
    department: "Engineering",
    location: "New York Office (Floor 24)",
    value: 1650,
    purchaseDate: "2025-06-12",
    warrantyExpiry: "2037-06-12",
    condition: "Good",
    qrCodeUrl:
      "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=AssetFlow-AF-003",
    imageUrl:
      "https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?auto=format&fit=crop&w=300&q=80",
    notes:
      "Ergonomic chair with PostureFit SL, tilt limiter, and fully adjustable armrests.",
    specs: [
      { label: "Size", value: "Size B (Medium)" },
      { label: "Material", value: "8Z Pellicle Mesh" },
      { label: "Base", value: "Onyx Ultra Matte" },
    ],
    history: [
      {
        id: "h-5",
        type: "Allocation",
        title: "Assigned",
        user: "Lucas Vance",
        date: "2025-06-15",
        description: "Allocated to Marcus Stone for remote/desk setup.",
      },
    ],
  },
  {
    id: "AF-004",
    name: "DJI Mavic 3 Enterprise Drone Thermal",
    category: "Media & AV Equipment",
    status: "Available",
    serialNumber: "DJI-M3E-882194",
    holder: null,
    department: null,
    location: "Operations Warehouse (Oakland)",
    value: 6200,
    purchaseDate: "2026-01-20",
    warrantyExpiry: "2028-01-20",
    condition: "Excellent",
    qrCodeUrl:
      "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=AssetFlow-AF-004",
    imageUrl:
      "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=300&q=80",
    notes:
      "Thermal imaging drone used for facilities assessment, rooftop surveys, and asset auditing.",
    specs: [
      { label: "Thermal Sensor", value: "640 × 512 px @ 30Hz" },
      { label: "Optical Zoom", value: "56× Hybrid Zoom" },
      { label: "Flight Time", value: "45 Minutes" },
    ],
    history: [
      {
        id: "h-6",
        type: "Audit",
        title: "Safety Inspection",
        user: "Carlos Mendez",
        date: "2026-05-18",
        description: "Full diagnostics passed; blades and gimbal checked.",
      },
    ],
  },
  {
    id: "AF-005",
    name: "Tesla Model 3 Long Range (HQ Fleet)",
    category: "HQ Fleet Vehicles",
    status: "Overdue",
    serialNumber: "5YJ3E1EA5LF12345",
    holder: "Lucas Vance",
    department: "Operations & Logistics",
    location: "San Francisco HQ (Building A)",
    value: 48000,
    purchaseDate: "2024-08-10",
    warrantyExpiry: "2028-08-10",
    condition: "Good",
    qrCodeUrl:
      "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=AssetFlow-AF-005",
    imageUrl:
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=300&q=80",
    notes:
      "Company vehicle assigned for local corporate transport and client transfers. Expected back 3 days ago.",
    specs: [
      { label: "Range", value: "341 miles (EPA)" },
      { label: "Drive", value: "Dual Motor AWD" },
      { label: "Autopilot", value: "Full Self-Driving Included" },
    ],
    history: [
      {
        id: "h-7",
        type: "Allocation",
        title: "Fleet Dispatch",
        user: "David Chen",
        date: "2026-07-01",
        description: "Checked out by Lucas Vance for regional audit tour.",
      },
    ],
  },
  {
    id: "AF-006",
    name: "HQ Mainframe Server Rack C-4",
    category: "Facilities & Server Hardware",
    status: "Maintenance",
    serialNumber: "SR-APC-C4-102",
    holder: null,
    department: "Engineering",
    location: "San Francisco HQ (Building A)",
    value: 125000,
    purchaseDate: "2024-03-12",
    warrantyExpiry: "2029-03-12",
    condition: "Fair",
    qrCodeUrl:
      "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=AssetFlow-AF-006",
    imageUrl:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=300&q=80",
    notes:
      "Main rack containing central virtualized hypervisors and LDAP servers. Currently experiencing high cooling loads.",
    specs: [
      { label: "Form Factor", value: "42U Enclosure" },
      { label: "Power Supply", value: "Triple Redundant UPS" },
      { label: "Hypervisors", value: "4x Dell PowerEdge R760" },
    ],
    history: [
      {
        id: "h-8",
        type: "Maintenance",
        title: "Cooling Alarm",
        user: "Carlos Mendez",
        date: "2026-07-10",
        description: "Raised urgent alert due to backup ventilation failure.",
      },
    ],
  },
  {
    id: "AF-007",
    name: "Sony FX6 Cinema Camera Bundle",
    category: "Media & AV Equipment",
    status: "Allocated",
    serialNumber: "SONY-FX6-204195",
    holder: "Elena Rostova",
    department: "Product & Design",
    location: "New York Office (Floor 24)",
    value: 8500,
    purchaseDate: "2025-05-18",
    warrantyExpiry: "2027-05-18",
    condition: "Excellent",
    qrCodeUrl:
      "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=AssetFlow-AF-007",
    imageUrl:
      "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?auto=format&fit=crop&w=300&q=80",
    notes:
      "Used by the product marketing division for commercial shoots and tutorials.",
    specs: [
      { label: "Sensor", value: "4K Full-Frame Exmor R CMOS" },
      { label: "ISO", value: "Dual Base ISO (800 / 12800)" },
      { label: "Lenses", value: "24-70mm f/2.8 G-Master Included" },
    ],
    history: [
      {
        id: "h-9",
        type: "Allocation",
        title: "Handover",
        user: "Liam Murphy",
        date: "2025-05-20",
        description:
          "Assigned to the AV Media Room under Elena Rostova's authority.",
      },
    ],
  },
  {
    id: "AF-008",
    name: "Fluke 87V Industrial Multimeter",
    category: "Lab & Diagnostic Gear",
    status: "Available",
    serialNumber: "FLUKE-87V-1029",
    holder: null,
    department: null,
    location: "Tokyo Facility (Lab 3)",
    value: 650,
    purchaseDate: "2025-01-05",
    warrantyExpiry: "2030-01-05",
    condition: "Good",
    qrCodeUrl:
      "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=AssetFlow-AF-008",
    imageUrl:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=300&q=80",
    notes:
      "High accuracy industrial meter used for power supply audits and rack calibration.",
    specs: [
      { label: "Safety Rating", value: "CAT III 1000V, CAT IV 600V" },
      { label: "Display", value: "6000 Counts Resolution" },
    ],
    history: [
      {
        id: "h-10",
        type: "Audit",
        title: "Annual Calibration",
        user: "Yuki Sato",
        date: "2026-01-04",
        description:
          "Passed standard calibration check. certified till Jan 2027.",
      },
    ],
  },
];
export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: "B-201",
    assetId: "AF-004",
    assetName: "DJI Mavic 3 Enterprise Drone Thermal",
    employeeId: "emp-03",
    employeeName: "Lucas Vance",
    startDate: "2026-07-14",
    endDate: "2026-07-16",
    notes:
      "Scheduled rooftop and HVAC assessment at Oakland Logistics Warehouse.",
    status: "Approved",
  },
  {
    id: "B-202",
    assetId: "AF-008",
    assetName: "Fluke 87V Industrial Multimeter",
    employeeId: "emp-01",
    employeeName: "Sarah Jenkins",
    startDate: "2026-07-18",
    endDate: "2026-07-19",
    notes: "Required for calibration of secondary server UPS batteries.",
    status: "Pending",
  },
  {
    id: "B-203",
    assetId: "AF-007",
    assetName: "Sony FX6 Cinema Camera Bundle",
    employeeId: "emp-02",
    employeeName: "Elena Rostova",
    startDate: "2026-07-10",
    endDate: "2026-07-12",
    notes: "Studio product photoshoot for the upcoming version launch.",
    status: "Completed",
  },
];
export const INITIAL_MAINTENANCE: MaintenanceTicket[] = [
  {
    id: "MNT-901",
    assetId: "AF-006",
    assetName: "HQ Mainframe Server Rack C-4",
    type: "Corrective",
    description:
      "Server rack cooling fans vibrating heavily, forcing fallback system operation and rising ambient temperatures to 28C.",
    status: "In Progress",
    priority: "Critical",
    technician: "Carlos Mendez (Facilities Lead)",
    progress: 60,
    createdAt: "2026-07-10",
    checklist: [
      {
        id: "c-1",
        text: "Shut down backup non-critical clusters",
        checked: true,
      },
      {
        id: "c-2",
        text: "Replace faulty 120mm dual-ball bearing fan module",
        checked: true,
      },
      { id: "c-3", text: "Clean dust filters and front grill", checked: false },
      { id: "c-4", text: "Verify temperature returns to <21C", checked: false },
    ],
    comments: [
      {
        id: "com-1",
        user: "Carlos Mendez",
        avatar:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
        text: "The primary blower fan is completely locked up. Replacing with spare module APC-892.",
        timestamp: "2026-07-10 14:32",
      },
      {
        id: "com-2",
        user: "Sarah Jenkins",
        avatar:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
        text: "Please expedite, local virtual machine latencies are increasing slightly as cores throttle down.",
        timestamp: "2026-07-11 09:15",
      },
    ],
    timeline: [
      {
        title: "Ticket Created",
        date: "2026-07-10 08:30",
        user: "System Monitor",
      },
      {
        title: "Approved & Assigned",
        date: "2026-07-10 10:00",
        user: "Lucas Vance",
      },
      {
        title: "Work Commenced",
        date: "2026-07-10 14:00",
        user: "Carlos Mendez",
      },
    ],
  },
  {
    id: "MNT-902",
    assetId: "AF-005",
    assetName: "Tesla Model 3 Long Range (HQ Fleet)",
    type: "Preventative",
    description:
      "Scheduled 30,000-mile comprehensive inspection, wheel alignment, brake caliper cleaning, and air filter replacements.",
    status: "Pending",
    priority: "Medium",
    technician: "Yuki Sato (Logistics Engineer)",
    progress: 0,
    createdAt: "2026-07-11",
    checklist: [
      {
        id: "c-5",
        text: "Conduct tire rotation and pressure audit",
        checked: false,
      },
      {
        id: "c-6",
        text: "Replace HEPA cabin active charcoal filters",
        checked: false,
      },
      {
        id: "c-7",
        text: "Verify high-voltage safety interlocks",
        checked: false,
      },
    ],
    comments: [],
    timeline: [
      {
        title: "Ticket Auto-Generated via Predictive ML",
        date: "2026-07-11 00:05",
        user: "AssetFlow Predictive ML",
      },
    ],
  },
];
export const INITIAL_AUDITS: AuditRecord[] = [
  {
    id: "AUD-801",
    title: "Q3 IT & Server Infrastructure Audit",
    status: "In Progress",
    auditor: "Liam Murphy",
    scheduledDate: "2026-07-01",
    completedDate: null,
    discrepancyCount: 1,
    progress: 66,
    checklist: [
      {
        id: "ac-1",
        assetId: "AF-001",
        assetName: 'MacBook Pro 16"',
        assignedAuditor: "Liam Murphy",
        verified: true,
        notes: "Inspected at SF HQ Desk 12. MDM logs clean.",
      },
      {
        id: "ac-2",
        assetId: "AF-002",
        assetName: "Precision Workstation Pro 7960",
        assignedAuditor: "Liam Murphy",
        verified: true,
        notes: "Rendering node checked in Design lab. Pass.",
      },
      {
        id: "ac-3",
        assetId: "AF-006",
        assetName: "HQ Mainframe Server Rack C-4",
        assignedAuditor: "Carlos Mendez",
        verified: false,
        notes:
          "Temperature limits breached due to active blower failure. Raised ticket MNT-901.",
      },
    ],
  },
  {
    id: "AUD-802",
    title: "Annual Logistics & Fleet Audit",
    status: "Completed",
    auditor: "Elena Rostova",
    scheduledDate: "2026-05-10",
    completedDate: "2026-05-12",
    discrepancyCount: 0,
    progress: 100,
    checklist: [
      {
        id: "ac-4",
        assetId: "AF-005",
        assetName: "Tesla Model 3 Long Range (HQ Fleet)",
        assignedAuditor: "Elena Rostova",
        verified: true,
        notes:
          "Vehicle logged, physical inspection of cabin and battery state passed.",
      },
    ],
  },
];
export const INITIAL_LOGS: ActivityLog[] = [
  {
    id: "log-1",
    user: "Lucas Vance",
    role: "Director of Operations",
    action: "Asset Allocation Approved",
    details: "Approved allocation of MacBook Pro AF-001 to Sarah Jenkins.",
    timestamp: "2026-07-12 18:22",
    status: "success",
    category: "Allocation",
  },
  {
    id: "log-2",
    user: "Carlos Mendez",
    role: "Facilities Lead",
    action: "Maintenance Commenced",
    details: "Started replacement of rack blower on Server Rack C-4 (MNT-901).",
    timestamp: "2026-07-12 14:15",
    status: "warning",
    category: "Maintenance",
  },
  {
    id: "log-3",
    user: "Liam Murphy",
    role: "Finance Director",
    action: "Audit Item Marked",
    details:
      "Flagged discrepancy on Server Rack C-4 during infrastructural review.",
    timestamp: "2026-07-12 11:40",
    status: "error",
    category: "Audit",
  },
  {
    id: "log-4",
    user: "Sarah Jenkins",
    role: "VP of Engineering",
    action: "New Booking Created",
    details:
      "Requested reservation for Fluke Industrial Multimeter (AF-008) on July 18.",
    timestamp: "2026-07-12 09:30",
    status: "info",
    category: "Asset",
  },
];
