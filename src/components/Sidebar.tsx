import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  LayoutDashboard,
  Building2,
  Users,
  Tags,
  FolderOpen,
  PlusCircle,
  QrCode,
  CheckSquare,
  ArrowLeftRight,
  Bookmark,
  Calendar,
  Wrench,
  ShieldCheck,
  FileBarChart2,
  Bell,
  History,
  Bot,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Star,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
export const Sidebar: React.FC = () => {
  const {
    activeView,
    setActiveView,
    sidebarCollapsed,
    setSidebarCollapsed,
    logout,
    user,
  } = useApp();
  const [favorites, setFavorites] = useState<string[]>([
    "dashboard",
    "asset-directory",
  ]);
  const toggleFavorite = (viewId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(viewId)
        ? prev.filter((f) => f !== viewId)
        : [...prev, viewId],
    );
  };
  const navGroups = [
    {
      title: "Core Operations",
      items: [
        { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
        { id: "asset-directory", label: "Asset Directory", icon: FolderOpen },
        {
          id: "asset-registration",
          label: "Asset Registration",
          icon: PlusCircle,
        },
        { id: "qr-scanner", label: "QR Scanner", icon: QrCode },
      ],
    },
    {
      title: "Orchestration & Workflow",
      items: [
        { id: "allocation", label: "Allocation", icon: CheckSquare },
        { id: "transfers", label: "Transfers", icon: ArrowLeftRight },
        { id: "bookings", label: "Bookings & Scheduler", icon: Bookmark },
        { id: "calendar", label: "Global Calendar", icon: Calendar },
      ],
    },
    {
      title: "Compliance & Safety",
      items: [
        { id: "maintenance", label: "Maintenance Board", icon: Wrench },
        { id: "audit", label: "Compliance Audits", icon: ShieldCheck },
        { id: "reports", label: "BI Reports & Analytics", icon: FileBarChart2 },
      ],
    },
    {
      title: "Organization Setup",
      items: [
        { id: "org-setup", label: "Departments & Teams", icon: Building2 },
      ],
    },
    {
      title: "System & Records",
      items: [
        { id: "activity-logs", label: "Activity Timelines", icon: History },
        { id: "ai-assistant", label: "AI Copilot System", icon: Bot },
        { id: "settings", label: "Configuration Setup", icon: Settings },
      ],
    },
  ];
  return (
    <motion.aside
      id="sidebar-container"
      initial={{ width: sidebarCollapsed ? 76 : 270 }}
      animate={{ width: sidebarCollapsed ? 76 : 270 }}
      transition={{ duration: 0.28, ease: "easeInOut" }}
      className="border-r border-border bg-navbar backdrop-blur-xl flex flex-col justify-between h-screen sticky top-0 z-30 select-none overflow-hidden"
    >
      {" "}
      {/* Sidebar Header */}{" "}
      <div>
        {" "}
        <div className="p-4.5 flex items-center justify-between border-b border-border relative">
          {" "}
          <AnimatePresence mode="wait">
            {" "}
            {!sidebarCollapsed ? (
              <motion.div
                key="expanded-logo"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.18 }}
                className="flex items-center gap-2.5"
              >
                {" "}
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 shrink-0">
                  {" "}
                  <span className="font-extrabold text-base tracking-wider">
                    AF
                  </span>{" "}
                </div>{" "}
                <div className="flex flex-col">
                  {" "}
                  <span className="text-sm font-bold tracking-tight text-text-primary leading-none">
                    AssetFlow
                  </span>{" "}
                  <span className="text-[9px] font-medium tracking-widest text-text-muted uppercase mt-0.5">
                    Enterprise ERP
                  </span>{" "}
                </div>{" "}
              </motion.div>
            ) : (
              <motion.div
                key="collapsed-logo"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.18 }}
                className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 mx-auto shrink-0"
              >
                {" "}
                <span className="font-extrabold text-sm">AF</span>{" "}
              </motion.div>
            )}{" "}
          </AnimatePresence>{" "}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="w-6 h-6 rounded-md hover:bg-surface-secondary flex items-center justify-center text-text-muted hover:text-text-primary border border-border absolute -right-3 top-6 bg-card shadow-sm transition-all z-50 cursor-pointer"
          >
            {" "}
            {sidebarCollapsed ? (
              <ChevronRight className="w-3.5 h-3.5" />
            ) : (
              <ChevronLeft className="w-3.5 h-3.5" />
            )}{" "}
          </button>{" "}
        </div>{" "}
        {/* Favorite Panel (If not collapsed) */}{" "}
        <AnimatePresence>
          {" "}
          {!sidebarCollapsed && favorites.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="px-4 py-3 border-b border-border bg-surface-secondary overflow-hidden"
            >
              {" "}
              <span className="text-[10px] font-semibold text-text-muted uppercase tracking-widest block mb-2">
                Favorites
              </span>{" "}
              <div className="space-y-1">
                {" "}
                {navGroups
                  .flatMap((g) => g.items)
                  .filter((i) => favorites.includes(i.id))
                  .map((item) => (
                    <div
                      key={item.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => setActiveView(item.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === "") {
                          e.preventDefault();
                          setActiveView(item.id);
                        }
                      }}
                      className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer outline-none ${activeView === item.id ? "bg-primary text-white shadow-sm" : "text-text-secondary hover:bg-surface-secondary"}`}
                    >
                      {" "}
                      <div className="flex items-center gap-2">
                        {" "}
                        <item.icon className="w-3.5 h-3.5" />{" "}
                        <span>{item.label}</span>{" "}
                      </div>{" "}
                      <Star
                        className="w-3 h-3 fill-amber-400 text-amber-400 hover:scale-110 transition-transform cursor-pointer"
                        onClick={(e) => toggleFavorite(item.id, e)}
                      />{" "}
                    </div>
                  ))}{" "}
              </div>{" "}
            </motion.div>
          )}{" "}
        </AnimatePresence>{" "}
        {/* Navigation Items */}{" "}
        <div className="px-3 py-4 space-y-5 overflow-y-auto max-h-[64vh] scrollbar-none">
          {" "}
          {navGroups.map((group, gIdx) => (
            <div key={gIdx} className="space-y-1.5">
              {" "}
              {!sidebarCollapsed && (
                <motion.h3
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="px-3 text-[10px] font-bold text-text-muted uppercase tracking-widest"
                >
                  {" "}
                  {group.title}{" "}
                </motion.h3>
              )}{" "}
              <div className="space-y-0.5">
                {" "}
                {group.items.map((item) => {
                  const isActive = activeView === item.id;
                  const isFav = favorites.includes(item.id);
                  return (
                    <motion.div
                      key={item.id}
                      role="button"
                      tabIndex={0}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => setActiveView(item.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === "") {
                          e.preventDefault();
                          setActiveView(item.id);
                        }
                      }}
                      title={sidebarCollapsed ? item.label : undefined}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-all group cursor-pointer outline-none ${isActive ? "bg-primary text-white shadow-sm font-semibold" : "text-text-secondary hover:bg-surface-secondary font-medium"}`}
                    >
                      {" "}
                      <div className="flex items-center gap-2.5 min-w-0">
                        {" "}
                        <item.icon
                          className={`w-[18px] h-[18px] shrink-0 ${isActive ? "text-white" : "text-text-muted group-hover:text-text-secondary"}`}
                        />{" "}
                        {!sidebarCollapsed && (
                          <motion.span
                            initial={{ opacity: 0, x: -4 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-xs tracking-tight truncate"
                          >
                            {" "}
                            {item.label}{" "}
                          </motion.span>
                        )}{" "}
                      </div>{" "}
                      {!sidebarCollapsed && (
                        <button
                          type="button"
                          onClick={(e) => toggleFavorite(item.id, e)}
                          className={`opacity-0 group-hover:opacity-100 transition-opacity ml-1 hover:scale-110 ${isFav ? "opacity-100 text-amber-400" : "text-text-muted"}`}
                        >
                          {" "}
                          <Star
                            className={`w-3.5 h-3.5 ${isFav ? "fill-amber-400" : ""}`}
                          />{" "}
                        </button>
                      )}{" "}
                    </motion.div>
                  );
                })}{" "}
              </div>{" "}
            </div>
          ))}{" "}
        </div>{" "}
      </div>{" "}
      {/* User Session Footer */}{" "}
      <div className="p-3 border-t border-border">
        {" "}
        <AnimatePresence mode="wait">
          {" "}
          {!sidebarCollapsed && user ? (
            <motion.div
              key="expanded-user"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="p-2.5 rounded-xl bg-background/40 flex items-center justify-between overflow-hidden"
            >
              {" "}
              <div className="flex items-center gap-2.5 min-w-0">
                {" "}
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-8.5 h-8.5 rounded-lg object-cover ring-2 ring-blue-500/15"
                />{" "}
                <div className="flex flex-col min-w-0">
                  {" "}
                  <span className="text-xs font-bold text-text-primary truncate leading-tight">
                    {" "}
                    {user.name}{" "}
                  </span>{" "}
                  <span className="text-[10px] text-text-muted truncate mt-0.5 leading-none bg-surface-secondary/50 px-1 py-0.5 rounded w-max">
                    {" "}
                    {user.role}{" "}
                  </span>{" "}
                </div>{" "}
              </div>{" "}
              <button
                onClick={logout}
                className="p-1.5 rounded-lg hover:bg-red-500/10 text-text-muted hover:text-red-500 dark:hover:text-red-400 transition-colors cursor-pointer"
                title="Logout Session"
              >
                {" "}
                <LogOut className="w-4 h-4" />{" "}
              </button>{" "}
            </motion.div>
          ) : (
            <motion.button
              key="collapsed-user"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={logout}
              className="w-10 h-10 rounded-xl hover:bg-red-500/10 text-text-muted hover:text-red-500 flex items-center justify-center mx-auto transition-colors cursor-pointer"
              title="Logout"
            >
              {" "}
              <LogOut className="w-4.5 h-4.5" />{" "}
            </motion.button>
          )}{" "}
        </AnimatePresence>{" "}
      </div>{" "}
    </motion.aside>
  );
};
