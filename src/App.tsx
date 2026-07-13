import React, { useState } from "react";
import { useApp } from "./context/AppContext";
import { LoginView } from "./components/LoginView";
import { Sidebar } from "./components/Sidebar";
import { Navbar } from "./components/Navbar";
import { AiAssistantPanel } from "./components/AiAssistantPanel";
import { DashboardView } from "./components/DashboardView";
import { AssetDirectoryView } from "./components/AssetDirectoryView";
import { AssetRegistrationView } from "./components/AssetRegistrationView";
import { QrScannerView } from "./components/QrScannerView";
import { AllocationView } from "./components/AllocationView";
import { BookingView } from "./components/BookingView";
import { MaintenanceView } from "./components/MaintenanceView";
import { AuditView } from "./components/AuditView";
import { ReportsView } from "./components/ReportsView";
import { OrgSetupView } from "./components/OrgSetupView";
import { ActivityLogsView } from "./components/ActivityLogsView";
import { AiAssistantView } from "./components/AiAssistantView";
import { SettingsView } from "./components/SettingsView";
import { Search, X, Laptop, FileText, Wrench, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
export default function App() {
  const {
    isAuthenticated,
    activeView,
    setActiveView,
    showSearch,
    setShowSearch,
    assets,
    maintenance,
    bookings,
    audits,
  } = useApp();
  const [aiPanelOpen, setAiPanelOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState("");
  if (!isAuthenticated) {
    return <LoginView />;
  } // Handle Global Search Matching
  const matchedAssets = globalQuery
    ? assets.filter(
        (a) =>
          a.name.toLowerCase().includes(globalQuery.toLowerCase()) ||
          a.id.toLowerCase().includes(globalQuery.toLowerCase()),
      )
    : [];
  const matchedMaintenance = globalQuery
    ? maintenance.filter(
        (m) =>
          m.assetName.toLowerCase().includes(globalQuery.toLowerCase()) ||
          m.id.toLowerCase().includes(globalQuery.toLowerCase()),
      )
    : [];
  const matchedBookings = globalQuery
    ? bookings.filter(
        (b) =>
          b.assetName.toLowerCase().includes(globalQuery.toLowerCase()) ||
          b.id.toLowerCase().includes(globalQuery.toLowerCase()),
      )
    : [];
  const matchedAudits = globalQuery
    ? audits.filter(
        (au) =>
          au.title.toLowerCase().includes(globalQuery.toLowerCase()) ||
          au.id.toLowerCase().includes(globalQuery.toLowerCase()),
      )
    : [];
  const hasMatches =
    matchedAssets.length > 0 ||
    matchedMaintenance.length > 0 ||
    matchedBookings.length > 0 ||
    matchedAudits.length > 0;
  return (
    <div className="min-h-screen font-sans flex">
      {" "}
      {/* Left Sidebar */} <Sidebar /> {/* Main Content Pane */}{" "}
      <div className="flex-1 flex flex-col min-w-0">
        {" "}
        {/* Top Navbar */}{" "}
        <Navbar onToggleAiPanel={() => setAiPanelOpen(!aiPanelOpen)} />{" "}
        {/* Master Workspace Content Routing with smooth transitions */}{" "}
        <main className="flex-1 overflow-y-auto">
          {" "}
          <AnimatePresence mode="wait">
            {" "}
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: "easeInOut" }}
              className="w-full min-h-full"
            >
              {" "}
              {activeView === "dashboard" && <DashboardView />}{" "}
              {activeView === "asset-directory" && <AssetDirectoryView />}{" "}
              {activeView === "asset-registration" && <AssetRegistrationView />}{" "}
              {activeView === "qr-scanner" && <QrScannerView />}{" "}
              {activeView === "allocation" && <AllocationView />}{" "}
              {activeView === "transfers" && <AllocationView />}{" "}
              {/* Reuse Allocation layout */}{" "}
              {activeView === "bookings" && <BookingView />}{" "}
              {activeView === "calendar" && <BookingView />}{" "}
              {/* Reuse Booking/Calendar scheduler */}{" "}
              {activeView === "maintenance" && <MaintenanceView />}{" "}
              {activeView === "audit" && <AuditView />}{" "}
              {activeView === "reports" && <ReportsView />}{" "}
              {activeView === "org-setup" && <OrgSetupView />}{" "}
              {activeView === "activity-logs" && <ActivityLogsView />}{" "}
              {activeView === "ai-assistant" && <AiAssistantView />}{" "}
              {activeView === "settings" && <SettingsView />}{" "}
            </motion.div>{" "}
          </AnimatePresence>{" "}
        </main>{" "}
      </div>{" "}
      {/* Floating AI Panel Overlay */}{" "}
      <AiAssistantPanel
        isOpen={aiPanelOpen}
        onClose={() => setAiPanelOpen(false)}
      />{" "}
      {/* CTRL+K Global Search Modal */}{" "}
      <AnimatePresence>
        {" "}
        {showSearch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-background/60 backdrop-blur-xs z-50 flex items-center justify-center p-4"
          >
            {" "}
            <motion.div
              initial={{ scale: 0.95, y: 10, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 10, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="w-full max-w-xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
            >
              {" "}
              <div className="p-4 border-b border-border flex items-center gap-3">
                {" "}
                <Search className="w-5 h-5 text-text-muted shrink-0" />{" "}
                <input
                  type="text"
                  autoFocus
                  value={globalQuery}
                  onChange={(e) => setGlobalQuery(e.target.value)}
                  placeholder="Search assets, maintenance, audits, bookings..."
                  className="flex-1 bg-transparent border-none outline-none text-sm text-text-primary placeholder-slate-400"
                />{" "}
                <button
                  onClick={() => {
                    setShowSearch(false);
                    setGlobalQuery("");
                  }}
                  className="p-1 rounded-lg hover:bg-surface-secondary text-text-muted hover:text-text-primary cursor-pointer"
                >
                  {" "}
                  <X className="w-4.5 h-4.5" />{" "}
                </button>{" "}
              </div>{" "}
              {/* Match Results */}{" "}
              <div className="max-h-96 overflow-y-auto p-4 space-y-4">
                {" "}
                {globalQuery ? (
                  hasMatches ? (
                    <div className="space-y-4">
                      {" "}
                      {/* Matched Assets */}{" "}
                      {matchedAssets.length > 0 && (
                        <div className="space-y-1.5">
                          {" "}
                          <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest block">
                            Assets
                          </span>{" "}
                          <div className="space-y-1">
                            {" "}
                            {matchedAssets.map((a) => (
                              <div
                                key={a.id}
                                onClick={() => {
                                  setActiveView("asset-directory");
                                  setShowSearch(false);
                                  setGlobalQuery("");
                                }}
                                className="p-2.5 rounded-xl hover:bg-surface-secondary cursor-pointer flex items-center justify-between text-xs transition-all border border-transparent hover:border-border"
                              >
                                {" "}
                                <div className="flex items-center gap-2">
                                  {" "}
                                  <Laptop className="w-4 h-4 text-blue-500 shrink-0" />{" "}
                                  <span className="font-semibold text-text-secondary">
                                    {a.name}
                                  </span>{" "}
                                </div>{" "}
                                <span className="text-blue-500 font-mono font-bold">
                                  {a.id}
                                </span>{" "}
                              </div>
                            ))}{" "}
                          </div>{" "}
                        </div>
                      )}{" "}
                      {/* Matched Maintenance */}{" "}
                      {matchedMaintenance.length > 0 && (
                        <div className="space-y-1.5">
                          {" "}
                          <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest block">
                            Maintenance Tickets
                          </span>{" "}
                          <div className="space-y-1">
                            {" "}
                            {matchedMaintenance.map((m) => (
                              <div
                                key={m.id}
                                onClick={() => {
                                  setActiveView("maintenance");
                                  setShowSearch(false);
                                  setGlobalQuery("");
                                }}
                                className="p-2.5 rounded-xl hover:bg-surface-secondary cursor-pointer flex items-center justify-between text-xs transition-all border border-transparent hover:border-border"
                              >
                                {" "}
                                <div className="flex items-center gap-2">
                                  {" "}
                                  <Wrench className="w-4 h-4 text-orange-500 shrink-0" />{" "}
                                  <span className="font-semibold text-text-secondary">
                                    {m.assetName}
                                  </span>{" "}
                                </div>{" "}
                                <span className="text-orange-500 font-mono font-bold">
                                  {m.id}
                                </span>{" "}
                              </div>
                            ))}{" "}
                          </div>{" "}
                        </div>
                      )}{" "}
                      {/* Matched Bookings */}{" "}
                      {matchedBookings.length > 0 && (
                        <div className="space-y-1.5">
                          {" "}
                          <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest block">
                            Fleet Reservations
                          </span>{" "}
                          <div className="space-y-1">
                            {" "}
                            {matchedBookings.map((b) => (
                              <div
                                key={b.id}
                                onClick={() => {
                                  setActiveView("bookings");
                                  setShowSearch(false);
                                  setGlobalQuery("");
                                }}
                                className="p-2.5 rounded-xl hover:bg-surface-secondary cursor-pointer flex items-center justify-between text-xs transition-all border border-transparent hover:border-border"
                              >
                                {" "}
                                <div className="flex items-center gap-2">
                                  {" "}
                                  <Calendar className="w-4 h-4 text-indigo-500 shrink-0" />{" "}
                                  <span className="font-semibold text-text-secondary">
                                    {b.assetName}
                                  </span>{" "}
                                </div>{" "}
                                <span className="text-indigo-500 font-mono font-bold">
                                  {b.id}
                                </span>{" "}
                              </div>
                            ))}{" "}
                          </div>{" "}
                        </div>
                      )}{" "}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-xs text-text-muted font-semibold">
                      {" "}
                      No directory items, repairs, or schedules found matching"
                      {globalQuery}"{" "}
                    </div>
                  )
                ) : (
                  <div className="text-center py-6 text-xs text-text-muted font-semibold space-y-1.5">
                    {" "}
                    <p>
                      Type queries to scan global system indices instantly.
                    </p>{" "}
                    <p className="text-[10px] text-text-muted font-medium">
                      Matches ID, serials, descriptions, and custodians.
                    </p>{" "}
                  </div>
                )}{" "}
              </div>{" "}
            </motion.div>{" "}
          </motion.div>
        )}{" "}
      </AnimatePresence>{" "}
    </div>
  );
}
