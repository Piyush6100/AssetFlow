import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import {
  QrCode,
  ScanLine,
  Laptop,
  RefreshCw,
  CheckCircle,
  Info,
  MapPin,
  User,
  ChevronRight,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
export const QrScannerView: React.FC = () => {
  const { assets, allocateAsset } = useApp();
  const [scanning, setScanning] = useState(false);
  const [scannedAssetId, setScannedAssetId] = useState<string | null>(null);
  const [scanSuccess, setScanSuccess] = useState(false);
  /* Allocation handover states */ const [targetHolder, setTargetHolder] =
    useState("");
  const [targetLocation, setTargetLocation] = useState(
    "San Francisco HQ (Building A)",
  );
  const [successMsg, setSuccessMsg] = useState("");
  useEffect(() => {
    if (successMsg) {
      const timer = setTimeout(() => setSuccessMsg(""), 4000);
      return () => clearTimeout(timer);
    }
  }, [successMsg]);
  const matchedAsset = assets.find((a) => a.id === scannedAssetId);
  const simulateScan = () => {
    setScanning(true);
    setScannedAssetId(null);
    setScanSuccess(false);
    /* Pick a random asset from current database */ setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * assets.length);
      const randomAsset = assets[randomIndex];
      setScannedAssetId(randomAsset.id);
      setScanning(false);
      setScanSuccess(true);
    }, 1800);
  };
  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scannedAssetId || !targetHolder) return;
    allocateAsset(scannedAssetId, targetHolder, null, targetLocation);
    setScanSuccess(false);
    setScannedAssetId(null);
    setSuccessMsg(`Handover credentials dispatched for ${scannedAssetId}.`);
  };
  return (
    <div
      id="qr-scanner-view"
      className="p-6 min-h-screen text-text-primary space-y-6"
    >
      {" "}
      {/* View Header */}{" "}
      <div>
        {" "}
        <h1 className="text-xl font-black tracking-tight text-text-primary flex items-center gap-2">
          {" "}
          QR Scanner Integration{" "}
          <span className="text-[10px] font-bold text-primary bg-blue-500/10 dark:bg-blue-500/20 px-2 py-0.5 rounded-full border border-blue-500/20">
            WASM Engine
          </span>{" "}
        </h1>{" "}
        <p className="text-xs text-text-muted mt-0.5">
          Simulate hardware scans via device camera framework to check items out
          instantly.
        </p>{" "}
      </div>{" "}
      {/* Camera Simulator & Results split */}{" "}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {" "}
        {/* Left: Camera Feed Simulator */}{" "}
        <div className="lg:col-span-6 bg-card border border-border/80 rounded-2xl p-5 shadow-sm space-y-5">
          {" "}
          <div className="flex items-center justify-between">
            {" "}
            <span className="text-xs font-bold text-text-muted uppercase">
              Device Lens Capture
            </span>{" "}
            <span className="text-[9px] font-bold text-emerald-500 px-2 py-0.5 bg-emerald-500/10 rounded-full border border-emerald-500/20 animate-pulse">
              Camera Ready
            </span>{" "}
          </div>{" "}
          {/* Lens View */}{" "}
          <div className="w-full aspect-video rounded-2xl bg-background border border-border overflow-hidden flex flex-col items-center justify-center relative group">
            {" "}
            {/* Camera Corner Borders */}{" "}
            <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-blue-500 rounded-tl-md" />{" "}
            <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-blue-500 rounded-tr-md" />{" "}
            <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-blue-500 rounded-bl-md" />{" "}
            <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-blue-500 rounded-br-md" />{" "}
            {/* Moving Laser line */}{" "}
            {scanning && (
              <div
                className="absolute left-0 right-0 h-0.5 bg-red-500 shadow-[0_0_8px_#ef4444] animate-bounce w-full z-10"
                style={{ top: "35%" }}
              />
            )}{" "}
            {!scanning && !scannedAssetId && (
              <div className="text-center space-y-3 p-4">
                {" "}
                <QrCode className="w-12 h-12 text-text-secondary dark:text-text-muted mx-auto animate-pulse" />{" "}
                <p className="text-xs text-text-muted">
                  Position the asset's QR sticker inside the viewport box.
                </p>{" "}
              </div>
            )}{" "}
            {scanning && (
              <div className="text-center space-y-3 p-4 animate-pulse">
                {" "}
                <ScanLine className="w-10 h-10 text-blue-500 mx-auto" />{" "}
                <p className="text-xs text-blue-400 font-mono">
                  Decoding QR raw bits...
                </p>{" "}
              </div>
            )}{" "}
            {scannedAssetId && scanSuccess && (
              <div className="text-center space-y-3 p-4 animate-in zoom-in-95">
                {" "}
                <CheckCircle className="w-11 h-11 text-emerald-400 mx-auto" />{" "}
                <p className="text-xs text-emerald-400 font-bold font-mono">
                  Matched: {scannedAssetId}
                </p>{" "}
              </div>
            )}{" "}
          </div>{" "}
          <button
            onClick={simulateScan}
            disabled={scanning}
            className="w-full py-2.5 bg-primary hover:bg-blue-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-sm disabled:opacity-50 transition-all"
          >
            {" "}
            <RefreshCw
              className={`w-4 h-4 ${scanning ? "animate-spin" : ""}`}
            />{" "}
            <span>
              {scanning
                ? "Calibrating Sensors..."
                : "Trigger Auto Hardware Scan"}
            </span>{" "}
          </button>{" "}
        </div>{" "}
        {/* Right: Detected Asset Handover & Metadata Panel */}{" "}
        <div className="lg:col-span-6 bg-card border border-border/80 rounded-2xl p-5 shadow-sm">
          {" "}
          <div className="flex items-center gap-1.5 text-xs font-bold text-text-muted uppercase mb-4">
            {" "}
            <Info className="w-4 h-4" />{" "}
            <span>Scanner Validation Yield</span>{" "}
          </div>{" "}
          {matchedAsset ? (
            <div className="space-y-5 animate-in fade-in duration-200">
              {" "}
              {/* Asset Snapshot Card */}{" "}
              <div className="p-4 rounded-xl bg-background border border-border/50 flex gap-4 items-center">
                {" "}
                <img
                  src={matchedAsset.imageUrl}
                  alt={matchedAsset.name}
                  className="w-12 h-12 rounded-lg object-cover"
                />{" "}
                <div className="flex-1 min-w-0">
                  {" "}
                  <span className="text-[10px] font-black text-primary bg-blue-500/10 px-1.5 py-0.5 rounded">
                    {" "}
                    {matchedAsset.id}{" "}
                  </span>{" "}
                  <h3 className="text-xs font-bold text-text-primary truncate mt-1">
                    {" "}
                    {matchedAsset.name}{" "}
                  </h3>{" "}
                  <p className="text-[10px] text-text-muted mt-0.5">
                    {matchedAsset.category}
                  </p>{" "}
                </div>{" "}
              </div>{" "}
              {/* Status details */}{" "}
              <div className="grid grid-cols-2 gap-4 text-xs">
                {" "}
                <div className="space-y-0.5">
                  {" "}
                  <span className="text-[10px] text-text-muted uppercase font-bold">
                    Hold Status
                  </span>{" "}
                  <span className="font-semibold block">
                    {matchedAsset.status}
                  </span>{" "}
                </div>{" "}
                <div className="space-y-0.5">
                  {" "}
                  <span className="text-[10px] text-text-muted uppercase font-bold">
                    Physical Condition
                  </span>{" "}
                  <span className="font-semibold block">
                    {matchedAsset.condition}
                  </span>{" "}
                </div>{" "}
              </div>{" "}
              {/* Quick handover form */}{" "}
              <form
                onSubmit={handleCheckout}
                className="p-4 rounded-xl border border-border space-y-4"
              >
                {" "}
                <div className="flex items-center justify-between">
                  {" "}
                  <span className="text-xs font-bold text-text-secondary">
                    Scan Check-Out / Handover
                  </span>{" "}
                  <span className="text-[9px] font-bold text-blue-500 uppercase tracking-widest">
                    Deploy Resource
                  </span>{" "}
                </div>{" "}
                <div className="space-y-1">
                  {" "}
                  <label className="text-[9px] font-bold text-text-muted uppercase">
                    Target Holder
                  </label>{" "}
                  <input
                    type="text"
                    required
                    value={targetHolder}
                    onChange={(e) => setTargetHolder(e.target.value)}
                    placeholder="e.g. Liam Murphy (Operations)"
                    className="w-full px-2.5 py-1.5 bg-card border border-border rounded-xl text-xs outline-none"
                  />{" "}
                </div>{" "}
                <div className="space-y-1">
                  {" "}
                  <label className="text-[9px] font-bold text-text-muted uppercase">
                    Target Facility
                  </label>{" "}
                  <select
                    value={targetLocation}
                    onChange={(e) => setTargetLocation(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-card border border-border rounded-xl text-xs outline-none"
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
                  className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl cursor-pointer"
                >
                  {" "}
                  Finalize Scanning Checkout{" "}
                </button>{" "}
              </form>{" "}
            </div>
          ) : (
            <div className="py-20 text-center text-text-muted text-xs font-semibold">
              {" "}
              <QrCode className="w-10 h-10 mx-auto text-text-secondary mb-3" />{" "}
              Position camera lens & scan an item to populate calibration
              results here.{" "}
            </div>
          )}{" "}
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
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              {" "}
              <QrCode className="w-4 h-4" />{" "}
            </div>{" "}
            <div className="flex-1 min-w-0">
              {" "}
              <span className="text-xs font-bold block">
                QR Handover Executed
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
