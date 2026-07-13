import React, { createContext, useContext, useState, useEffect } from "react";
import {
  Asset,
  Department,
  Employee,
  Booking,
  MaintenanceTicket,
  AuditRecord,
  ActivityLog,
} from "../types";
import confetti from "canvas-confetti";

import { useAuth } from "../hooks/useAuth";
import { useAssets } from "../hooks/useAssets";
import { useDepartments, useEmployees } from "../hooks/useDepartments";
import { useBookings } from "../hooks/useBookings";
import { useMaintenance } from "../hooks/useMaintenance";
import { useAudit } from "../hooks/useAudit";
import { useActivityLogs } from "../hooks/useActivityLogs";
import { useNotifications } from "../hooks/useNotifications";

import {
  mapAsset,
  mapDepartment,
  mapEmployee,
  mapBooking,
  mapMaintenance,
  mapAudit,
  mapActivityLog
} from "../utils/mapper";

interface AppContextType {
  // Authentication & Profile
  user: {
    name: string;
    email: string;
    role: "Administrator" | "Manager" | "Auditor" | "Technician";
    avatar: string;
  } | null;
  isAuthenticated: boolean;
  login: (email: string, role: string) => Promise<boolean>;
  logout: () => void;
  // Global State
  activeView: string;
  setActiveView: (view: string) => void;
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  language: string;
  setLanguage: (lang: string) => void;
  // Domain Entities
  assets: Asset[];
  departments: Department[];
  employees: Employee[];
  bookings: Booking[];
  maintenance: MaintenanceTicket[];
  audits: AuditRecord[];
  activityLogs: ActivityLog[];
  // Mutators / Actions
  registerAsset: (asset: Omit<Asset, "id" | "qrCodeUrl" | "history">) => void;
  updateAsset: (asset: Asset) => void;
  allocateAsset: (
    assetId: string,
    employeeId: string | null,
    departmentId: string | null,
    location: string,
  ) => void;
  createBooking: (booking: Omit<Booking, "id" | "status">) => void;
  updateBookingStatus: (bookingId: string, status: Booking["status"]) => void;
  createMaintenanceTicket: (
    ticket: Omit<
      MaintenanceTicket,
      "id" | "progress" | "comments" | "timeline" | "createdAt" | "status"
    >,
  ) => void;
  updateMaintenanceStatus: (
    ticketId: string,
    status: MaintenanceTicket["status"],
    progress: number,
  ) => void;
  addMaintenanceComment: (ticketId: string, commentText: string) => void;
  updateMaintenanceChecklist: (
    ticketId: string,
    itemId: string,
    checked: boolean,
  ) => void;
  createAudit: (title: string, auditor: string, assetIds: string[]) => void;
  updateAuditChecklist: (
    auditId: string,
    itemId: string,
    verified: boolean,
    notes: string,
  ) => void;
  completeAudit: (auditId: string) => void;
  addActivityLog: (
    action: string,
    details: string,
    status: ActivityLog["status"],
    category: ActivityLog["category"],
  ) => void;
  // Selected Asset (Detail view context)
  selectedAssetId: string | null;
  setSelectedAssetId: (id: string | null) => void;
  // Global UI utilities
  triggerConfetti: () => void;
  showSearch: boolean;
  setShowSearch: (show: boolean) => void;
  notifications: {
    id: string;
    title: string;
    desc: string;
    type: "alert" | "info" | "success";
    read: boolean;
    date: string;
  }[];
  markNotificationsAsRead: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // Use TanStack Query hooks for remote data
  const { user: remoteUser, login: supabaseLogin, logout: supabaseLogout } = useAuth();
  const { assets: rawAssets, createAsset, updateAsset: supabaseUpdateAsset, allocateAsset: supabaseAllocateAsset } = useAssets();
  const { departments: rawDepartments } = useDepartments();
  const { employees: rawEmployees } = useEmployees();
  const { bookings: rawBookings, createBooking: supabaseCreateBooking, updateBookingStatus: supabaseUpdateBookingStatus } = useBookings();
  const { maintenance: rawMaintenance, createTicket, updateTicketStatus, addComment } = useMaintenance();
  const { audits: rawAudits, createAudit: supabaseCreateAudit, updateAuditItem, completeAudit: supabaseCompleteAudit } = useAudit();
  const { activityLogs: rawActivityLogs, addLog } = useActivityLogs();
  const { notifications: rawNotifications, markAsRead } = useNotifications();

  // Local UI State
  const [activeView, setActiveView] = useState<string>("dashboard");
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("assetflow_theme") as "light" | "dark";
    return saved === "dark" ? "dark" : "light";
  });
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [language, setLanguage] = useState<string>("en");
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(null);
  const [showSearch, setShowSearch] = useState<boolean>(false);

  // Derive mapped data
  const assets = rawAssets.map(mapAsset);
  const departments = rawDepartments.map(mapDepartment);
  const employees = rawEmployees.map(mapEmployee);
  const bookings = rawBookings.map(mapBooking);
  const maintenance = rawMaintenance.map(mapMaintenance);
  const audits = rawAudits.map(mapAudit);
  const activityLogs = rawActivityLogs.map(mapActivityLog);

  // Map notifications
  const notifications = rawNotifications.map((n: any) => ({
    id: n.id,
    title: n.title,
    desc: n.description,
    type: n.type,
    read: n.is_read,
    date: new Date(n.created_at).toLocaleDateString()
  }));

  const user = remoteUser ? {
    name: remoteUser.name,
    email: remoteUser.email,
    role: (remoteUser.role || "Employee") as any,
    avatar: remoteUser.avatar || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80"
  } : null;

  useEffect(() => {
    localStorage.setItem("assetflow_theme", theme);
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#2563EB", "#4F46E5", "#10B981", "#F97316", "#EF4444"],
    });
  };

  const login = async (email: string, role: string) => {
    try {
      await supabaseLogin(email);
      setActiveView("dashboard");
      triggerConfetti();
      addLog({ action: "Login", entityType: "User", details: "User signed in" });
      return true;
    } catch (e) {
      console.error(e);
      return false;
    }
  };

  const logout = () => {
    supabaseLogout();
    setActiveView("login");
  };

  const addActivityLog = (
    action: string,
    details: string,
    status: ActivityLog["status"],
    category: ActivityLog["category"],
  ) => {
    addLog({ action, entityType: category, details, status });
  };

  const registerAsset = async (newAssetData: Omit<Asset, "id" | "qrCodeUrl" | "history">) => {
    await createAsset({
      name: newAssetData.name,
      serial_number: newAssetData.serialNumber,
      condition: newAssetData.condition,
      location: newAssetData.location,
      purchase_cost: newAssetData.value,
      status: "Available"
    });
    triggerConfetti();
  };

  const updateAssetLocal = async (asset: Asset) => {
    await supabaseUpdateAsset({
      id: asset.id,
      updates: { name: asset.name, condition: asset.condition, location: asset.location }
    });
  };

  const allocateAssetLocal = async (
    assetId: string,
    employeeId: string | null,
    departmentId: string | null,
    location: string,
  ) => {
    if (employeeId) {
      await supabaseAllocateAsset({ assetId, employeeId, allocatedBy: remoteUser?.id || '' });
      triggerConfetti();
    }
  };

  const createBookingLocal = async (booking: Omit<Booking, "id" | "status">) => {
    await supabaseCreateBooking({
      asset_id: booking.assetId,
      employee_id: booking.employeeId,
      start_date: booking.startDate,
      end_date: booking.endDate,
      purpose: booking.notes,
      status: "Approved"
    });
    triggerConfetti();
  };

  const updateBookingStatusLocal = async (bookingId: string, status: Booking["status"]) => {
    await supabaseUpdateBookingStatus({ id: bookingId, status: status as any });
  };

  const createMaintenanceTicketLocal = async (ticket: Omit<MaintenanceTicket, "id" | "progress" | "comments" | "timeline" | "createdAt" | "status">) => {
    await createTicket({
      asset_id: ticket.assetId,
      reported_by: remoteUser?.id || '',
      title: "Maintenance Requested",
      description: ticket.description,
      priority: ticket.priority,
      status: "Pending"
    });
  };

  const updateMaintenanceStatusLocal = async (ticketId: string, status: MaintenanceTicket["status"], progress: number) => {
    await updateTicketStatus({ id: ticketId, status: status as any, progress });
    if (status === "Completed") triggerConfetti();
  };

  const addMaintenanceCommentLocal = async (ticketId: string, commentText: string) => {
    if (!remoteUser) return;
    await addComment({ requestId: ticketId, userId: remoteUser.id, updateText: commentText });
  };

  const updateMaintenanceChecklist = (ticketId: string, itemId: string, checked: boolean) => {
    // Mock implementation as checklist wasn't fully ported to DB
  };

  const createAuditLocal = async (title: string, auditor: string, assetIds: string[]) => {
    if (remoteUser) {
      await supabaseCreateAudit({ title, auditorId: remoteUser.id, assetIds });
    }
  };

  const updateAuditChecklistLocal = async (auditId: string, itemId: string, verified: boolean, notes: string) => {
    await updateAuditItem({ itemId, verified, notes });
  };

  const completeAuditLocal = async (auditId: string) => {
    await supabaseCompleteAudit(auditId);
    triggerConfetti();
  };

  const markNotificationsAsReadLocal = () => {
    markAsRead();
  };

  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        activeView,
        setActiveView,
        theme,
        setTheme,
        sidebarCollapsed,
        setSidebarCollapsed,
        language,
        setLanguage,
        assets,
        departments,
        employees,
        bookings,
        maintenance,
        audits,
        activityLogs,
        registerAsset,
        updateAsset: updateAssetLocal,
        allocateAsset: allocateAssetLocal,
        createBooking: createBookingLocal,
        updateBookingStatus: updateBookingStatusLocal,
        createMaintenanceTicket: createMaintenanceTicketLocal,
        updateMaintenanceStatus: updateMaintenanceStatusLocal,
        addMaintenanceComment: addMaintenanceCommentLocal,
        updateMaintenanceChecklist,
        createAudit: createAuditLocal,
        updateAuditChecklist: updateAuditChecklistLocal,
        completeAudit: completeAuditLocal,
        addActivityLog,
        selectedAssetId,
        setSelectedAssetId,
        triggerConfetti,
        showSearch,
        setShowSearch,
        notifications,
        markNotificationsAsRead: markNotificationsAsReadLocal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
