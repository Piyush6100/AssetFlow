import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  Building2,
  Users,
  Tag,
  Mail,
  Shield,
  CheckCircle,
  Info,
  Bookmark,
} from "lucide-react";
export const OrgSetupView: React.FC = () => {
  const { departments, employees, assets } = useApp();
  const [activeTab, setActiveTab] = useState<"departments" | "employees">(
    "departments",
  );
  return (
    <div
      id="org-setup-view"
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
            Organization Setup & Directory{" "}
            <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 dark:bg-indigo-500/20 px-2 py-0.5 rounded-full border border-indigo-500/20">
              Directory Hub
            </span>{" "}
          </h1>{" "}
          <p className="text-xs text-text-muted mt-0.5">
            Manage operational departments, corporate directories, and
            allocation hierarchies.
          </p>{" "}
        </div>{" "}
        {/* Tab switcher */}{" "}
        <div className="flex bg-surface-secondary p-1 rounded-xl border border-border">
          {" "}
          <button
            onClick={() => setActiveTab("departments")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${activeTab === "departments" ? "bg-card text-text-primary shadow-sm" : "text-text-muted hover:text-text-primary"}`}
          >
            {" "}
            Departments ({departments.length}){" "}
          </button>{" "}
          <button
            onClick={() => setActiveTab("employees")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${activeTab === "employees" ? "bg-card text-text-primary shadow-sm" : "text-text-muted hover:text-text-primary"}`}
          >
            {" "}
            Personnel ({employees.length}){" "}
          </button>{" "}
        </div>{" "}
      </div>{" "}
      {activeTab === "departments" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {" "}
          {departments.map((dept) => {
            const deptAssets = assets.filter((a) => a.department === dept.name);
            const totalVal = deptAssets.reduce((sum, a) => sum + a.value, 0);
            return (
              <div
                key={dept.id}
                className="p-5 bg-card border border-border/80 rounded-2xl shadow-sm space-y-4 hover:shadow-md transition-all duration-300"
              >
                {" "}
                <div className="flex items-center gap-3">
                  {" "}
                  <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                    {" "}
                    <Building2 className="w-5 h-5" />{" "}
                  </div>{" "}
                  <div>
                    {" "}
                    <h3 className="text-xs font-black text-text-primary uppercase tracking-tight">
                      {dept.name}
                    </h3>{" "}
                    <span className="text-[10px] text-text-muted font-bold block mt-0.5">
                      CODE: {dept.code}
                    </span>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-border">
                  {" "}
                  <div>
                    {" "}
                    <span className="text-[9.5px] text-text-muted uppercase font-bold block">
                      Business Leader
                    </span>{" "}
                    <span className="font-semibold text-text-secondary block truncate">
                      {dept.manager}
                    </span>{" "}
                  </div>{" "}
                  <div>
                    {" "}
                    <span className="text-[9.5px] text-text-muted uppercase font-bold block">
                      Assigned capital
                    </span>{" "}
                    <span className="font-bold text-text-primary block">
                      {" "}
                      ${totalVal.toLocaleString()}{" "}
                    </span>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="p-3 bg-background/40 border border-border rounded-xl flex items-center justify-between text-xs">
                  {" "}
                  <span className="text-text-muted font-semibold">
                    Active Hardware count:
                  </span>{" "}
                  <span className="font-black text-primary">
                    {deptAssets.length} items
                  </span>{" "}
                </div>{" "}
              </div>
            );
          })}{" "}
        </div>
      )}{" "}
      {activeTab === "employees" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {" "}
          {employees.map((emp) => {
            const empAssets = assets.filter((a) => a.holder === emp.name);
            return (
              <div
                key={emp.id}
                className="p-4 bg-card border border-border/80 rounded-2xl shadow-sm space-y-4 flex items-start gap-3.5 hover:shadow-md transition-all duration-300"
              >
                {" "}
                <img
                  src={emp.avatar}
                  alt={emp.name}
                  className="w-11 h-11 rounded-xl object-cover ring-2 ring-border"
                />{" "}
                <div className="flex-1 space-y-2.5 min-w-0">
                  {" "}
                  <div>
                    {" "}
                    <h3 className="text-xs font-black text-text-primary leading-snug truncate">
                      {emp.name}
                    </h3>{" "}
                    <div className="flex gap-1.5 items-center mt-1">
                      {" "}
                      <span className="text-[9.5px] text-text-muted font-bold bg-surface-secondary px-1 rounded truncate leading-none py-0.5">
                        {" "}
                        {emp.role}{" "}
                      </span>{" "}
                      <span className="text-[9.5px] text-text-muted font-bold leading-none">
                        {" "}
                        {emp.department}{" "}
                      </span>{" "}
                    </div>{" "}
                  </div>{" "}
                  <div className="space-y-1.5 text-xs">
                    {" "}
                    <div className="flex items-center gap-1.5 text-text-muted">
                      {" "}
                      <Mail className="w-3.5 h-3.5" />{" "}
                      <span className="truncate max-w-[180px]">
                        {emp.email}
                      </span>{" "}
                    </div>{" "}
                    <div className="flex items-center justify-between p-2 rounded-lg bg-background border border-border text-[10.5px]">
                      {" "}
                      <span className="text-text-muted font-semibold">
                        Allocated Items:
                      </span>{" "}
                      <span className="font-extrabold text-primary">
                        {empAssets.length} units
                      </span>{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>
            );
          })}{" "}
        </div>
      )}{" "}
    </div>
  );
};
