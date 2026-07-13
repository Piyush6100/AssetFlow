import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  CheckSquare,
  ArrowRight,
  ArrowLeftRight,
  UserPlus,
  ShieldAlert,
  CheckCircle,
  RefreshCw,
} from "lucide-react";
export const AllocationView: React.FC = () => {
  const { assets, employees, allocateAsset } = useApp();
  /* Handover state */ const [selectedAssetId, setSelectedAssetId] =
    useState("");
  const [selectedEmpId, setSelectedEmpId] = useState("");
  const [location, setLocation] = useState("San Francisco HQ (Building A)");
  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAssetId || !selectedEmpId) return;
    allocateAsset(selectedAssetId, selectedEmpId, null, location);
    setSelectedAssetId("");
    setSelectedEmpId("");
  };
  const handleRecall = (assetId: string) => {
    allocateAsset(assetId, null, null, "San Francisco HQ (Building A)");
  };
  /* List allocated assets vs unallocated */ const allocatedAssets =
    assets.filter((a) => a.status === "Allocated" || a.status === "Overdue");
  const availableAssets = assets.filter((a) => a.status === "Available");
  return (
    <div
      id="allocation-view"
      className="p-6 min-h-screen text-text-primary space-y-6"
    >
      {" "}
      {/* View Header */}{" "}
      <div>
        {" "}
        <h1 className="text-xl font-black tracking-tight text-text-primary flex items-center gap-2">
          {" "}
          Resource Allocation Pipeline{" "}
          <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 dark:bg-emerald-500/20 px-2 py-0.5 rounded-full border border-emerald-500/20">
            Active Handover
          </span>{" "}
        </h1>{" "}
        <p className="text-xs text-text-muted mt-0.5">
          Approve checkout workflows, execute digital handovers, and trace
          custody chains across global hubs.
        </p>{" "}
      </div>{" "}
      {/* Main Grid */}{" "}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {" "}
        {/* Left: Dispatch Request Center */}{" "}
        <div className="lg:col-span-4 bg-card border border-border/80 rounded-2xl p-5 shadow-sm space-y-5">
          {" "}
          <div className="flex items-center gap-2 text-xs font-bold text-text-muted uppercase tracking-wider">
            {" "}
            <UserPlus className="w-4 h-4 text-blue-500" />{" "}
            <span>Initiate Asset Custody</span>{" "}
          </div>{" "}
          <form onSubmit={handleCheckout} className="space-y-4">
            {" "}
            <div className="space-y-1">
              {" "}
              <label className="text-[10px] font-bold text-text-muted uppercase">
                Select Available Equipment
              </label>{" "}
              <select
                required
                value={selectedAssetId}
                onChange={(e) => setSelectedAssetId(e.target.value)}
                className="w-full px-3 py-2 bg-background/50 border border-border rounded-xl text-xs outline-none"
              >
                {" "}
                <option value="">-- Choose Asset --</option>{" "}
                {availableAssets.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.id} - {a.name}
                  </option>
                ))}{" "}
              </select>{" "}
            </div>{" "}
            <div className="space-y-1">
              {" "}
              <label className="text-[10px] font-bold text-text-muted uppercase">
                Select Target Recipient Holder
              </label>{" "}
              <select
                required
                value={selectedEmpId}
                onChange={(e) => setSelectedEmpId(e.target.value)}
                className="w-full px-3 py-2 bg-background/50 border border-border rounded-xl text-xs outline-none"
              >
                {" "}
                <option value="">-- Choose Corporate Employee --</option>{" "}
                {employees.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.name} ({e.role})
                  </option>
                ))}{" "}
              </select>{" "}
            </div>{" "}
            <div className="space-y-1">
              {" "}
              <label className="text-[10px] font-bold text-text-muted uppercase">
                Target Office Location
              </label>{" "}
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 bg-background/50 border border-border rounded-xl text-xs outline-none"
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
              className="w-full py-2.5 bg-primary hover:bg-blue-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-sm shadow-blue-500/10 transition-all"
            >
              {" "}
              <ArrowRight className="w-4 h-4" />{" "}
              <span>Validate & Allocate custody</span>{" "}
            </button>{" "}
          </form>{" "}
        </div>{" "}
        {/* Right: Custody Registry Table */}{" "}
        <div className="lg:col-span-8 bg-card border border-border/80 rounded-2xl p-5 shadow-sm space-y-4">
          {" "}
          <div className="flex items-center justify-between">
            {" "}
            <div className="flex items-center gap-2 text-xs font-bold text-text-muted uppercase tracking-wider">
              {" "}
              <ArrowLeftRight className="w-4 h-4 text-emerald-500" />{" "}
              <span>
                Active Capital Allocations ({allocatedAssets.length})
              </span>{" "}
            </div>{" "}
          </div>{" "}
          <div className="overflow-x-auto border border-border rounded-xl">
            {" "}
            <table className="w-full text-left border-collapse">
              {" "}
              <thead>
                {" "}
                <tr className="border-b border-border bg-surface-secondary text-text-muted uppercase text-[9.5px] font-extrabold tracking-wider">
                  {" "}
                  <th className="py-2.5 px-3">Asset ID</th>{" "}
                  <th className="py-2.5 px-3">Product</th>{" "}
                  <th className="py-2.5 px-3">Assigned Custodian</th>{" "}
                  <th className="py-2.5 px-3">Office Hub</th>{" "}
                  <th className="py-2.5 px-3 text-center">Security Status</th>{" "}
                  <th className="py-2.5 px-3 text-right">Action</th>{" "}
                </tr>{" "}
              </thead>{" "}
              <tbody className="divide-y divide-border">
                {" "}
                {allocatedAssets.length > 0 ? (
                  allocatedAssets.map((a) => (
                    <tr
                      key={a.id}
                      className="hover:bg-background/50 text-xs font-medium"
                    >
                      {" "}
                      <td className="py-3 px-3 font-bold text-primary">
                        {" "}
                        {a.id}{" "}
                      </td>{" "}
                      <td className="py-3 px-3 font-bold text-text-primary truncate max-w-[150px]">
                        {" "}
                        {a.name}{" "}
                      </td>{" "}
                      <td className="py-3 px-3">
                        {" "}
                        <div className="flex flex-col">
                          {" "}
                          <span className="font-semibold text-text-primary">
                            {a.holder}
                          </span>{" "}
                          <span className="text-[10px] text-text-muted">
                            {a.department}
                          </span>{" "}
                        </div>{" "}
                      </td>{" "}
                      <td className="py-3 px-3 text-text-muted truncate max-w-[120px]">
                        {" "}
                        {a.location.split("(")[0]}{" "}
                      </td>{" "}
                      <td className="py-3 px-3 text-center">
                        {" "}
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold ${a.status === "Overdue" ? "bg-red-500/10 text-red-600 border border-red-500/10 animate-pulse" : "bg-emerald-500/10 text-emerald-600 border border-emerald-500/10"}`}
                        >
                          {" "}
                          {a.status === "Overdue" ? (
                            <ShieldAlert className="w-3 h-3" />
                          ) : (
                            <CheckCircle className="w-3 h-3" />
                          )}{" "}
                          {a.status === "Overdue"
                            ? "Overdue Custody"
                            : "Safe Custody"}{" "}
                        </span>{" "}
                      </td>{" "}
                      <td className="py-3 px-3 text-right">
                        {" "}
                        <button
                          onClick={() => handleRecall(a.id)}
                          className="py-1 px-2.5 bg-background hover:bg-surface-secondary border border-border text-[10.5px] font-bold text-text-secondary rounded-lg cursor-pointer hover:shadow-xs transition-all"
                        >
                          {" "}
                          Recall Asset{" "}
                        </button>{" "}
                      </td>{" "}
                    </tr>
                  ))
                ) : (
                  <tr>
                    {" "}
                    <td
                      colSpan={6}
                      className="py-12 text-center text-text-muted text-xs font-medium"
                    >
                      {" "}
                      All systems currently stored in warehouse reserves.{" "}
                    </td>{" "}
                  </tr>
                )}{" "}
              </tbody>{" "}
            </table>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};
