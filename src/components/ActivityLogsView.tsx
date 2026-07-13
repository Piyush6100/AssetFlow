import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  History,
  Search,
  Filter,
  ShieldAlert,
  CheckCircle,
  Info,
  Download,
} from "lucide-react";
export const ActivityLogsView: React.FC = () => {
  const { activityLogs } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const filteredLogs = activityLogs.filter((log) => {
    const matchesSearch =
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.user.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || log.status === statusFilter;
    return matchesSearch && matchesStatus;
  });
  const exportLogs = () => {
    const headers = ["Activity ID,Action,Details,User,Role,Timestamp,Status\n"];
    const rows = filteredLogs.map(
      (l) =>
        `"${l.id}","${l.action}","${l.details}","${l.user}","${l.role}","${l.timestamp}","${l.status}"`,
    );
    const blob = new Blob([headers.join("") + rows.join("\n")], {
      type: "text/csv",
    });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute(
      "download",
      `AssetFlow_SIEM_Audit_Logs_${new Date().toISOString().split("T")[0]}.csv`,
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  return (
    <div
      id="activity-timelines-view"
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
            SIEM Audit Timeline & Records{" "}
            <span className="text-[10px] font-bold text-primary bg-blue-500/10 dark:bg-blue-500/20 px-2 py-0.5 rounded-full border border-blue-500/20">
              WORM Storage
            </span>{" "}
          </h1>{" "}
          <p className="text-xs text-text-muted mt-0.5">
            Cryptographically signed logs of all database mutative events,
            hardware registrations, and compliance check-outs.
          </p>{" "}
        </div>{" "}
        <button
          onClick={exportLogs}
          className="py-1.5 px-3 bg-card border border-border hover:border-border text-text-secondary rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs transition-all"
        >
          {" "}
          <Download className="w-4 h-4" />{" "}
          <span>Export Audit Trail CSV</span>{" "}
        </button>{" "}
      </div>{" "}
      {/* Advanced Filters */}{" "}
      <div className="p-4 bg-card border border-border/80 rounded-2xl shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-4">
        {" "}
        <div className="space-y-1">
          {" "}
          <label className="text-[10px] font-bold text-text-muted uppercase">
            Text Search Logs
          </label>{" "}
          <div className="relative">
            {" "}
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />{" "}
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search actions, descriptions, operators..."
              className="w-full pl-9 pr-3 py-1.5 bg-background border border-border rounded-xl text-xs outline-none"
            />{" "}
          </div>{" "}
        </div>{" "}
        <div className="space-y-1">
          {" "}
          <label className="text-[10px] font-bold text-text-muted uppercase">
            Audit Status Filter
          </label>{" "}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3 py-1.5 bg-background border border-border rounded-xl text-xs outline-none"
          >
            {" "}
            <option value="All">All Statuses</option>{" "}
            <option value="success">Success</option>{" "}
            <option value="warning">Warning Flags</option>{" "}
            <option value="error">Error Incidents</option>{" "}
          </select>{" "}
        </div>{" "}
      </div>{" "}
      {/* Timeline Records List */}{" "}
      <div className="bg-card border border-border/80 rounded-2xl shadow-sm p-5 space-y-4">
        {" "}
        <div className="flex items-center gap-1.5 text-xs font-bold text-text-muted uppercase mb-2">
          {" "}
          <History className="w-4 h-4 text-indigo-500" />{" "}
          <span>Immutable Ledger records ({filteredLogs.length})</span>{" "}
        </div>{" "}
        <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1 scrollbar-thin">
          {" "}
          {filteredLogs.length > 0 ? (
            filteredLogs.map((log) => (
              <div
                key={log.id}
                className="p-3.5 rounded-xl border border-border hover:border-border bg-background/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                {" "}
                <div className="space-y-1">
                  {" "}
                  <div className="flex items-center gap-2">
                    {" "}
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-bold ${log.status === "success" ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : log.status === "warning" ? "bg-orange-500/15 text-orange-600 dark:text-orange-400" : "bg-red-500/15 text-red-600 dark:text-red-400"}`}
                    >
                      {" "}
                      {log.status}{" "}
                    </span>{" "}
                    <span className="text-xs font-black text-text-primary">
                      {" "}
                      {log.action}{" "}
                    </span>{" "}
                  </div>{" "}
                  <p className="text-[11.5px] text-text-muted leading-normal">
                    {" "}
                    {log.details}{" "}
                  </p>{" "}
                </div>{" "}
                <div className="sm:text-right shrink-0">
                  {" "}
                  <span className="text-[10px] text-text-muted font-bold block">
                    {" "}
                    Operator: {log.user} ({log.role.split("")[0]}){" "}
                  </span>{" "}
                  <span className="text-[9px] text-text-muted block mt-1">
                    {" "}
                    {log.timestamp}{" "}
                  </span>{" "}
                </div>{" "}
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-text-muted text-xs font-medium">
              {" "}
              No audit trail events matched active search parameters.{" "}
            </div>
          )}{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};
