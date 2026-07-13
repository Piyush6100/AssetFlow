import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  AreaChart,
  Area,
  CartesianGrid,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Activity,
  CheckCircle2,
  AlertOctagon,
  Wrench,
  Clock,
  Briefcase,
  Users,
  PlusCircle,
  FilePlus,
  BookOpen,
  CalendarDays,
  WrenchIcon,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
/* Robust high-contrast static color styles for light and dark modes */ const colorMap: Record<
  string,
  { bg: string; text: string; ring: string; textHover: string }
> = {
  blue: {
    bg: "bg-blue-500/10 dark:bg-blue-500/20",
    text: "text-primary",
    ring: "ring-blue-500/25",
    textHover: "group-hover:text-blue-700 dark:group-hover:text-blue-300",
  },
  emerald: {
    bg: "bg-emerald-500/10 dark:bg-emerald-500/20",
    text: "text-emerald-600 dark:text-emerald-400",
    ring: "ring-emerald-500/25",
    textHover: "group-hover:text-emerald-700 dark:group-hover:text-emerald-300",
  },
  orange: {
    bg: "bg-orange-500/10 dark:bg-orange-500/20",
    text: "text-orange-600 dark:text-orange-400",
    ring: "ring-orange-500/25",
    textHover: "group-hover:text-orange-700 dark:group-hover:text-orange-300",
  },
  indigo: {
    bg: "bg-indigo-500/10 dark:bg-indigo-500/20",
    text: "text-indigo-600 dark:text-indigo-400",
    ring: "ring-indigo-500/25",
    textHover: "group-hover:text-indigo-700 dark:group-hover:text-indigo-300",
  },
  red: {
    bg: "bg-red-500/10 dark:bg-red-500/20",
    text: "text-red-600 dark:text-red-400",
    ring: "ring-red-500/25",
    textHover: "group-hover:text-red-700 dark:group-hover:text-red-300",
  },
};
const iconColors: Record<string, string> = {
  blue: "text-primary",
  emerald: "text-emerald-600 dark:text-emerald-400",
  indigo: "text-indigo-600 dark:text-indigo-400",
  orange: "text-orange-600 dark:text-orange-400",
  red: "text-red-600 dark:text-red-400",
};
export const DashboardView: React.FC = () => {
  const {
    assets,
    maintenance,
    bookings,
    activityLogs,
    employees,
    departments,
    registerAsset,
    allocateAsset,
    createBooking,
    createMaintenanceTicket,
    createAudit,
    setActiveView,
  } = useApp();
  /* Quick Action Modal States */ const [modalType, setModalType] = useState<
    "register" | "allocate" | "book" | "maintenance" | "audit" | null
  >(null);
  /* Form Fields */ const [regName, setRegName] = useState("");
  const [regCategory, setRegCategory] = useState("IT & Computing Equipment");
  const [regValue, setRegValue] = useState("");
  const [regLocation, setRegLocation] = useState(
    "San Francisco HQ (Building A)",
  );
  const [regCondition, setRegCondition] = useState<
    "Excellent" | "Good" | "Fair" | "Poor"
  >("Excellent");
  const [allocAssetId, setAllocAssetId] = useState("");
  const [allocEmpId, setAllocEmpId] = useState("");
  const [allocLocation, setAllocLocation] = useState(
    "San Francisco HQ (Building A)",
  );
  const [bookAssetId, setBookAssetId] = useState("");
  const [bookEmpId, setBookEmpId] = useState("");
  const [bookStart, setBookStart] = useState("");
  const [bookEnd, setBookEnd] = useState("");
  const [bookNotes, setBookNotes] = useState("");
  const [maintAssetId, setMaintAssetId] = useState("");
  const [maintType, setMaintType] = useState<
    "Preventative" | "Corrective" | "Calibration"
  >("Preventative");
  const [maintDesc, setMaintDesc] = useState("");
  const [maintPriority, setMaintPriority] = useState<
    "Low" | "Medium" | "High" | "Critical"
  >("Medium");
  const [maintTech, setMaintTech] = useState(
    "Bill Henderson (Senior IT Support)",
  );
  const [auditTitle, setAuditTitle] = useState("");
  const [auditAuditor, setAuditAuditor] = useState("");
  const [auditAssetIds, setAuditAssetIds] = useState<string[]>([]);
  /* Compute stats */ const totalCount = assets.length;
  const availableCount = assets.filter((a) => a.status === "Available").length;
  const allocatedCount = assets.filter((a) => a.status === "Allocated").length;
  const maintenanceCount = assets.filter(
    (a) => a.status === "Maintenance" || a.status === "Overdue",
  ).length;
  const activeBookingsCount = bookings.filter(
    (b) => b.status === "Approved" || b.status === "Active",
  ).length;
  const activeMaintToday = maintenance.filter(
    (m) => m.status !== "Completed" && m.status !== "Rejected",
  ).length;
  const totalValue = assets.reduce((sum, a) => sum + a.value, 0);
  /* Prep Chart Data: 1. Asset status Pie Data */ const statusData = [
    { name: "Available", value: availableCount, color: "#10B981" },
    { name: "Allocated", value: allocatedCount, color: "#2563EB" },
    {
      name: "In Repair",
      value: assets.filter((a) => a.status === "Maintenance").length,
      color: "#F97316",
    },
    {
      name: "Overdue",
      value: assets.filter((a) => a.status === "Overdue").length,
      color: "#EF4444",
    },
  ];
  /* 2. Department Allocation Bar Data */ const deptData = departments.map(
    (d) => {
      const assignedAssets = assets.filter((a) => a.department === d.name);
      return {
        name: d.name.split("")[0],
        /* abbreviation */ assets: assignedAssets.length,
        value: Math.round(
          assignedAssets.reduce((sum, a) => sum + a.value, 0) / 1000,
        ) /* in $K */,
      };
    },
  );
  /* 3. Asset utilization Trend */ const utilizationTrend = [
    { month: "Jan", rate: 76 },
    { month: "Feb", rate: 82 },
    { month: "Mar", rate: 85 },
    { month: "Apr", rate: 84 },
    { month: "May", rate: 89 },
    { month: "Jun", rate: 91 },
    { month: "Jul", rate: Math.round((allocatedCount / totalCount) * 100) },
  ];
  /* 4. Monthly maintenance volume */ const maintenanceTrend = [
    { month: "Jan", corrective: 4, preventative: 12 },
    { month: "Feb", corrective: 2, preventative: 14 },
    { month: "Mar", corrective: 6, preventative: 10 },
    { month: "Apr", corrective: 3, preventative: 16 },
    { month: "May", corrective: 5, preventative: 15 },
    { month: "Jun", corrective: 8, preventative: 11 },
    {
      month: "Jul",
      corrective: activeMaintToday,
      preventative: maintenance.filter((m) => m.type === "Preventative").length,
    },
  ];
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerAsset({
      name: regName,
      category: regCategory,
      value: Number(regValue) || 1200,
      holder: null,
      department: null,
      location: regLocation,
      condition: regCondition,
      imageUrl:
        "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=300&q=80",
      notes: "Newly enrolled via master quick register console.",
    });
    setRegName("");
    setRegValue("");
    setModalType(null);
  };
  const handleAllocateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allocAssetId || !allocEmpId) return;
    allocateAsset(allocAssetId, allocEmpId, null, allocLocation);
    setModalType(null);
  };
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookAssetId || !bookEmpId || !bookStart) return;
    const asset = assets.find((a) => a.id === bookAssetId);
    const emp = employees.find((em) => em.id === bookEmpId);
    if (!asset || !emp) return;
    createBooking({
      assetId: bookAssetId,
      assetName: asset.name,
      employeeId: bookEmpId,
      employeeName: emp.name,
      startDate: bookStart,
      endDate: bookEnd || bookStart,
      notes: bookNotes,
    });
    setBookNotes("");
    setModalType(null);
  };
  const handleMaintenanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!maintAssetId || !maintDesc) return;
    const asset = assets.find((a) => a.id === maintAssetId);
    if (!asset) return;
    createMaintenanceTicket({
      assetId: maintAssetId,
      assetName: asset.name,
      type: maintType,
      description: maintDesc,
      priority: maintPriority,
      technician: maintTech,
    });
    setMaintDesc("");
    setModalType(null);
  };
  const handleAuditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!auditTitle || !auditAuditor || auditAssetIds.length === 0) return;
    createAudit(auditTitle, auditAuditor, auditAssetIds);
    setAuditTitle("");
    setAuditAssetIds([]);
    setModalType(null);
  };
  return (
    <div
      id="dashboard-view-container"
      className="p-6 space-y-7 min-h-screen text-text-primary"
    >
      {" "}
      {/* Upper Welcome Banner */}{" "}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {" "}
        <div>
          {" "}
          <h1 className="text-2xl font-black tracking-tight text-text-primary flex items-center gap-2">
            {" "}
            Enterprise Command Center{" "}
            <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 dark:bg-emerald-500/20 px-2 py-0.5 rounded-full border border-emerald-500/20">
              ISO Certified
            </span>{" "}
          </h1>{" "}
          <p className="text-xs text-text-muted mt-0.5">
            Real-time resource logs, asset utilization ratios, and predictive
            failure forecasts.
          </p>{" "}
        </div>{" "}
        <div className="flex items-center gap-2 bg-card border border-border/80 px-3.5 py-1.5 rounded-2xl shadow-xs">
          {" "}
          <Activity className="w-4 h-4 text-primary animate-pulse" />{" "}
          <span className="text-xs font-semibold text-text-secondary">
            Live MDM Sync:
          </span>{" "}
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
            100% Operational
          </span>{" "}
        </div>{" "}
      </div>{" "}
      {/* KPI Card Grid (Animated metrics) */}{" "}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {" "}
        {[
          {
            title: "Active Inventory Pool",
            count: totalCount,
            subtitle: "Total registered equipment",
            val: `$${totalValue.toLocaleString()}`,
            trend: "+4.1% MoM",
            up: true,
            icon: Briefcase,
            color: "blue",
            view: "asset-directory",
          },
          {
            title: "Allocated Equipment",
            count: allocatedCount,
            subtitle: "Assigned to employees",
            val: `${Math.round((allocatedCount / totalCount) * 100)}% Utilization`,
            trend: "+12.4% MoM",
            up: true,
            icon: CheckCircle2,
            color: "emerald",
            view: "asset-directory",
          },
          {
            title: "Active Maintenance Today",
            count: activeMaintToday,
            subtitle: "Scheduled diagnostic tracks",
            val: "2 pending",
            trend: "-5% lower cost",
            up: false,
            icon: Wrench,
            color: "orange",
            view: "maintenance",
          },
          {
            title: "Critical Pending Bookings",
            count: activeBookingsCount,
            subtitle: "Validated reservation requests",
            val: "Approved status",
            trend: "+24% demand",
            up: true,
            icon: Clock,
            color: "indigo",
            view: "bookings",
          },
        ].map((k, idx) => {
          const colors = colorMap[k.color] || colorMap.blue;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.06,
                ease: "easeOut",
              }}
              whileHover={{ y: -4, scale: 1.015 }}
              onClick={() => setActiveView(k.view)}
              className="group rounded-2xl border border-border bg-card/60 backdrop-blur-md p-4.5 shadow-sm hover:shadow-md hover:border-border transition-all duration-300 cursor-pointer"
            >
              {" "}
              <div className="flex items-center justify-between">
                {" "}
                <div className="flex items-center gap-2.5">
                  {" "}
                  <div
                    className={`p-2 rounded-xl transition-colors duration-300 ${colors.bg} ${colors.text}`}
                  >
                    {" "}
                    <k.icon className="w-4.5 h-4.5" />{" "}
                  </div>{" "}
                  <span className="text-xs font-bold text-text-muted uppercase tracking-tight">
                    {k.title}
                  </span>{" "}
                </div>{" "}
                <span
                  className={`text-[10px] font-extrabold flex items-center gap-0.5 ${k.up ? "text-emerald-500" : "text-orange-500"}`}
                >
                  {" "}
                  {k.up ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}{" "}
                  {k.trend}{" "}
                </span>{" "}
              </div>{" "}
              <div className="mt-4 flex items-baseline justify-between">
                {" "}
                <div>
                  {" "}
                  <span className="text-3xl font-black text-text-primary tracking-tight block">
                    {" "}
                    {k.count}{" "}
                  </span>{" "}
                  <span className="text-[11px] text-text-muted font-medium block mt-0.5">
                    {" "}
                    {k.subtitle}{" "}
                  </span>{" "}
                </div>{" "}
                <div className="text-right">
                  {" "}
                  <span className="text-xs font-extrabold text-text-primary">
                    {" "}
                    {k.val}{" "}
                  </span>{" "}
                  <span className="text-[9px] text-text-muted block mt-0.5">
                    Valuation/Ratio
                  </span>{" "}
                </div>{" "}
              </div>{" "}
            </motion.div>
          );
        })}{" "}
      </div>{" "}
      {/* Quick Action Dock */}{" "}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.25 }}
        className="p-4 rounded-2xl bg-card border border-border/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        {" "}
        <div className="flex items-center gap-2.5">
          {" "}
          <div className="w-8.5 h-8.5 rounded-lg bg-primary/15 flex items-center justify-center text-primary">
            {" "}
            <Sparkles className="w-4.5 h-4.5 animate-spin duration-3000" />{" "}
          </div>{" "}
          <div>
            {" "}
            <h4 className="text-xs font-extrabold text-text-primary">
              Interactive Dispatch Panel
            </h4>{" "}
            <p className="text-[10px] text-text-muted">
              Deploy resources, schedule services, or initiate safety audits
              instantly.
            </p>{" "}
          </div>{" "}
        </div>{" "}
        <div className="flex flex-wrap gap-2">
          {" "}
          {[
            {
              label: "Register Asset",
              type: "register",
              icon: PlusCircle,
              color: "blue",
            },
            {
              label: "Allocate Asset",
              type: "allocate",
              icon: FilePlus,
              color: "emerald",
            },
            {
              label: "Book Resource",
              type: "book",
              icon: BookOpen,
              color: "indigo",
            },
            {
              label: "Raise Maintenance",
              type: "maintenance",
              icon: WrenchIcon,
              color: "orange",
            },
            {
              label: "Create Audit",
              type: "audit",
              icon: CalendarDays,
              color: "red",
            },
          ].map((act, idx) => {
            const textClass = iconColors[act.color] || "text-primary";
            return (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setModalType(act.type as any)}
                className="py-1.5 px-3 bg-background hover:bg-surface-secondary border border-border/80 hover:border-border text-text-secondary rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs transition-all"
              >
                {" "}
                <act.icon className={`w-3.5 h-3.5 ${textClass}`} />{" "}
                <span>{act.label}</span>{" "}
              </motion.button>
            );
          })}{" "}
        </div>{" "}
      </motion.div>{" "}
      {/* Main Grid: Charts & Timelines */}{" "}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {" "}
        {/* Chart 1: Status Doughnut Chart & Utilization Trend */}{" "}
        <div className="lg:col-span-4 bg-card border border-border/80 rounded-2xl p-5 shadow-sm space-y-6">
          {" "}
          <div>
            {" "}
            <h3 className="text-sm font-bold text-text-primary">
              Equipment Allocation Split
            </h3>{" "}
            <p className="text-[10px] text-text-muted mt-0.5">
              Asset status percentages in the global inventory.
            </p>{" "}
          </div>{" "}
          <div className="h-52 flex items-center justify-center relative">
            {" "}
            <ResponsiveContainer width="100%" height="100%">
              {" "}
              <PieChart>
                {" "}
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {" "}
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}{" "}
                </Pie>{" "}
                <Tooltip
                  formatter={(value) => [`${value} items`, "Status"]}
                />{" "}
              </PieChart>{" "}
            </ResponsiveContainer>{" "}
            <div className="absolute text-center flex flex-col items-center">
              {" "}
              <span className="text-2xl font-black text-text-primary leading-none">
                {totalCount}
              </span>{" "}
              <span className="text-[9px] text-text-muted font-bold uppercase mt-1">
                Assets
              </span>{" "}
            </div>{" "}
          </div>{" "}
          {/* Custom Legends */}{" "}
          <div className="grid grid-cols-2 gap-3.5 pt-2 border-t border-border">
            {" "}
            {statusData.map((s, idx) => (
              <div key={idx} className="flex gap-2 items-start">
                {" "}
                <div
                  className="w-2.5 h-2.5 rounded-full mt-0.5 shrink-0"
                  style={{ backgroundColor: s.color }}
                />{" "}
                <div className="flex flex-col">
                  {" "}
                  <span className="text-[11px] font-bold text-text-secondary leading-none">
                    {s.name}
                  </span>{" "}
                  <span className="text-[10px] text-text-muted mt-0.5 font-semibold">
                    {s.value} units
                  </span>{" "}
                </div>{" "}
              </div>
            ))}{" "}
          </div>{" "}
        </div>{" "}
        {/* Chart 2: Department Allocation Bar Chart */}{" "}
        <div className="lg:col-span-8 bg-card border border-border/80 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          {" "}
          <div>
            {" "}
            <h3 className="text-sm font-bold text-text-primary">
              Department Allocations & Budgets
            </h3>{" "}
            <p className="text-[10px] text-text-muted mt-0.5">
              Comparison of active asset quantities and capital value across
              operational teams.
            </p>{" "}
          </div>{" "}
          <div className="h-64 mt-4">
            {" "}
            <ResponsiveContainer width="100%" height="100%">
              {" "}
              <BarChart
                data={deptData}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                {" "}
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f1f5f9"
                />{" "}
                <XAxis
                  dataKey="name"
                  stroke="#94a3b8"
                  fontSize={10}
                  tickLine={false}
                />{" "}
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />{" "}
                <Tooltip
                  formatter={(value, name) => [
                    value,
                    name === "assets"
                      ? "Active Assets (qty)"
                      : "Asset Value ($K)",
                  ]}
                />{" "}
                <Bar
                  dataKey="assets"
                  fill="#2563EB"
                  radius={[4, 4, 0, 0]}
                  barSize={24}
                />{" "}
                <Bar
                  dataKey="value"
                  fill="#10B981"
                  radius={[4, 4, 0, 0]}
                  barSize={24}
                />{" "}
              </BarChart>{" "}
            </ResponsiveContainer>{" "}
          </div>{" "}
          <div className="flex items-center gap-4.5 pt-4 border-t border-border mt-3 text-xs text-text-muted">
            {" "}
            <div className="flex items-center gap-1.5">
              {" "}
              <div className="w-3 h-3 bg-primary rounded" />{" "}
              <span>Asset Count</span>{" "}
            </div>{" "}
            <div className="flex items-center gap-1.5">
              {" "}
              <div className="w-3 h-3 bg-emerald-500 rounded" />{" "}
              <span>Asset Value ($ Thousands)</span>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      {/* Lower Row: Maintenance Trend & Live Logs */}{" "}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {" "}
        {/* Chart 3: Monthly Maintenance volume (Line chart) */}{" "}
        <div className="lg:col-span-7 bg-card border border-border/80 rounded-2xl p-5 shadow-sm">
          {" "}
          <div>
            {" "}
            <h3 className="text-sm font-bold text-text-primary">
              Maintenance & Repair Trends
            </h3>{" "}
            <p className="text-[10px] text-text-muted mt-0.5">
              Breakdown of preventative calibrations vs reactive system repairs.
            </p>{" "}
          </div>{" "}
          <div className="h-60 mt-4">
            {" "}
            <ResponsiveContainer width="100%" height="100%">
              {" "}
              <LineChart
                data={maintenanceTrend}
                margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
              >
                {" "}
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f1f5f9"
                />{" "}
                <XAxis
                  dataKey="month"
                  stroke="#94a3b8"
                  fontSize={10}
                  tickLine={false}
                />{" "}
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />{" "}
                <Tooltip />{" "}
                <Line
                  type="monotone"
                  dataKey="corrective"
                  stroke="#F97316"
                  strokeWidth={2.5}
                  dot={{ r: 3 }}
                />{" "}
                <Line
                  type="monotone"
                  dataKey="preventative"
                  stroke="#4F46E5"
                  strokeWidth={2.5}
                  dot={{ r: 3 }}
                />{" "}
              </LineChart>{" "}
            </ResponsiveContainer>{" "}
          </div>{" "}
          <div className="flex items-center gap-4 text-xs text-text-muted pt-3 mt-1.5 border-t border-border">
            {" "}
            <div className="flex items-center gap-1.5">
              {" "}
              <div className="w-3 h-0.5 bg-[#F97316] border-t-2 border-[#F97316]" />{" "}
              <span>Reactive Repairs</span>{" "}
            </div>{" "}
            <div className="flex items-center gap-1.5">
              {" "}
              <div className="w-3 h-0.5 bg-[#4F46E5] border-t-2 border-[#4F46E5]" />{" "}
              <span>Preventative Calibration</span>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        {/* Activity Logs Timeline */}{" "}
        <div className="lg:col-span-5 bg-card border border-border/80 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          {" "}
          <div>
            {" "}
            <h3 className="text-sm font-bold text-text-primary">
              Audit & Dispatch Logs
            </h3>{" "}
            <p className="text-[10px] text-text-muted mt-0.5">
              Real-time trace logs of personnel actions and MDM changes.
            </p>{" "}
          </div>{" "}
          <div className="space-y-4 mt-5 flex-1 max-h-60 overflow-y-auto pr-1 scrollbar-thin">
            {" "}
            {activityLogs.slice(0, 4).map((log) => (
              <div key={log.id} className="relative pl-5.5 pb-1">
                {" "}
                {/* Timeline connector dot */}{" "}
                <div
                  className={`absolute left-0.5 top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-white ${log.status === "success" ? "bg-emerald-500" : log.status === "warning" ? "bg-orange-500" : log.status === "error" ? "bg-red-500" : "bg-blue-500"}`}
                />{" "}
                <div className="flex flex-col gap-0.5">
                  {" "}
                  <div className="flex items-center justify-between">
                    {" "}
                    <span className="text-xs font-bold text-text-primary">
                      {log.action}
                    </span>{" "}
                    <span className="text-[9px] text-text-muted font-medium">
                      {log.timestamp.split("")[1]}
                    </span>{" "}
                  </div>{" "}
                  <p className="text-[11px] text-text-muted leading-relaxed mt-0.5">
                    {log.details}
                  </p>{" "}
                  <span className="text-[9px] text-text-muted mt-1">
                    Logged by {log.user} ({log.role})
                  </span>{" "}
                </div>{" "}
              </div>
            ))}{" "}
          </div>{" "}
          <button
            onClick={() => setActiveView("activity-logs")}
            className="w-full py-2 bg-background hover:bg-surface-secondary border border-border hover:border-border text-xs font-bold text-text-secondary rounded-xl mt-4 cursor-pointer flex items-center justify-center gap-1 hover:shadow-xs transition-all"
          >
            {" "}
            <span>Inspect Audit Trail</span>{" "}
            <ArrowRight className="w-3.5 h-3.5" />{" "}
          </button>{" "}
        </div>{" "}
      </div>{" "}
      {/* Floating Quick Action Button */}{" "}
      <div className="fixed bottom-6 right-6 z-40 lg:hidden">
        {" "}
        <button
          onClick={() => setModalType("register")}
          className="w-12 h-12 bg-primary hover:bg-blue-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30 cursor-pointer transition-all active:scale-95"
        >
          {" "}
          <PlusCircle className="w-6 h-6" />{" "}
        </button>{" "}
      </div>{" "}
      {/* POPUP ACTION MODALS */}{" "}
      {modalType && (
        <div className="fixed inset-0 bg-background/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          {" "}
          <div className="w-full max-w-lg bg-card border border-border rounded-2xl shadow-xl overflow-hidden animate-in zoom-in-95 duration-200">
            {" "}
            <div className="px-5 py-4 border-b border-border flex items-center justify-between">
              {" "}
              <span className="text-sm font-black text-text-primary uppercase tracking-tight">
                {" "}
                {modalType === "register" && "Master Asset Registry"}{" "}
                {modalType === "allocate" && "Resource Allocation Pipeline"}{" "}
                {modalType === "book" && "Reserve Equipment Scheduling"}{" "}
                {modalType === "maintenance" &&
                  "Raise Corrective / Preventive Ticket"}{" "}
                {modalType === "audit" && "Initiate Compliance Inspection"}{" "}
              </span>{" "}
              <button
                onClick={() => setModalType(null)}
                className="text-xs text-text-muted hover:text-text-primary cursor-pointer"
              >
                Close
              </button>{" "}
            </div>{" "}
            {/* REGISTER ASSET FORM */}{" "}
            {modalType === "register" && (
              <form onSubmit={handleRegisterSubmit} className="p-5 space-y-4">
                {" "}
                <div className="space-y-1">
                  {" "}
                  <label className="text-[10.5px] font-bold text-text-muted uppercase">
                    Asset Designation / Name
                  </label>{" "}
                  <input
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="e.g. iPad Pro 12.9 (M4)"
                    className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none focus:border-blue-500"
                  />{" "}
                </div>{" "}
                <div className="grid grid-cols-2 gap-4">
                  {" "}
                  <div className="space-y-1">
                    {" "}
                    <label className="text-[10.5px] font-bold text-text-muted uppercase">
                      Resource Class
                    </label>{" "}
                    <select
                      value={regCategory}
                      onChange={(e) => setRegCategory(e.target.value)}
                      className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none focus:border-blue-500"
                    >
                      {" "}
                      {[
                        "IT & Computing Equipment",
                        "Office Furniture & Design",
                        "Facilities & Server Hardware",
                        "Media & AV Equipment",
                        "HQ Fleet Vehicles",
                        "Lab & Diagnostic Gear",
                      ].map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}{" "}
                    </select>{" "}
                  </div>{" "}
                  <div className="space-y-1">
                    {" "}
                    <label className="text-[10.5px] font-bold text-text-muted uppercase">
                      Acquisition Value (USD)
                    </label>{" "}
                    <input
                      type="number"
                      required
                      value={regValue}
                      onChange={(e) => setRegValue(e.target.value)}
                      placeholder="e.g. 1500"
                      className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none focus:border-blue-500"
                    />{" "}
                  </div>{" "}
                </div>{" "}
                <div className="grid grid-cols-2 gap-4">
                  {" "}
                  <div className="space-y-1">
                    {" "}
                    <label className="text-[10.5px] font-bold text-text-muted uppercase">
                      Target Facility
                    </label>{" "}
                    <select
                      value={regLocation}
                      onChange={(e) => setRegLocation(e.target.value)}
                      className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none"
                    >
                      {" "}
                      {[
                        "San Francisco HQ (Building A)",
                        "New York Office (Floor 24)",
                        "London Hub (Shoreditch)",
                        "Tokyo Facility (Lab 3)",
                        "Operations Warehouse (Oakland)",
                      ].map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}{" "}
                    </select>{" "}
                  </div>{" "}
                  <div className="space-y-1">
                    {" "}
                    <label className="text-[10.5px] font-bold text-text-muted uppercase">
                      Certified Condition
                    </label>{" "}
                    <select
                      value={regCondition}
                      onChange={(e) => setRegCondition(e.target.value as any)}
                      className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none"
                    >
                      {" "}
                      {["Excellent", "Good", "Fair", "Poor"].map((con) => (
                        <option key={con} value={con}>
                          {con}
                        </option>
                      ))}{" "}
                    </select>{" "}
                  </div>{" "}
                </div>{" "}
                <button
                  type="submit"
                  className="w-full py-2.5 bg-primary hover:bg-blue-500 text-white font-bold rounded-xl text-xs mt-3 cursor-pointer"
                >
                  Finalize Catalog Enrollment
                </button>{" "}
              </form>
            )}{" "}
            {/* ALLOCATE ASSET FORM */}{" "}
            {modalType === "allocate" && (
              <form onSubmit={handleAllocateSubmit} className="p-5 space-y-4">
                {" "}
                <div className="space-y-1">
                  {" "}
                  <label className="text-[10.5px] font-bold text-text-muted uppercase">
                    Select Target Asset
                  </label>{" "}
                  <select
                    required
                    value={allocAssetId}
                    onChange={(e) => setAllocAssetId(e.target.value)}
                    className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none"
                  >
                    {" "}
                    <option value="">-- Choose Asset --</option>{" "}
                    {assets
                      .filter((a) => a.status === "Available")
                      .map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.id} - {a.name}
                        </option>
                      ))}{" "}
                  </select>{" "}
                </div>{" "}
                <div className="space-y-1">
                  {" "}
                  <label className="text-[10.5px] font-bold text-text-muted uppercase">
                    Assigned Employee Holder
                  </label>{" "}
                  <select
                    required
                    value={allocEmpId}
                    onChange={(e) => setAllocEmpId(e.target.value)}
                    className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none"
                  >
                    {" "}
                    <option value="">-- Choose Corporate Holder --</option>{" "}
                    {employees.map((e) => (
                      <option key={e.id} value={e.id}>
                        {e.name} ({e.role})
                      </option>
                    ))}{" "}
                  </select>{" "}
                </div>{" "}
                <div className="space-y-1">
                  {" "}
                  <label className="text-[10.5px] font-bold text-text-muted uppercase">
                    Dispatch Destination Office
                  </label>{" "}
                  <select
                    value={allocLocation}
                    onChange={(e) => setAllocLocation(e.target.value)}
                    className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none"
                  >
                    {" "}
                    {[
                      "San Francisco HQ (Building A)",
                      "New York Office (Floor 24)",
                      "London Hub (Shoreditch)",
                      "Tokyo Facility (Lab 3)",
                      "Operations Warehouse (Oakland)",
                    ].map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}{" "}
                  </select>{" "}
                </div>{" "}
                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs mt-3 cursor-pointer"
                >
                  Transmit Dispatch Credentials
                </button>{" "}
              </form>
            )}{" "}
            {/* BOOK RESOURCE FORM */}{" "}
            {modalType === "book" && (
              <form onSubmit={handleBookingSubmit} className="p-5 space-y-4">
                {" "}
                <div className="grid grid-cols-2 gap-4">
                  {" "}
                  <div className="space-y-1">
                    {" "}
                    <label className="text-[10.5px] font-bold text-text-muted uppercase">
                      Select Equipment
                    </label>{" "}
                    <select
                      required
                      value={bookAssetId}
                      onChange={(e) => setBookAssetId(e.target.value)}
                      className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none"
                    >
                      {" "}
                      <option value="">-- Select --</option>{" "}
                      {assets.map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.id} - {a.name.slice(0, 16)}...
                        </option>
                      ))}{" "}
                    </select>{" "}
                  </div>{" "}
                  <div className="space-y-1">
                    {" "}
                    <label className="text-[10.5px] font-bold text-text-muted uppercase">
                      Assignee
                    </label>{" "}
                    <select
                      required
                      value={bookEmpId}
                      onChange={(e) => setBookEmpId(e.target.value)}
                      className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none"
                    >
                      {" "}
                      <option value="">-- Select --</option>{" "}
                      {employees.map((e) => (
                        <option key={e.id} value={e.id}>
                          {e.name}
                        </option>
                      ))}{" "}
                    </select>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="grid grid-cols-2 gap-4">
                  {" "}
                  <div className="space-y-1">
                    {" "}
                    <label className="text-[10.5px] font-bold text-text-muted uppercase">
                      Booking Start Date
                    </label>{" "}
                    <input
                      type="date"
                      required
                      value={bookStart}
                      onChange={(e) => setBookStart(e.target.value)}
                      className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none"
                    />{" "}
                  </div>{" "}
                  <div className="space-y-1">
                    {" "}
                    <label className="text-[10.5px] font-bold text-text-muted uppercase">
                      Booking End Date
                    </label>{" "}
                    <input
                      type="date"
                      required
                      value={bookEnd}
                      onChange={(e) => setBookEnd(e.target.value)}
                      className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none"
                    />{" "}
                  </div>{" "}
                </div>{" "}
                <div className="space-y-1">
                  {" "}
                  <label className="text-[10.5px] font-bold text-text-muted uppercase">
                    Operational Purpose / Notes
                  </label>{" "}
                  <textarea
                    required
                    rows={2}
                    value={bookNotes}
                    onChange={(e) => setBookNotes(e.target.value)}
                    placeholder="Detail task context..."
                    className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none resize-none"
                  />{" "}
                </div>{" "}
                <button
                  type="submit"
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs mt-3 cursor-pointer"
                >
                  Register Booking Schedule
                </button>{" "}
              </form>
            )}{" "}
            {/* RAISE MAINTENANCE TICKET */}{" "}
            {modalType === "maintenance" && (
              <form
                onSubmit={handleMaintenanceSubmit}
                className="p-5 space-y-4"
              >
                {" "}
                <div className="grid grid-cols-2 gap-4">
                  {" "}
                  <div className="space-y-1">
                    {" "}
                    <label className="text-[10.5px] font-bold text-text-muted uppercase">
                      Select Target Asset
                    </label>{" "}
                    <select
                      required
                      value={maintAssetId}
                      onChange={(e) => setMaintAssetId(e.target.value)}
                      className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none"
                    >
                      {" "}
                      <option value="">-- Select --</option>{" "}
                      {assets.map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.id} - {a.name.slice(0, 16)}...
                        </option>
                      ))}{" "}
                    </select>{" "}
                  </div>{" "}
                  <div className="space-y-1">
                    {" "}
                    <label className="text-[10.5px] font-bold text-text-muted uppercase">
                      Calibration Mode
                    </label>{" "}
                    <select
                      value={maintType}
                      onChange={(e) => setMaintType(e.target.value as any)}
                      className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none"
                    >
                      {" "}
                      <option value="Preventative">
                        Preventative Calibration
                      </option>{" "}
                      <option value="Corrective">Corrective Repair</option>{" "}
                      <option value="Calibration">
                        Standard Calibration
                      </option>{" "}
                    </select>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="grid grid-cols-2 gap-4">
                  {" "}
                  <div className="space-y-1">
                    {" "}
                    <label className="text-[10.5px] font-bold text-text-muted uppercase">
                      Urgency Priority
                    </label>{" "}
                    <select
                      value={maintPriority}
                      onChange={(e) => setMaintPriority(e.target.value as any)}
                      className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none"
                    >
                      {" "}
                      <option value="Low">Low Priority</option>{" "}
                      <option value="Medium">Medium Priority</option>{" "}
                      <option value="High">High Urgency</option>{" "}
                      <option value="Critical">Critical Failure</option>{" "}
                    </select>{" "}
                  </div>{" "}
                  <div className="space-y-1">
                    {" "}
                    <label className="text-[10.5px] font-bold text-text-muted uppercase">
                      Assigned Service Tech
                    </label>{" "}
                    <select
                      value={maintTech}
                      onChange={(e) => setMaintTech(e.target.value)}
                      className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none"
                    >
                      {" "}
                      {[
                        "Bill Henderson (Senior IT Support)",
                        "Amara Okafor (Hardware Technician)",
                        "Carlos Mendez (Facilities Lead)",
                        "Yuki Sato (Logistics Engineer)",
                      ].map((tech) => (
                        <option key={tech} value={tech}>
                          {tech}
                        </option>
                      ))}{" "}
                    </select>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="space-y-1">
                  {" "}
                  <label className="text-[10.5px] font-bold text-text-muted uppercase">
                    Detailed Malfunction / Problem Context
                  </label>{" "}
                  <textarea
                    required
                    rows={2}
                    value={maintDesc}
                    onChange={(e) => setMaintDesc(e.target.value)}
                    placeholder="Explain the symptoms or reasons..."
                    className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none resize-none"
                  />{" "}
                </div>{" "}
                <button
                  type="submit"
                  className="w-full py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl text-xs mt-3 cursor-pointer"
                >
                  Dispatch Service Order
                </button>{" "}
              </form>
            )}{" "}
            {/* INITIATE AUDIT FORM */}{" "}
            {modalType === "audit" && (
              <form onSubmit={handleAuditSubmit} className="p-5 space-y-4">
                {" "}
                <div className="space-y-1">
                  {" "}
                  <label className="text-[10.5px] font-bold text-text-muted uppercase">
                    Audit Campaign Title
                  </label>{" "}
                  <input
                    type="text"
                    required
                    value={auditTitle}
                    onChange={(e) => setAuditTitle(e.target.value)}
                    placeholder="e.g. Q4 Logistics & Fleet Audit"
                    className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none"
                  />{" "}
                </div>{" "}
                <div className="space-y-1">
                  {" "}
                  <label className="text-[10.5px] font-bold text-text-muted uppercase">
                    Assigned Master Auditor
                  </label>{" "}
                  <input
                    type="text"
                    required
                    value={auditAuditor}
                    onChange={(e) => setAuditAuditor(e.target.value)}
                    placeholder="e.g. Liam Murphy"
                    className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none"
                  />{" "}
                </div>{" "}
                <div className="space-y-1">
                  {" "}
                  <label className="text-[10.5px] font-bold text-text-muted uppercase">
                    Select Target Assets to Audit (Multi-Select)
                  </label>{" "}
                  <div className="max-h-32 overflow-y-auto border border-border rounded-xl p-2.5 bg-background space-y-2">
                    {" "}
                    {assets.map((a) => (
                      <label
                        key={a.id}
                        className="flex items-center gap-2 cursor-pointer text-xs"
                      >
                        {" "}
                        <input
                          type="checkbox"
                          checked={auditAssetIds.includes(a.id)}
                          onChange={(e) => {
                            if (e.target.checked)
                              setAuditAssetIds([...auditAssetIds, a.id]);
                            else
                              setAuditAssetIds(
                                auditAssetIds.filter((id) => id !== a.id),
                              );
                          }}
                          className="rounded border-border text-primary focus:ring-blue-500"
                        />{" "}
                        <span className="font-semibold text-text-secondary">
                          {a.id}
                        </span>{" "}
                        <span className="text-text-muted truncate">
                          - {a.name}
                        </span>{" "}
                      </label>
                    ))}{" "}
                  </div>{" "}
                </div>{" "}
                <button
                  type="submit"
                  className="w-full py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl text-xs mt-3 cursor-pointer"
                >
                  Initiate Campaign & Appoint Auditor
                </button>{" "}
              </form>
            )}{" "}
          </div>{" "}
        </div>
      )}{" "}
    </div>
  );
};
