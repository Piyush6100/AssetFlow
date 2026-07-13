import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import {
  ShieldCheck,
  Calendar,
  CheckSquare,
  PlusCircle,
  AlertCircle,
  FileText,
  UploadCloud,
  Info,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
export const AuditView: React.FC = () => {
  const { assets, audits, createAudit, resolveAuditDiscrepancy } = useApp();
  const [title, setTitle] = useState("");
  const [auditor, setAuditor] = useState("");
  const [selectedAssetIds, setSelectedAssetIds] = useState<string[]>([]);
  const [activeAuditTab, setActiveAuditTab] = useState<
    "checklist" | "evidence"
  >("checklist");
  /* Evidence states */ const [selectedAuditId, setSelectedAuditId] =
    useState("");
  const [evidenceText, setEvidenceText] = useState("");
  const [fileUploaded, setFileUploaded] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  useEffect(() => {
    if (successMsg) {
      const timer = setTimeout(() => setSuccessMsg(""), 4000);
      return () => clearTimeout(timer);
    }
  }, [successMsg]);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !auditor || selectedAssetIds.length === 0) return;
    createAudit(title, auditor, selectedAssetIds);
    setTitle("");
    setAuditor("");
    setSelectedAssetIds([]);
    setSuccessMsg("Audit campaign initiated and assigned to target inspector.");
  };
  const handleEvidenceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAuditId || !evidenceText) return;
    resolveAuditDiscrepancy(selectedAuditId, evidenceText);
    setEvidenceText("");
    setFileUploaded(false);
    setSelectedAuditId("");
    setSuccessMsg(
      "Signed compliance evidence uploaded securely. State updated.",
    );
  };
  return (
    <div
      id="compliance-audits-view"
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
            Regulatory Compliance Audits{" "}
            <span className="text-[10px] font-bold text-red-600 dark:text-red-400 bg-red-500/10 dark:bg-red-500/20 px-2 py-0.5 rounded-full border border-red-500/20">
              SOC-2 Guard
            </span>{" "}
          </h1>{" "}
          <p className="text-xs text-text-muted mt-0.5">
            Initialize stocktakes, upload diagnostic evidence, and verify
            discrepancies under audit regulations.
          </p>{" "}
        </div>{" "}
        <div className="flex bg-surface-secondary p-1 rounded-xl border border-border">
          {" "}
          <button
            onClick={() => setActiveAuditTab("checklist")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${activeAuditTab === "checklist" ? "bg-card text-text-primary shadow-sm" : "text-text-muted hover:text-text-primary"}`}
          >
            {" "}
            Compliance Pipelines ({audits.length}){" "}
          </button>{" "}
          <button
            onClick={() => setActiveAuditTab("evidence")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${activeAuditTab === "evidence" ? "bg-card text-text-primary shadow-sm" : "text-text-muted hover:text-text-primary"}`}
          >
            {" "}
            Upload Evidence{" "}
          </button>{" "}
        </div>{" "}
      </div>{" "}
      <AnimatePresence mode="wait">
        {" "}
        {activeAuditTab === "checklist" && (
          <motion.div
            key="checklist-pane"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {" "}
            {/* Left: Initiate stocktake Form */}{" "}
            <div className="lg:col-span-4 bg-card border border-border/80 rounded-2xl p-5 shadow-sm space-y-4">
              {" "}
              <div className="flex items-center gap-1.5 text-xs font-bold text-text-muted uppercase">
                {" "}
                <ShieldCheck className="w-4 h-4 text-red-500" />{" "}
                <span>Initiate Stocktake Campaign</span>{" "}
              </div>{" "}
              <form onSubmit={handleSubmit} className="space-y-4">
                {" "}
                <div className="space-y-1">
                  {" "}
                  <label className="text-[10px] font-bold text-text-muted uppercase">
                    Audit Title / Scope
                  </label>{" "}
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Q4 Server Hardware Check"
                    className="w-full px-2.5 py-1.5 bg-background border border-border rounded-xl text-xs outline-none focus:border-blue-500"
                  />{" "}
                </div>{" "}
                <div className="space-y-1">
                  {" "}
                  <label className="text-[10px] font-bold text-text-muted uppercase">
                    Assigned SOC Auditor
                  </label>{" "}
                  <input
                    type="text"
                    required
                    value={auditor}
                    onChange={(e) => setAuditor(e.target.value)}
                    placeholder="e.g. Liam Murphy (Operations)"
                    className="w-full px-2.5 py-1.5 bg-background border border-border rounded-xl text-xs outline-none focus:border-blue-500"
                  />{" "}
                </div>{" "}
                <div className="space-y-1.5">
                  {" "}
                  <label className="text-[10px] font-bold text-text-muted uppercase">
                    Select Target Assets (qty)
                  </label>{" "}
                  <div className="max-h-36 overflow-y-auto border border-border bg-background rounded-xl p-2.5 space-y-2">
                    {" "}
                    {assets.map((a) => (
                      <label
                        key={a.id}
                        className="flex items-center gap-2 text-xs font-semibold cursor-pointer"
                      >
                        {" "}
                        <input
                          type="checkbox"
                          checked={selectedAssetIds.includes(a.id)}
                          onChange={(e) => {
                            if (e.target.checked)
                              setSelectedAssetIds([...selectedAssetIds, a.id]);
                            else
                              setSelectedAssetIds(
                                selectedAssetIds.filter((id) => id !== a.id),
                              );
                          }}
                          className="rounded border-border text-primary focus:ring-blue-500"
                        />{" "}
                        <span className="text-blue-500 font-mono">{a.id}</span>{" "}
                        <span className="text-text-muted truncate max-w-[150px] font-medium">
                          - {a.name}
                        </span>{" "}
                      </label>
                    ))}{" "}
                  </div>{" "}
                </div>{" "}
                <button
                  type="submit"
                  className="w-full py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                >
                  {" "}
                  <PlusCircle className="w-4 h-4" />{" "}
                  <span>Initialize SOC Campaign</span>{" "}
                </button>{" "}
              </form>{" "}
            </div>{" "}
            {/* Right: Active Campaigns Progress Board */}{" "}
            <div className="lg:col-span-8 bg-card border border-border/80 rounded-2xl p-5 shadow-sm space-y-4">
              {" "}
              <div className="flex items-center gap-1.5 text-xs font-bold text-text-muted uppercase">
                {" "}
                <CheckSquare className="w-4 h-4 text-emerald-500" />{" "}
                <span>Active stocktakes progress logs</span>{" "}
              </div>{" "}
              <div className="space-y-4">
                {" "}
                {audits.map((au) => (
                  <div
                    key={au.id}
                    className="p-4 rounded-xl border border-border hover:border-border bg-background/20 space-y-3"
                  >
                    {" "}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      {" "}
                      <div className="space-y-0.5">
                        {" "}
                        <span className="text-[10px] text-red-500 font-bold bg-red-500/10 px-1.5 py-0.5 rounded">
                          {" "}
                          SOC ID: {au.id}{" "}
                        </span>{" "}
                        <h3 className="text-xs font-black text-text-primary mt-1">
                          {" "}
                          {au.title}{" "}
                        </h3>{" "}
                      </div>{" "}
                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${au.status === "Closed" ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" : "bg-orange-500/10 text-orange-600 border-orange-500/20 animate-pulse"}`}
                      >
                        {" "}
                        {au.status}{" "}
                      </span>{" "}
                    </div>{" "}
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      {" "}
                      <div>
                        {" "}
                        <span className="text-[9.5px] text-text-muted uppercase font-bold">
                          Assigned Auditor
                        </span>{" "}
                        <span className="font-semibold block">
                          {au.auditor}
                        </span>{" "}
                      </div>{" "}
                      <div>
                        {" "}
                        <span className="text-[9.5px] text-text-muted uppercase font-bold">
                          Asset Discrepancies
                        </span>{" "}
                        <span className="font-bold text-orange-500 block">
                          {" "}
                          {au.discrepancyCount} flags{" "}
                        </span>{" "}
                      </div>{" "}
                    </div>{" "}
                    {/* Progress bar */}{" "}
                    <div className="space-y-1.5">
                      {" "}
                      <div className="flex justify-between text-[10px] font-bold text-text-muted uppercase">
                        {" "}
                        <span>Inspection Progress</span>{" "}
                        <span>{au.progress}%</span>{" "}
                      </div>{" "}
                      <div className="w-full bg-surface-secondary h-1.5 rounded-full overflow-hidden">
                        {" "}
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${au.progress}%` }}
                        />{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>
                ))}{" "}
              </div>{" "}
            </div>{" "}
          </motion.div>
        )}{" "}
        {activeAuditTab === "evidence" && (
          <motion.div
            key="evidence-pane"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="bg-card border border-border/80 rounded-2xl p-6 shadow-sm max-w-xl mx-auto space-y-5"
          >
            {" "}
            <div className="flex items-center gap-1.5 text-xs font-bold text-text-muted uppercase">
              {" "}
              <UploadCloud className="w-4.5 h-4.5 text-blue-500" />{" "}
              <span>Upload Regulatory Compliance Signed Evidence</span>{" "}
            </div>{" "}
            <form onSubmit={handleEvidenceSubmit} className="space-y-4">
              {" "}
              <div className="space-y-1">
                {" "}
                <label className="text-[10px] font-bold text-text-muted uppercase">
                  Select Target SOC Audit
                </label>{" "}
                <select
                  required
                  value={selectedAuditId}
                  onChange={(e) => setSelectedAuditId(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-background border border-border rounded-xl text-xs outline-none"
                >
                  {" "}
                  <option value="">-- Choose Campaign --</option>{" "}
                  {audits.map((au) => (
                    <option key={au.id} value={au.id}>
                      {au.title} ({au.id})
                    </option>
                  ))}{" "}
                </select>{" "}
              </div>{" "}
              <div className="space-y-1">
                {" "}
                <label className="text-[10px] font-bold text-text-muted uppercase">
                  Physical Verification Notes / Evidence Summary
                </label>{" "}
                <textarea
                  required
                  rows={3}
                  value={evidenceText}
                  onChange={(e) => setEvidenceText(e.target.value)}
                  placeholder="Declare evidence matching serial registrations, condition verified, etc..."
                  className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none resize-none"
                />{" "}
              </div>{" "}
              {/* Simulated file upload area */}{" "}
              <div
                onClick={() => setFileUploaded(true)}
                className="border border-dashed border-border/80 hover:bg-background/50 p-6 rounded-xl text-center cursor-pointer space-y-1 transition-all"
              >
                {" "}
                <UploadCloud className="w-8 h-8 text-text-secondary mx-auto" />{" "}
                <p className="text-xs font-bold text-text-secondary">
                  {" "}
                  {fileUploaded
                    ? "✅ Signed_Asset_Evidence_PDF.bin ready."
                    : "Drag & drop signed diagnostic sheet or click to upload PDF"}{" "}
                </p>{" "}
                <span className="text-[9.5px] text-text-muted block">
                  Maximum file size: 10MB
                </span>{" "}
              </div>{" "}
              <button
                type="submit"
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
              >
                {" "}
                <ShieldCheck className="w-4 h-4" />{" "}
                <span>Log Legal Evidence Certificate</span>{" "}
              </button>{" "}
            </form>{" "}
          </motion.div>
        )}{" "}
      </AnimatePresence>{" "}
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
            <div className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center shrink-0">
              {" "}
              <ShieldCheck className="w-4 h-4" />{" "}
            </div>{" "}
            <div className="flex-1 min-w-0">
              {" "}
              <span className="text-xs font-bold block">
                SOC Compliance Logged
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
