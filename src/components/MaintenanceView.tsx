import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import {
  Wrench,
  CheckCircle,
  AlertOctagon,
  Clock,
  User,
  ArrowRight,
  ClipboardList,
  ShieldAlert,
  Check,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
export const MaintenanceView: React.FC = () => {
  const {
    assets,
    maintenance,
    updateMaintenanceStatus,
    createMaintenanceTicket,
  } = useApp();
  /* New ticket state */ const [assetId, setAssetId] = useState("");
  const [type, setType] = useState<
    "Preventative" | "Corrective" | "Calibration"
  >("Preventative");
  const [priority, setPriority] = useState<
    "Low" | "Medium" | "High" | "Critical"
  >("Medium");
  const [technician, setTechnician] = useState(
    "Bill Henderson (Senior IT Support)",
  );
  const [description, setDescription] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  useEffect(() => {
    if (successMsg) {
      const timer = setTimeout(() => setSuccessMsg(""), 4000);
      return () => clearTimeout(timer);
    }
  }, [successMsg]);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assetId || !description) return;
    const asset = assets.find((a) => a.id === assetId);
    if (!asset) return;
    createMaintenanceTicket({
      assetId,
      assetName: asset.name,
      type,
      priority,
      technician,
      description,
    });
    setAssetId("");
    setDescription("");
    setSuccessMsg(`Ticket for asset ${assetId} published to Kanban board.`);
  };
  /* Group tickets by status */ const columns = [
    {
      title: "Reported / Diagnosing",
      status: "Reported",
      bg: "border-t-orange-500 bg-orange-500/5 text-orange-600",
    },
    {
      title: "Assigned / Scheduled",
      status: "Assigned",
      bg: "border-t-blue-500 bg-blue-500/5 text-primary",
    },
    {
      title: "Calibrations In Progress",
      status: "In Progress",
      bg: "border-t-indigo-500 bg-indigo-500/5 text-indigo-600",
    },
    {
      title: "Completed & Verified",
      status: "Completed",
      bg: "border-t-emerald-500 bg-emerald-500/5 text-emerald-600",
    },
  ];
  return (
    <div
      id="maintenance-board-view"
      className="p-6 min-h-screen text-text-primary space-y-6"
    >
      {" "}
      {/* View Header */}{" "}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {" "}
        <div>
          {" "}
          <h1 className="text-xl font-black tracking-tight text-text-primary flex items-center gap-2">
            {" "}
            Asset Maintenance & Calibration Board{" "}
            <span className="text-[10px] font-bold text-orange-600 dark:text-orange-400 bg-orange-500/10 dark:bg-orange-500/20 px-2 py-0.5 rounded-full border border-orange-500/20">
              SIEM Guard
            </span>{" "}
          </h1>{" "}
          <p className="text-xs text-text-muted mt-0.5">
            Deploy reactive repair schedules, log safety calibrations, and
            resolve system anomalies.
          </p>{" "}
        </div>{" "}
      </div>{" "}
      {/* Kanban Board split */}{" "}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {" "}
        {/* Left: Raise Service Ticket */}{" "}
        <div className="xl:col-span-4 bg-card border border-border/80 rounded-2xl p-5 shadow-sm space-y-4">
          {" "}
          <div className="flex items-center gap-1.5 text-xs font-bold text-text-muted uppercase">
            {" "}
            <ClipboardList className="w-4 h-4 text-orange-500" />{" "}
            <span>Raise Emergency Repair order</span>{" "}
          </div>{" "}
          <form onSubmit={handleSubmit} className="space-y-4">
            {" "}
            <div className="space-y-1">
              {" "}
              <label className="text-[10px] font-bold text-text-muted uppercase">
                Select Faulty Asset
              </label>{" "}
              <select
                required
                value={assetId}
                onChange={(e) => setAssetId(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-background border border-border rounded-xl text-xs outline-none"
              >
                {" "}
                <option value="">-- Select Asset --</option>{" "}
                {assets.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.id} - {a.name.slice(0, 20)}...
                  </option>
                ))}{" "}
              </select>{" "}
            </div>{" "}
            <div className="grid grid-cols-2 gap-3">
              {" "}
              <div className="space-y-1">
                {" "}
                <label className="text-[10px] font-bold text-text-muted uppercase">
                  Service Mode
                </label>{" "}
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full px-2.5 py-1.5 bg-background border border-border rounded-xl text-xs outline-none"
                >
                  {" "}
                  <option value="Preventative">Preventative</option>{" "}
                  <option value="Corrective">Corrective</option>{" "}
                  <option value="Calibration">Calibration</option>{" "}
                </select>{" "}
              </div>{" "}
              <div className="space-y-1">
                {" "}
                <label className="text-[10px] font-bold text-text-muted uppercase">
                  Urgency level
                </label>{" "}
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as any)}
                  className="w-full px-2.5 py-1.5 bg-background border border-border rounded-xl text-xs outline-none"
                >
                  {" "}
                  <option value="Low">Low</option>{" "}
                  <option value="Medium">Medium</option>{" "}
                  <option value="High">High</option>{" "}
                  <option value="Critical">Critical</option>{" "}
                </select>{" "}
              </div>{" "}
            </div>{" "}
            <div className="space-y-1">
              {" "}
              <label className="text-[10px] font-bold text-text-muted uppercase">
                Assignee Engineer
              </label>{" "}
              <select
                value={technician}
                onChange={(e) => setTechnician(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-background border border-border rounded-xl text-xs outline-none"
              >
                {" "}
                {[
                  "Bill Henderson (Senior IT Support)",
                  "Amara Okafor (Hardware Technician)",
                  "Carlos Mendez (Facilities Lead)",
                  "Yuki Sato (Logistics Engineer)",
                ].map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}{" "}
              </select>{" "}
            </div>{" "}
            <div className="space-y-1">
              {" "}
              <label className="text-[10px] font-bold text-text-muted uppercase">
                Malfunction symptoms
              </label>{" "}
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detail symptoms, thermal faults, or visual cracks..."
                className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none resize-none"
              />{" "}
            </div>{" "}
            <button
              type="submit"
              className="w-full py-2 bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-sm shadow-orange-500/10 transition-all"
            >
              {" "}
              <Wrench className="w-4 h-4" />{" "}
              <span>Publish Service order</span>{" "}
            </button>{" "}
          </form>{" "}
        </div>{" "}
        {/* Right: Kanban Columns */}{" "}
        <div className="xl:col-span-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4.5 items-start">
          {" "}
          {columns.map((col) => {
            const colTickets = maintenance.filter(
              (m) => m.status === col.status,
            );
            return (
              <div key={col.status} className="flex flex-col gap-3">
                {" "}
                {/* Column Header */}{" "}
                <div
                  className={`p-3 rounded-xl border-t-3 shadow-xs flex items-center justify-between ${col.bg}`}
                >
                  {" "}
                  <span className="text-[11px] font-black uppercase tracking-tight truncate max-w-[80%]">
                    {col.title}
                  </span>{" "}
                  <span className="text-[10px] font-bold bg-card px-2 py-0.5 rounded-full border border-border/40">
                    {" "}
                    {colTickets.length}{" "}
                  </span>{" "}
                </div>{" "}
                {/* Column Body */}{" "}
                <div className="space-y-3 min-h-[450px]">
                  {" "}
                  <AnimatePresence mode="popLayout">
                    {" "}
                    {colTickets.length > 0 ? (
                      colTickets.map((ticket) => (
                        <motion.div
                          layout
                          key={ticket.id}
                          initial={{ opacity: 0, scale: 0.96, y: 5 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.96, y: -5 }}
                          transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 28,
                          }}
                          className="p-3.5 bg-card border border-border rounded-xl shadow-xs space-y-3 relative group hover:border-border hover:shadow-sm"
                        >
                          {" "}
                          {/* Urgent Badges */}{" "}
                          <div className="flex items-center justify-between">
                            {" "}
                            <span className="text-[9px] font-bold text-text-muted">
                              {" "}
                              ID: {ticket.assetId}{" "}
                            </span>{" "}
                            <span
                              className={`text-[8.5px] font-extrabold px-1.5 py-0.2 rounded uppercase ${ticket.priority === "Critical" || ticket.priority === "High" ? "bg-red-500/15 text-red-600 dark:text-red-400" : "bg-orange-500/15 text-orange-600 dark:text-orange-400"}`}
                            >
                              {" "}
                              {ticket.priority}{" "}
                            </span>{" "}
                          </div>{" "}
                          <div className="space-y-1">
                            {" "}
                            <h4 className="text-xs font-black text-text-primary leading-snug">
                              {" "}
                              {ticket.assetName}{" "}
                            </h4>{" "}
                            <p className="text-[10.5px] text-text-muted leading-relaxed truncate">
                              {" "}
                              {ticket.description}{" "}
                            </p>{" "}
                          </div>{" "}
                          <div className="pt-2 border-t border-border flex items-center justify-between">
                            {" "}
                            <div className="flex items-center gap-1 text-[9.5px] text-text-muted">
                              {" "}
                              <User className="w-3 h-3" />{" "}
                              <span className="truncate max-w-[80px]">
                                {ticket.technician.split("")[0]}
                              </span>{" "}
                            </div>{" "}
                            {/* Quick workflow controls */}{" "}
                            {ticket.status !== "Completed" && (
                              <button
                                onClick={() => {
                                  const nextStatus =
                                    ticket.status === "Reported"
                                      ? "Assigned"
                                      : ticket.status === "Assigned"
                                        ? "In Progress"
                                        : "Completed";
                                  updateMaintenanceStatus(
                                    ticket.id,
                                    nextStatus,
                                  );
                                }}
                                className="p-1 rounded bg-background hover:bg-surface-secondary text-[10px] font-bold text-primary border border-border flex items-center gap-0.5 cursor-pointer"
                                title="Advance Status"
                              >
                                {" "}
                                <span>Next</span>{" "}
                                <ArrowRight className="w-3 h-3" />{" "}
                              </button>
                            )}{" "}
                            {ticket.status === "Completed" && (
                              <span className="text-[10px] text-emerald-500 font-bold flex items-center gap-0.5">
                                {" "}
                                <Check className="w-3.5 h-3.5" />{" "}
                                <span>Done</span>{" "}
                              </span>
                            )}{" "}
                          </div>{" "}
                        </motion.div>
                      ))
                    ) : (
                      <div className="py-12 border border-dashed border-border rounded-2xl text-center text-[10.5px] text-text-muted font-semibold bg-background/50">
                        {" "}
                        Empty column.{" "}
                      </div>
                    )}{" "}
                  </AnimatePresence>{" "}
                </div>{" "}
              </div>
            );
          })}{" "}
        </div>{" "}
      </div>{" "}
      {/* Success Toast Notification */}{" "}
      <AnimatePresence>
        {" "}
        {successMsg && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 bg-card text-white border border-border rounded-xl p-3.5 shadow-2xl flex items-center gap-3 max-w-sm"
          >
            {" "}
            <div className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center shrink-0">
              {" "}
              <Wrench className="w-4 h-4" />{" "}
            </div>{" "}
            <div className="flex-1 min-w-0">
              {" "}
              <span className="text-xs font-bold block">
                Ticket Dispatch Success
              </span>{" "}
              <span className="text-[10.5px] text-text-secondary leading-tight block truncate mt-0.5">
                {successMsg}
              </span>{" "}
            </div>{" "}
            <button
              onClick={() => setSuccessMsg("")}
              className="p-1 rounded hover:bg-surface-secondary text-text-muted hover:text-text-primary transition-colors cursor-pointer"
            >
              {" "}
              <X className="w-3.5 h-3.5" />{" "}
            </button>{" "}
          </motion.div>
        )}{" "}
      </AnimatePresence>{" "}
    </div>
  );
};
