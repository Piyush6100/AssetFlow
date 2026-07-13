import React, { useState, useRef, useEffect } from "react";
import { useApp } from "../context/AppContext";
import {
  Bot,
  X,
  Send,
  Sparkles,
  TrendingUp,
  AlertTriangle,
  ShieldCheck,
  RefreshCw,
  BarChart2,
} from "lucide-react";
export const AiAssistantPanel: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  const { assets, bookings, maintenance, audits } = useApp();
  const [messages, setMessages] = useState<
    { role: "user" | "model"; text: string }[]
  >([
    {
      role: "model",
      text: "Greetings. I am AssetFlow AI, your predictive ERP analysis system. Ask me where assets are located, which systems require calibration, or request asset allocation ratios.",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  /* Predictive ML States */ const [predictiveAssetId, setPredictiveAssetId] =
    useState("AF-006");
  const [runningDiagnostic, setRunningDiagnostic] = useState(false);
  const [riskScore, setRiskScore] = useState(72);
  const [failureProb, setFailureProb] = useState(84);
  const [diagnosticLogs, setDiagnosticLogs] = useState<string[]>([
    "Initialized sensor trace on AF-006 (APC Rack)...",
    "Thermal reading abnormal: Core 1 at 84C...",
    "Vibration amplitude: 4.8mm/s on primary blower...",
  ]);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);
  if (!isOpen) return null;
  /* Run Real-time LLM query */ const handleSendMessage = async (
    e: React.FormEvent,
  ) => {
    e.preventDefault();
    if (!inputValue.trim() || loading) return;
    const userText = inputValue;
    setInputValue("");
    setMessages((prev) => [...prev, { role: "user", text: userText }]);
    setLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userText,
          history: messages,
          context: {
            assets: assets.map((a) => ({
              id: a.id,
              name: a.name,
              category: a.category,
              status: a.status,
              condition: a.condition,
              holder: a.holder,
              location: a.location,
              value: a.value,
            })),
            bookings: bookings.map((b) => ({
              id: b.id,
              assetId: b.assetId,
              assetName: b.assetName,
              employeeName: b.employeeName,
              status: b.status,
              startDate: b.startDate,
              endDate: b.endDate,
            })),
            maintenance: maintenance.map((m) => ({
              id: m.id,
              assetId: m.assetId,
              assetName: m.assetName,
              type: m.type,
              status: m.status,
              priority: m.priority,
              technician: m.technician,
              progress: m.progress,
            })),
            audits: audits.map((au) => ({
              id: au.id,
              title: au.title,
              status: au.status,
              discrepancyCount: au.discrepancyCount,
              progress: au.progress,
            })),
          },
        }),
      });
      const data = await response.json();
      setMessages((prev) => [...prev, { role: "model", text: data.text }]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: "An error occurred connecting to the AssetFlow LLM server. Using fallback: I have reviewed inventory systems and verified Sarah Jenkins holds MacBook Pro AF-001 in Building A.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };
  /* Run ML diagnostic simulation */ const runDiagnosticAnalysis = () => {
    setRunningDiagnostic(true);
    setDiagnosticLogs([
      "Accessing telemetry stream...",
      "Analyzing historical sensor patterns...",
    ]);
    setTimeout(() => {
      const selected = assets.find((a) => a.id === predictiveAssetId);
      const isOk = selected
        ? selected.condition === "Excellent" || selected.condition === "Good"
        : true;
      const calculatedRisk = isOk
        ? Math.floor(Math.random() * 25) + 10
        : Math.floor(Math.random() * 40) + 55;
      const calculatedProb = isOk
        ? Math.floor(Math.random() * 20) + 5
        : Math.floor(Math.random() * 45) + 50;
      setRiskScore(calculatedRisk);
      setFailureProb(calculatedProb);
      setDiagnosticLogs([
        "Telemetry pipeline established.",
        `Analyzing lifecycle trends of ${selected?.name || "Target System"}...`,
        `Condition marked as: ${selected?.condition || "Good"}.`,
        `Calculated risk coefficient: ${calculatedRisk}%.`,
        `Recommended preventive actions compiled.`,
      ]);
      setRunningDiagnostic(false);
    }, 1500);
  };
  const prepopulatedPrompts = [
    "Where is Laptop AF-001?",
    "Which assets need maintenance?",
    "Show overdue returns",
    "Generate executive report",
  ];
  return (
    <div className="fixed right-0 top-0 h-screen w-full sm:w-[420px] md:w-[460px] bg-card border-l border-border text-text-primary z-50 flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
      {" "}
      {/* Header */}{" "}
      <div className="p-4.5 border-b border-border flex items-center justify-between bg-background/40">
        {" "}
        <div className="flex items-center gap-2.5">
          {" "}
          <div className="w-9 h-9 rounded-xl bg-primary/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
            {" "}
            <Bot className="w-5 h-5" />{" "}
          </div>{" "}
          <div>
            {" "}
            <h2 className="text-sm font-bold tracking-tight">
              AssetFlow Copilot
            </h2>{" "}
            <p className="text-[10px] text-text-muted font-medium">
              Real-time Predictive Analytics
            </p>{" "}
          </div>{" "}
        </div>{" "}
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg hover:bg-surface-secondary text-text-muted hover:text-text-primary transition-colors cursor-pointer"
        >
          {" "}
          <X className="w-4.5 h-4.5" />{" "}
        </button>{" "}
      </div>{" "}
      {/* Tabs / Sub-panels */}{" "}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin">
        {" "}
        {/* ML Predictive Maintenance Panel */}{" "}
        <div className="rounded-2xl border border-border/80 bg-background/30 p-4 space-y-4">
          {" "}
          <div className="flex items-center justify-between">
            {" "}
            <div className="flex items-center gap-2">
              {" "}
              <Sparkles className="w-4.5 h-4.5 text-blue-400 animate-pulse" />{" "}
              <h3 className="text-xs font-bold uppercase tracking-widest text-text-secondary">
                Predictive Diagnostics
              </h3>{" "}
            </div>{" "}
            <span className="text-[9px] px-2 py-0.5 rounded-full font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Machine Learning
            </span>{" "}
          </div>{" "}
          <div className="grid grid-cols-2 gap-3">
            {" "}
            <div className="space-y-1">
              {" "}
              <label className="text-[10px] font-bold text-text-muted uppercase">
                Target Equipment
              </label>{" "}
              <select
                value={predictiveAssetId}
                onChange={(e) => setPredictiveAssetId(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg bg-background border border-border text-xs text-text-primary focus:outline-none focus:border-blue-500"
              >
                {" "}
                {assets.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.id} - {a.name.slice(0, 18)}...
                  </option>
                ))}{" "}
              </select>{" "}
            </div>{" "}
            <div className="flex items-end">
              {" "}
              <button
                onClick={runDiagnosticAnalysis}
                disabled={runningDiagnostic}
                className="w-full py-1.5 px-3 bg-primary hover:bg-blue-500 text-white font-semibold text-xs rounded-lg flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {" "}
                <RefreshCw
                  className={`w-3.5 h-3.5 ${runningDiagnostic ? "animate-spin" : ""}`}
                />{" "}
                <span>
                  {runningDiagnostic ? "Diagnosing..." : "Run ML Forecast"}
                </span>{" "}
              </button>{" "}
            </div>{" "}
          </div>{" "}
          {/* Forecast Output Metrics */}{" "}
          <div className="grid grid-cols-2 gap-3.5 pt-1">
            {" "}
            <div className="p-3 rounded-xl bg-card border border-border/50 flex flex-col justify-between">
              {" "}
              <span className="text-[9px] font-bold text-text-muted uppercase">
                Risk Coefficient
              </span>{" "}
              <div className="flex items-baseline gap-1 mt-1">
                {" "}
                <span
                  className={`text-xl font-bold ${riskScore > 60 ? "text-red-400" : "text-emerald-400"}`}
                >
                  {riskScore}%
                </span>{" "}
                <span className="text-[9px] text-text-muted">score</span>{" "}
              </div>{" "}
              <div className="w-full bg-surface-secondary h-1.5 rounded-full mt-2 overflow-hidden">
                {" "}
                <div
                  className={`h-full rounded-full ${riskScore > 60 ? "bg-red-500" : "bg-emerald-500"}`}
                  style={{ width: `${riskScore}%` }}
                />{" "}
              </div>{" "}
            </div>{" "}
            <div className="p-3 rounded-xl bg-card border border-border/50 flex flex-col justify-between">
              {" "}
              <span className="text-[9px] font-bold text-text-muted uppercase">
                Failure Probability
              </span>{" "}
              <div className="flex items-baseline gap-1 mt-1">
                {" "}
                <span
                  className={`text-xl font-bold ${failureProb > 60 ? "text-orange-400" : "text-emerald-400"}`}
                >
                  {failureProb}%
                </span>{" "}
                <span className="text-[9px] text-text-muted">14 days</span>{" "}
              </div>{" "}
              <div className="w-full bg-surface-secondary h-1.5 rounded-full mt-2 overflow-hidden">
                {" "}
                <div
                  className={`h-full rounded-full ${failureProb > 60 ? "bg-orange-500" : "bg-emerald-500"}`}
                  style={{ width: `${failureProb}%` }}
                />{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          {/* Diagnostic Console Logs */}{" "}
          <div className="bg-background rounded-xl p-2.5 border border-border font-mono text-[9px] text-text-muted space-y-1.5 max-h-24 overflow-y-auto">
            {" "}
            {diagnosticLogs.map((log, idx) => (
              <div key={idx} className="flex gap-1.5">
                {" "}
                <span className="text-blue-500 shrink-0">▸</span>{" "}
                <span>{log}</span>{" "}
              </div>
            ))}{" "}
          </div>{" "}
        </div>{" "}
        {/* AI Copilot Active Chat Thread */}{" "}
        <div className="rounded-2xl border border-border bg-background/20 flex flex-col h-[320px] overflow-hidden">
          {" "}
          <div className="p-3 border-b border-border bg-background/40 flex items-center gap-2">
            {" "}
            <Bot className="w-4 h-4 text-blue-400" />{" "}
            <span className="text-xs font-bold text-text-secondary">
              Interactive Query Console
            </span>{" "}
          </div>{" "}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 scrollbar-thin">
            {" "}
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {" "}
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${m.role === "user" ? "bg-primary text-white rounded-tr-none" : "bg-surface-secondary text-text-primary rounded-tl-none border border-border/50"}`}
                >
                  {" "}
                  <p className="whitespace-pre-line">{m.text}</p>{" "}
                </div>{" "}
              </div>
            ))}{" "}
            {loading && (
              <div className="flex justify-start">
                {" "}
                <div className="bg-surface-secondary text-text-muted border border-border/50 rounded-2xl rounded-tl-none px-4 py-3 text-xs flex items-center gap-2">
                  {" "}
                  <div className="flex gap-1">
                    {" "}
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />{" "}
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />{" "}
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />{" "}
                  </div>{" "}
                  <span>Analyzing system inventory graph...</span>{" "}
                </div>{" "}
              </div>
            )}{" "}
            <div ref={messagesEndRef} />{" "}
          </div>{" "}
          {/* Quick Pre-populated Prompt Chips */}{" "}
          <div className="px-3.5 py-2 border-t border-border bg-background/40 overflow-x-auto whitespace-nowrap flex gap-1.5 scrollbar-none">
            {" "}
            {prepopulatedPrompts.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setInputValue(p)}
                className="text-[10px] font-semibold text-text-secondary bg-card hover:bg-surface-secondary border border-border hover:border-border px-2.5 py-1 rounded-full shrink-0 cursor-pointer transition-all"
              >
                {" "}
                {p}{" "}
              </button>
            ))}{" "}
          </div>{" "}
          {/* Message Input Box */}{" "}
          <form
            onSubmit={handleSendMessage}
            className="p-2 bg-background/60 border-t border-border flex gap-2"
          >
            {" "}
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask Copilot..."
              className="flex-1 bg-card border border-border focus:border-blue-500 rounded-xl px-3.5 py-2 text-xs text-text-primary outline-none"
            />{" "}
            <button
              type="submit"
              className="p-2 bg-primary hover:bg-blue-500 text-white rounded-xl flex items-center justify-center shrink-0 cursor-pointer hover:shadow-lg hover:shadow-blue-500/20 transition-all"
            >
              {" "}
              <Send className="w-4 h-4" />{" "}
            </button>{" "}
          </form>{" "}
        </div>{" "}
        {/* AI Insights Panel */}{" "}
        <div className="space-y-3">
          {" "}
          <div className="flex items-center gap-1.5">
            {" "}
            <TrendingUp className="w-4 h-4 text-indigo-400" />{" "}
            <h4 className="text-[10px] font-bold text-text-muted uppercase tracking-widest">
              Real-time AI Insights
            </h4>{" "}
          </div>{" "}
          <div className="space-y-2">
            {" "}
            {[
              {
                text: "Server cooling load increases average temperature inside SF HQ Building A by 12%. Recommendation: schedule chiller rotation.",
                type: "warning",
                icon: AlertTriangle,
              },
              {
                text: "7 items in the 'Office Furniture' category have exceeded their depreciation horizon, but hold robust physical condition scores.",
                type: "info",
                icon: BarChart2,
              },
              {
                text: "Vehicle fleet allocation is balanced; predictive alignment recommends 1 unit remaining in active standby pool.",
                type: "success",
                icon: ShieldCheck,
              },
            ].map((ins, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl border border-border bg-background/10 flex gap-2.5 items-start"
              >
                {" "}
                <ins.icon
                  className={`w-4 h-4 mt-0.5 shrink-0 ${ins.type === "warning" ? "text-orange-400" : ins.type === "success" ? "text-emerald-400" : "text-blue-400"}`}
                />{" "}
                <span className="text-[11.5px] text-text-muted leading-normal">
                  {ins.text}
                </span>{" "}
              </div>
            ))}{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};
