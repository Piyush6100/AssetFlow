import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  PlusCircle,
  Info,
  Sparkles,
  Image,
  CheckCircle,
  Smartphone,
} from "lucide-react";
export const AssetRegistrationView: React.FC = () => {
  const { registerAsset, triggerConfetti } = useApp();
  const [name, setName] = useState("");
  const [category, setCategory] = useState("IT & Computing Equipment");
  const [value, setValue] = useState("");
  const [serial, setSerial] = useState("");
  const [location, setLocation] = useState("San Francisco HQ (Building A)");
  const [condition, setCondition] = useState<
    "Excellent" | "Good" | "Fair" | "Poor"
  >("Excellent");
  const [notes, setNotes] = useState("");
  /* Custom specifications table builder */ const [specs, setSpecs] = useState<
    { label: string; value: string }[]
  >([
    { label: "Model Year", value: "2026" },
    { label: "Manufacturer", value: "Apple Inc." },
  ]);
  const [newLabel, setNewLabel] = useState("");
  const [newValue, setNewValue] = useState("");
  const [regSuccess, setRegSuccess] = useState(false);
  const addSpec = () => {
    if (!newLabel || !newValue) return;
    setSpecs([...specs, { label: newLabel, value: newValue }]);
    setNewLabel("");
    setNewValue("");
  };
  const removeSpec = (index: number) => {
    setSpecs(specs.filter((_, i) => i !== index));
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !value) return;
    registerAsset({
      name,
      category,
      value: Number(value),
      serialNumber:
        serial || `SN-${Math.floor(Math.random() * 900000) + 100000}`,
      holder: null,
      department: null,
      location,
      condition,
      imageUrl:
        "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=300&q=80",
      notes:
        notes ||
        "No additional notes. Enrolled via custom registration pipeline.",
      specs,
    });
    setRegSuccess(true);
    setName("");
    setValue("");
    setSerial("");
    setNotes("");
    setTimeout(() => {
      setRegSuccess(false);
    }, 4000);
  };
  return (
    <div
      id="registration-view"
      className="p-6 min-h-screen text-text-primary grid grid-cols-1 lg:grid-cols-12 gap-6"
    >
      {" "}
      {/* Left section: The Registration Form */}{" "}
      <div className="lg:col-span-8 space-y-6">
        {" "}
        <div>
          {" "}
          <h1 className="text-xl font-black tracking-tight text-text-primary flex items-center gap-2">
            {" "}
            Asset Enrollment Workspace{" "}
            <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 dark:bg-indigo-500/20 px-2 py-0.5 rounded-full border border-indigo-500/20">
              Active Session
            </span>{" "}
          </h1>{" "}
          <p className="text-xs text-text-muted mt-0.5">
            Enroll hardware items, declare capital valuations, and generate
            active QR identifiers instantly.
          </p>{" "}
        </div>{" "}
        {regSuccess && (
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center gap-3 animate-in fade-in zoom-in-95">
            {" "}
            <CheckCircle className="w-5 h-5 shrink-0" />{" "}
            <div className="text-xs">
              {" "}
              <span className="font-bold block">
                Asset Enrolled Successfully!
              </span>{" "}
              The equipment is cataloged and QR validation codes are dispatched
              to storage.{" "}
            </div>{" "}
          </div>
        )}{" "}
        <form
          onSubmit={handleSubmit}
          className="p-6 bg-card border border-border/80 rounded-2xl shadow-sm space-y-5"
        >
          {" "}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {" "}
            {/* Asset Name */}{" "}
            <div className="space-y-1">
              {" "}
              <label className="text-[10px] font-bold text-text-muted uppercase">
                Product Designation / Name
              </label>{" "}
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Dell UltraSharp 32 Video Conferencing Monitor"
                className="w-full px-3 py-2 bg-background/50 border border-border rounded-xl text-xs outline-none focus:border-blue-500"
              />{" "}
            </div>{" "}
            {/* Serial Number */}{" "}
            <div className="space-y-1">
              {" "}
              <label className="text-[10px] font-bold text-text-muted uppercase">
                Manufacturer Serial Number (S/N)
              </label>{" "}
              <input
                type="text"
                value={serial}
                onChange={(e) => setSerial(e.target.value)}
                placeholder="e.g. DELL-209415-US"
                className="w-full px-3 py-2 bg-background/50 border border-border rounded-xl text-xs outline-none focus:border-blue-500"
              />{" "}
            </div>{" "}
          </div>{" "}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {" "}
            {/* Category */}{" "}
            <div className="space-y-1">
              {" "}
              <label className="text-[10px] font-bold text-text-muted uppercase">
                Resource Class
              </label>{" "}
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-background/50 border border-border rounded-xl text-xs outline-none"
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
            {/* Valuation */}{" "}
            <div className="space-y-1">
              {" "}
              <label className="text-[10px] font-bold text-text-muted uppercase">
                Acquisition Valuation (USD)
              </label>{" "}
              <input
                type="number"
                required
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="e.g. 1450"
                className="w-full px-3 py-2 bg-background/50 border border-border rounded-xl text-xs outline-none focus:border-blue-500"
              />{" "}
            </div>{" "}
          </div>{" "}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {" "}
            {/* Location */}{" "}
            <div className="space-y-1">
              {" "}
              <label className="text-[10px] font-bold text-text-muted uppercase">
                Target Storage Facility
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
            {/* Condition */}{" "}
            <div className="space-y-1">
              {" "}
              <label className="text-[10px] font-bold text-text-muted uppercase">
                Initial Physical Condition
              </label>{" "}
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as any)}
                className="w-full px-3 py-2 bg-background/50 border border-border rounded-xl text-xs outline-none"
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
          {/* Specs Builder */}{" "}
          <div className="p-4 rounded-xl bg-background/40 border border-border space-y-3">
            {" "}
            <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-text-muted uppercase">
              {" "}
              <Sparkles className="w-3.5 h-3.5 text-blue-500" />{" "}
              <span>Asset Technical Specs (Optional)</span>{" "}
            </div>{" "}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              {" "}
              <div className="sm:col-span-5">
                {" "}
                <input
                  type="text"
                  placeholder="e.g. RAM"
                  value={newLabel}
                  onChange={(e) => setNewLabel(e.target.value)}
                  className="w-full px-3 py-1.5 bg-card border border-border rounded-lg text-xs outline-none"
                />{" "}
              </div>{" "}
              <div className="sm:col-span-5">
                {" "}
                <input
                  type="text"
                  placeholder="e.g. 32GB"
                  value={newValue}
                  onChange={(e) => setNewValue(e.target.value)}
                  className="w-full px-3 py-1.5 bg-card border border-border rounded-lg text-xs outline-none"
                />{" "}
              </div>{" "}
              <div className="sm:col-span-2">
                {" "}
                <button
                  type="button"
                  onClick={addSpec}
                  className="w-full py-1.5 bg-surface-secondary hover:bg-surface-secondary text-white font-bold text-xs rounded-lg cursor-pointer"
                >
                  {" "}
                  Add Spec{" "}
                </button>{" "}
              </div>{" "}
            </div>{" "}
            {/* List current specs */}{" "}
            {specs.length > 0 && (
              <div className="grid grid-cols-2 gap-2 pt-2">
                {" "}
                {specs.map((sp, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2 rounded-lg bg-card border border-border text-xs"
                  >
                    {" "}
                    <div>
                      {" "}
                      <span className="font-bold text-text-muted">
                        {sp.label}:{" "}
                      </span>{" "}
                      <span className="text-text-secondary">
                        {sp.value}
                      </span>{" "}
                    </div>{" "}
                    <button
                      type="button"
                      onClick={() => removeSpec(idx)}
                      className="text-red-500 font-semibold text-[10px] hover:underline"
                    >
                      Delete
                    </button>{" "}
                  </div>
                ))}{" "}
              </div>
            )}{" "}
          </div>{" "}
          {/* Notes */}{" "}
          <div className="space-y-1">
            {" "}
            <label className="text-[10px] font-bold text-text-muted uppercase">
              Regulatory Notes / Description
            </label>{" "}
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Declare warranty boundaries, lease constraints, or custom configuration details..."
              className="w-full px-3 py-2 bg-background/50 border border-border rounded-xl text-xs outline-none resize-none focus:border-blue-500"
            />{" "}
          </div>{" "}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black text-xs rounded-xl shadow-md shadow-blue-500/10 cursor-pointer uppercase tracking-wider transition-all"
          >
            {" "}
            Deploy Hardware Node & Generate QR Tags{" "}
          </button>{" "}
        </form>{" "}
      </div>{" "}
      {/* Right section: Asset Live Card Preview & Device Frame */}{" "}
      <div className="lg:col-span-4 space-y-6">
        {" "}
        <div className="flex items-center gap-1.5">
          {" "}
          <Smartphone className="w-4.5 h-4.5 text-text-muted" />{" "}
          <h3 className="text-xs font-extrabold text-text-muted uppercase tracking-widest">
            Active Device Preview
          </h3>{" "}
        </div>{" "}
        {/* The Frame card */}{" "}
        <div className="rounded-3xl border border-border bg-card p-5 shadow-lg space-y-4 relative overflow-hidden">
          {" "}
          <div className="absolute top-0 right-0 w-24 h-24 rounded-bl-full bg-primary/5 blur-xl" />{" "}
          {/* Live mock image */}{" "}
          <div className="w-full h-40 rounded-2xl bg-surface-secondary overflow-hidden flex items-center justify-center border border-border">
            {" "}
            <Image className="w-12 h-12 text-text-secondary animate-pulse" />{" "}
          </div>{" "}
          <div className="space-y-2">
            {" "}
            <div className="flex items-center justify-between">
              {" "}
              <span className="text-[10px] font-bold text-primary bg-blue-500/10 px-2 py-0.5 rounded">
                {" "}
                AF-XXX{" "}
              </span>{" "}
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                {" "}
                {condition}{" "}
              </span>{" "}
            </div>{" "}
            <h3 className="text-sm font-bold text-text-primary truncate">
              {" "}
              {name || "Untitled Equipment"}{" "}
            </h3>{" "}
            <p className="text-[11px] text-text-muted font-semibold">
              {category}
            </p>{" "}
          </div>{" "}
          <div className="grid grid-cols-2 gap-2 pt-3 border-t border-border text-xs">
            {" "}
            <div>
              {" "}
              <span className="text-[9px] text-text-muted block uppercase">
                Estimated Value
              </span>{" "}
              <span className="font-bold text-text-primary">
                {" "}
                ${value ? Number(value).toLocaleString() : "0"}{" "}
              </span>{" "}
            </div>{" "}
            <div>
              {" "}
              <span className="text-[9px] text-text-muted block uppercase">
                Target Office
              </span>{" "}
              <span className="font-semibold text-text-secondary truncate block">
                {" "}
                {location.split("(")[0]}{" "}
              </span>{" "}
            </div>{" "}
          </div>{" "}
          <div className="p-3 bg-background/40 rounded-xl border border-border flex items-center gap-2.5">
            {" "}
            <Info className="w-4.5 h-4.5 text-text-muted shrink-0" />{" "}
            <p className="text-[10.5px] text-text-muted leading-normal">
              {" "}
              Physical validation tags are dynamically registered in the SF
              master database.{" "}
            </p>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};
