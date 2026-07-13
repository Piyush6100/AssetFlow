import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Asset } from "../types";
import {
  Search,
  Filter,
  Download,
  QrCode,
  Calendar,
  DollarSign,
  User,
  MapPin,
  ClipboardList,
  Wrench,
  Clock,
  History,
  FileText,
  ChevronRight,
  Sparkles,
  Info,
  ExternalLink,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
export const AssetDirectoryView: React.FC = () => {
  const { assets, employees, allocateAsset } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [conditionFilter, setConditionFilter] = useState("All");
  /* Selected asset for Details Drawer */ const [
    drawerAssetId,
    setDrawerAssetId,
  ] = useState<string | null>(null);
  const [isAllocationPanelOpen, setIsAllocationPanelOpen] = useState(false);
  const [allocEmpId, setAllocEmpId] = useState("");
  const [allocLocation, setAllocLocation] = useState(
    "San Francisco HQ (Building A)",
  );
  const selectedAsset = assets.find((a) => a.id === drawerAssetId);
  /* Categories & locations for filtering */ const categories = [
    "All",
    "IT & Computing Equipment",
    "Office Furniture & Design",
    "Facilities & Server Hardware",
    "Media & AV Equipment",
    "HQ Fleet Vehicles",
    "Lab & Diagnostic Gear",
  ];
  const statuses = ["All", "Available", "Allocated", "Maintenance", "Overdue"];
  /* Filtered Assets */ const filteredAssets = assets.filter((a) => {
    const matchesSearch =
      a.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (a.holder &&
        a.holder.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (a.department &&
        a.department.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory =
      categoryFilter === "All" || a.category === categoryFilter;
    const matchesStatus = statusFilter === "All" || a.status === statusFilter;
    const matchesCondition =
      conditionFilter === "All" || a.condition === conditionFilter;
    return (
      matchesSearch && matchesCategory && matchesStatus && matchesCondition
    );
  });
  const exportCSV = () => {
    const headers = [
      "Asset ID,Name,Category,Status,Holder,Department,Location,Value,Condition,Purchase Date,Warranty Expiry,Serial Number\n",
    ];
    const rows = filteredAssets.map(
      (a) =>
        `"${a.id}","${a.name}","${a.category}","${a.status}","${a.holder || ""}","${a.department || ""}","${a.location}",${a.value},"${a.condition}","${a.purchaseDate}","${a.warrantyExpiry}","${a.serialNumber}"`,
    );
    const blob = new Blob([headers.join("") + rows.join("\n")], {
      type: "text/csv",
    });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute(
      "download",
      `AssetFlow_Inventory_${new Date().toISOString().split("T")[0]}.csv`,
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  const handleQuickAllocate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!drawerAssetId || !allocEmpId) return;
    allocateAsset(drawerAssetId, allocEmpId, null, allocLocation);
    setIsAllocationPanelOpen(false);
    setAllocEmpId("");
  };
  return (
    <div
      id="directory-view"
      className="p-6 min-h-screen text-text-primary space-y-6"
    >
      {" "}
      {/* View Header */}{" "}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {" "}
        <div>
          {" "}
          <h1 className="text-xl font-black tracking-tight text-text-primary flex items-center gap-2">
            {" "}
            Asset Master Catalog{" "}
            <span className="text-[10px] font-bold text-primary bg-blue-500/10 dark:bg-blue-500/20 px-2 py-0.5 rounded-full border border-blue-500/20">
              System of Record
            </span>{" "}
          </h1>{" "}
          <p className="text-xs text-text-muted mt-0.5">
            Enforce hardware standards, log serial registrations, and check out
            devices safely.
          </p>{" "}
        </div>{" "}
        <button
          onClick={exportCSV}
          className="py-1.5 px-3 bg-card border border-border hover:border-border text-text-secondary rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs transition-all"
        >
          {" "}
          <Download className="w-4 h-4" />{" "}
          <span>Export Inventory CSV</span>{" "}
        </button>{" "}
      </div>{" "}
      {/* Advanced Filters Panel */}{" "}
      <div className="p-4 bg-card border border-border rounded-2xl shadow-sm space-y-3">
        {" "}
        <div className="flex items-center gap-2 text-xs font-bold text-text-muted uppercase tracking-wider mb-1">
          {" "}
          <Filter className="w-3.5 h-3.5" />{" "}
          <span>Advanced Table Filtering</span>{" "}
        </div>{" "}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {" "}
          {/* Global query input */}{" "}
          <div className="space-y-1">
            {" "}
            <label className="text-[10px] font-bold text-text-muted uppercase">
              Text Search
            </label>{" "}
            <div className="relative">
              {" "}
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />{" "}
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ID, equipment, holder..."
                className="w-full pl-9 pr-3 py-1.5 bg-background border border-border rounded-xl text-xs outline-none focus:border-blue-500"
              />{" "}
            </div>{" "}
          </div>{" "}
          {/* Category selection */}{" "}
          <div className="space-y-1">
            {" "}
            <label className="text-[10px] font-bold text-text-muted uppercase">
              Category
            </label>{" "}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-1.5 bg-background border border-border rounded-xl text-xs outline-none"
            >
              {" "}
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}{" "}
            </select>{" "}
          </div>{" "}
          {/* Status selection */}{" "}
          <div className="space-y-1">
            {" "}
            <label className="text-[10px] font-bold text-text-muted uppercase">
              Current Status
            </label>{" "}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-1.5 bg-background border border-border rounded-xl text-xs outline-none"
            >
              {" "}
              {statuses.map((stat) => (
                <option key={stat} value={stat}>
                  {stat}
                </option>
              ))}{" "}
            </select>{" "}
          </div>{" "}
          {/* Condition selection */}{" "}
          <div className="space-y-1">
            {" "}
            <label className="text-[10px] font-bold text-text-muted uppercase">
              Physical Condition
            </label>{" "}
            <select
              value={conditionFilter}
              onChange={(e) => setConditionFilter(e.target.value)}
              className="w-full px-3 py-1.5 bg-background border border-border rounded-xl text-xs outline-none"
            >
              {" "}
              {["All", "Excellent", "Good", "Fair", "Poor"].map((con) => (
                <option key={con} value={con}>
                  {con}
                </option>
              ))}{" "}
            </select>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      {/* Main Data Grid */}{" "}
      <div className="bg-card border border-border/80 rounded-2xl shadow-sm overflow-hidden">
        {" "}
        <div className="overflow-x-auto">
          {" "}
          <table className="w-full text-left border-collapse">
            {" "}
            <thead>
              {" "}
              <tr className="border-b border-border bg-surface-secondary text-text-muted uppercase text-[10px] font-bold tracking-wider">
                {" "}
                <th className="py-3.5 px-4">Asset ID</th>{" "}
                <th className="py-3.5 px-4">Equipment / Product Description</th>{" "}
                <th className="py-3.5 px-4">Class</th>{" "}
                <th className="py-3.5 px-4">Current Status</th>{" "}
                <th className="py-3.5 px-4">Assigned Holder</th>{" "}
                <th className="py-3.5 px-4">Facility / Location</th>{" "}
                <th className="py-3.5 px-4 text-right">Value (USD)</th>{" "}
                <th className="py-3.5 px-4 text-center">Action</th>{" "}
              </tr>{" "}
            </thead>{" "}
            <tbody className="divide-y divide-border">
              {" "}
              {filteredAssets.length > 0 ? (
                filteredAssets.map((asset) => (
                  <tr
                    key={asset.id}
                    onClick={() => setDrawerAssetId(asset.id)}
                    className="hover:bg-background/50 transition-all cursor-pointer group"
                  >
                    {" "}
                    <td className="py-3.5 px-4 font-black text-xs text-primary">
                      {" "}
                      {asset.id}{" "}
                    </td>{" "}
                    <td className="py-3.5 px-4">
                      {" "}
                      <div className="flex items-center gap-3">
                        {" "}
                        <img
                          src={asset.imageUrl}
                          alt={asset.name}
                          className="w-9 h-9 rounded-lg object-cover bg-surface-secondary border border-border"
                        />{" "}
                        <div className="flex flex-col min-w-0">
                          {" "}
                          <span className="text-xs font-bold text-text-primary truncate max-w-[180px] group-hover:text-primary dark:group-hover:text-blue-400">
                            {" "}
                            {asset.name}{" "}
                          </span>{" "}
                          <span className="text-[10px] text-text-muted truncate max-w-[180px] mt-0.5">
                            {" "}
                            S/N: {asset.serialNumber}{" "}
                          </span>{" "}
                        </div>{" "}
                      </div>{" "}
                    </td>{" "}
                    <td className="py-3.5 px-4 text-[11px] font-medium text-text-muted">
                      {" "}
                      {asset.category}{" "}
                    </td>{" "}
                    <td className="py-3.5 px-4">
                      {" "}
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${asset.status === "Available" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20" : asset.status === "Allocated" ? "bg-blue-500/10 text-primary border-blue-500/20" : asset.status === "Maintenance" ? "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20" : "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20"}`}
                      >
                        {" "}
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${asset.status === "Available" ? "bg-emerald-500" : asset.status === "Allocated" ? "bg-blue-500" : asset.status === "Maintenance" ? "bg-orange-500" : "bg-red-500"}`}
                        />{" "}
                        {asset.status}{" "}
                      </span>{" "}
                    </td>{" "}
                    <td className="py-3.5 px-4">
                      {" "}
                      {asset.holder ? (
                        <div className="flex flex-col">
                          {" "}
                          <span className="text-xs font-semibold text-text-primary">
                            {" "}
                            {asset.holder}{" "}
                          </span>{" "}
                          <span className="text-[10px] text-text-muted">
                            {" "}
                            {asset.department}{" "}
                          </span>{" "}
                        </div>
                      ) : (
                        <span className="text-xs text-text-muted font-medium italic">
                          Unallocated
                        </span>
                      )}{" "}
                    </td>{" "}
                    <td className="py-3.5 px-4 text-[11px] text-text-muted truncate max-w-[150px]">
                      {" "}
                      {asset.location.split("(")[0]}{" "}
                    </td>{" "}
                    <td className="py-3.5 px-4 text-xs font-bold text-text-primary text-right">
                      {" "}
                      ${asset.value.toLocaleString()}{" "}
                    </td>{" "}
                    <td className="py-3.5 px-4 text-center">
                      {" "}
                      <ChevronRight className="w-4.5 h-4.5 text-text-muted group-hover:text-primary dark:group-hover:text-blue-400 transition-colors mx-auto" />{" "}
                    </td>{" "}
                  </tr>
                ))
              ) : (
                <tr>
                  {" "}
                  <td
                    colSpan={8}
                    className="py-12 text-center text-text-muted font-medium text-xs"
                  >
                    {" "}
                    No equipment matched the active filtering criteria.{" "}
                  </td>{" "}
                </tr>
              )}{" "}
            </tbody>{" "}
          </table>{" "}
        </div>{" "}
      </div>{" "}
      {/* ASSET DETAIL COMPREHENSIVE DRAWER */}{" "}
      <AnimatePresence>
        {" "}
        {drawerAssetId && selectedAsset && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-background/60 backdrop-blur-xs z-50 flex justify-end"
            onClick={() => {
              setDrawerAssetId(null);
              setIsAllocationPanelOpen(false);
            }}
          >
            {" "}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="w-full max-w-xl bg-card h-screen shadow-2xl flex flex-col justify-between overflow-y-auto border-l border-border"
              onClick={(e) => e.stopPropagation()}
            >
              {" "}
              {/* Drawer Header */}{" "}
              <div>
                {" "}
                <div className="p-4.5 border-b border-border bg-background/50 flex items-center justify-between">
                  {" "}
                  <div className="flex items-center gap-2.5">
                    {" "}
                    <span className="text-xs font-black text-primary bg-primary/10 px-2 py-0.5 rounded">
                      {" "}
                      {selectedAsset.id}{" "}
                    </span>{" "}
                    <span className="text-xs font-bold text-text-muted uppercase tracking-widest">
                      Metadata Profile
                    </span>{" "}
                  </div>{" "}
                  <button
                    onClick={() => {
                      setDrawerAssetId(null);
                      setIsAllocationPanelOpen(false);
                    }}
                    className="text-xs text-text-muted hover:text-text-primary cursor-pointer"
                  >
                    {" "}
                    Close Profile{" "}
                  </button>{" "}
                </div>{" "}
                {/* Asset Core Details Hero */}{" "}
                <div className="p-6 border-b border-border space-y-4">
                  {" "}
                  <div className="flex gap-4.5 items-start">
                    {" "}
                    <img
                      src={selectedAsset.imageUrl}
                      alt={selectedAsset.name}
                      className="w-20 h-20 rounded-xl object-cover bg-surface-secondary border border-border shadow-sm"
                    />{" "}
                    <div className="flex-1 space-y-1.5 min-w-0">
                      {" "}
                      <h2 className="text-base font-black text-text-primary leading-snug truncate">
                        {" "}
                        {selectedAsset.name}{" "}
                      </h2>{" "}
                      <p className="text-[11px] text-text-muted font-semibold">
                        {selectedAsset.category}
                      </p>{" "}
                      <div className="flex gap-2">
                        {" "}
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${selectedAsset.status === "Available" ? "bg-emerald-500/10 text-emerald-600" : "bg-blue-500/10 text-primary"}`}
                        >
                          {" "}
                          {selectedAsset.status}{" "}
                        </span>{" "}
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-surface-secondary text-text-secondary">
                          {" "}
                          Condition: {selectedAsset.condition}{" "}
                        </span>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                  <div className="grid grid-cols-2 gap-4 pt-3.5 border-t border-border text-xs">
                    {" "}
                    <div className="flex items-center gap-2">
                      {" "}
                      <MapPin className="w-4 h-4 text-text-muted" />{" "}
                      <div>
                        {" "}
                        <span className="text-[10px] text-text-muted block uppercase">
                          Current Location
                        </span>{" "}
                        <span className="font-semibold text-text-secondary truncate max-w-[200px] block">
                          {" "}
                          {selectedAsset.location}{" "}
                        </span>{" "}
                      </div>{" "}
                    </div>{" "}
                    <div className="flex items-center gap-2">
                      {" "}
                      <DollarSign className="w-4 h-4 text-text-muted" />{" "}
                      <div>
                        {" "}
                        <span className="text-[10px] text-text-muted block uppercase">
                          Catalog Valuation
                        </span>{" "}
                        <span className="font-bold text-text-primary">
                          {" "}
                          ${selectedAsset.value.toLocaleString()}{" "}
                        </span>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
                {/* Dynamic QR Display & Actions */}{" "}
                <div className="p-6 border-b border-border flex items-center justify-between gap-6">
                  {" "}
                  <div className="flex-1 space-y-1">
                    {" "}
                    <span className="text-[10px] font-bold text-text-muted uppercase block">
                      Asset QR Validation Tag
                    </span>{" "}
                    <p className="text-[11px] text-text-muted leading-normal">
                      {" "}
                      This cryptographic QR links physical tags directly to this
                      database node. Enrolled in global IT index.{" "}
                    </p>{" "}
                  </div>{" "}
                  <img
                    src={selectedAsset.qrCodeUrl}
                    alt="Asset QR"
                    className="w-16 h-16 rounded border border-border"
                  />{" "}
                </div>{" "}
                {/* Timeline Lifecycle Tab */}{" "}
                <div className="p-6 space-y-4">
                  {" "}
                  <div className="flex items-center gap-1.5">
                    {" "}
                    <History className="w-4 h-4 text-primary" />{" "}
                    <span className="text-xs font-bold text-text-primary">
                      Audit & Allocation Timeline
                    </span>{" "}
                  </div>{" "}
                  <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1 scrollbar-thin">
                    {" "}
                    {selectedAsset.history.map((h, index) => (
                      <div key={h.id} className="relative pl-5 pb-1">
                        {" "}
                        <div className="absolute left-0.5 top-1.5 w-2 h-2 rounded-full bg-blue-500 ring-4 ring-white" />{" "}
                        <div className="flex flex-col gap-0.5">
                          {" "}
                          <div className="flex items-center justify-between">
                            {" "}
                            <span className="text-xs font-bold text-text-primary">
                              {h.title}
                            </span>{" "}
                            <span className="text-[9px] text-text-muted">
                              {h.date}
                            </span>{" "}
                          </div>{" "}
                          <p className="text-[11.5px] text-text-muted leading-relaxed mt-0.5">
                            {h.description}
                          </p>{" "}
                          <span className="text-[9px] text-text-muted mt-1">
                            Logged by {h.user}
                          </span>{" "}
                        </div>{" "}
                      </div>
                    ))}{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              {/* Allocation Handover controls */}{" "}
              <div className="p-5 border-t border-border bg-surface-secondary">
                {" "}
                {isAllocationPanelOpen ? (
                  <form onSubmit={handleQuickAllocate} className="space-y-3.5">
                    {" "}
                    <div className="flex items-center justify-between">
                      {" "}
                      <span className="text-xs font-extrabold text-text-secondary">
                        Set New Assignment
                      </span>{" "}
                      <button
                        type="button"
                        onClick={() => setIsAllocationPanelOpen(false)}
                        className="text-[10px] text-text-muted hover:underline"
                      >
                        Cancel
                      </button>{" "}
                    </div>{" "}
                    <div className="grid grid-cols-2 gap-3">
                      {" "}
                      <div className="space-y-1">
                        {" "}
                        <label className="text-[9px] font-bold text-text-muted uppercase">
                          Holder
                        </label>{" "}
                        <select
                          required
                          value={allocEmpId}
                          onChange={(e) => setAllocEmpId(e.target.value)}
                          className="w-full px-2 py-1.5 bg-card border border-border rounded-xl text-xs outline-none"
                        >
                          {" "}
                          <option value="">-- Select Employee --</option>{" "}
                          {employees.map((e) => (
                            <option key={e.id} value={e.id}>
                              {e.name}
                            </option>
                          ))}{" "}
                        </select>{" "}
                      </div>{" "}
                      <div className="space-y-1">
                        {" "}
                        <label className="text-[9px] font-bold text-text-muted uppercase">
                          Office Location
                        </label>{" "}
                        <select
                          value={allocLocation}
                          onChange={(e) => setAllocLocation(e.target.value)}
                          className="w-full px-2 py-1.5 bg-card border border-border rounded-xl text-xs outline-none"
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
                    </div>{" "}
                    <button
                      type="submit"
                      className="w-full py-1.5 bg-primary hover:bg-blue-500 text-white text-xs font-bold rounded-xl cursor-pointer"
                    >
                      Finalize Dispatch
                    </button>{" "}
                  </form>
                ) : (
                  <div className="flex gap-3">
                    {" "}
                    <button
                      onClick={() => setIsAllocationPanelOpen(true)}
                      className="flex-1 py-2 bg-primary hover:bg-blue-500 text-white font-bold rounded-xl text-xs text-center cursor-pointer shadow-sm shadow-blue-500/10 transition-all"
                    >
                      {" "}
                      Allocate / Dispatch Asset{" "}
                    </button>{" "}
                    <button
                      onClick={() =>
                        allocateAsset(
                          selectedAsset.id,
                          null,
                          null,
                          "San Francisco HQ (Building A)",
                        )
                      }
                      className="px-4 py-2 bg-surface-secondary hover:bg-slate-300 text-text-secondary font-bold rounded-xl text-xs cursor-pointer transition-all"
                    >
                      {" "}
                      Recall / Return Asset{" "}
                    </button>{" "}
                  </div>
                )}{" "}
              </div>{" "}
            </motion.div>{" "}
          </motion.div>
        )}{" "}
      </AnimatePresence>{" "}
    </div>
  );
};
