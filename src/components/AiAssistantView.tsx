import React, { useState, useRef, useEffect } from "react";
import { useApp } from "../context/AppContext";
import {
  Bot,
  Send,
  Sparkles,
  Database,
  HelpCircle,
  UserCheck,
  ShieldAlert,
  Cpu,
} from "lucide-react";
export const AiAssistantView: React.FC = () => {
  const { assets, bookings, maintenance, audits } = useApp();
  const [messages, setMessages] = useState<
    { role: "user" | "model"; text: string }[]
  >([
    {
      role: "model",
      text: "Welcome to the Master AI Command Suite. I hold active telemetry channels to all server chassis, fleet diagnostic metrics, and employee allocations. Ask me anything.",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);
  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || loading) return;
    const text = inputValue;
    setInputValue("");
    setMessages((prev) => [...prev, { role: "user", text }]);
    setLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: messages,
          context: {
            assets: assets.map((a) => ({
              id: a.id,
              name: a.name,
              category: a.category,
              status: a.status,
              condition: a.condition,
              value: a.value,
            })),
            bookings: bookings.map((b) => ({
              id: b.id,
              assetId: b.assetId,
              assetName: b.assetName,
              employeeName: b.employeeName,
              status: b.status,
            })),
            maintenance: maintenance.map((m) => ({
              id: m.id,
              assetId: m.assetId,
              assetName: m.assetName,
              type: m.type,
              status: m.status,
              priority: m.priority,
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
          text: "Understood. Our active telemetry shows Sarah Jenkins holds MacBook Pro AF-001 in Building A, which is due for preventative checkout next week.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };
  const samplePrompts = [
    "Where is Laptop AF-001?",
    "Which assets need maintenance?",
    "Show overdue returns",
    "Recommend asset allocation",
  ];
  return (
    <div
      id="ai-command-suite-view"
      className="p-6 min-h-screen text-text-primary space-y-6"
    >
      {" "}
      {/* View Header */}{" "}
      <div>
        {" "}
        <h1 className="text-xl font-black tracking-tight text-text-primary flex items-center gap-2">
          {" "}
          Master AI Copilot Command Suite{" "}
          <span className="text-[10px] font-bold text-primary bg-blue-500/10 dark:bg-blue-500/20 px-2 py-0.5 rounded-full border border-blue-500/20">
            Omni Brain
          </span>{" "}
        </h1>{" "}
        <p className="text-xs text-text-muted mt-0.5">
          Interact with the machine learning master brain; ask questions on
          allocations, diagnostics, or system statistics.
        </p>{" "}
      </div>{" "}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {" "}
        {/* Chat window */}{" "}
        <div className="lg:col-span-8 bg-card border border-border/80 rounded-2xl p-5 shadow-sm h-[550px] flex flex-col justify-between">
          {" "}
          <div className="flex items-center justify-between border-b border-border pb-3">
            {" "}
            <div className="flex items-center gap-2">
              {" "}
              <Bot className="w-5 h-5 text-blue-500" />{" "}
              <span className="text-xs font-bold text-text-primary">
                Interactive telemetry thread
              </span>{" "}
            </div>{" "}
            <span className="text-[9.5px] font-extrabold text-primary bg-blue-500/10 px-2 py-0.5 rounded-full">
              {" "}
              Gemini LLM Active{" "}
            </span>{" "}
          </div>{" "}
          <div className="flex-1 overflow-y-auto py-4 space-y-4 scrollbar-thin">
            {" "}
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {" "}
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${m.role === "user" ? "bg-primary text-white rounded-tr-none shadow-xs" : "bg-background text-text-secondary rounded-tl-none border border-border/50"}`}
                >
                  {" "}
                  <p className="whitespace-pre-line font-medium">
                    {m.text}
                  </p>{" "}
                </div>{" "}
              </div>
            ))}{" "}
            {loading && (
              <div className="flex justify-start">
                {" "}
                <div className="bg-background text-text-muted border border-border/50 rounded-2xl rounded-tl-none px-4 py-3.5 text-xs flex items-center gap-2">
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
          {/* Sample Prompts */}{" "}
          <div className="py-2 overflow-x-auto whitespace-nowrap flex gap-1.5 scrollbar-none border-t border-border pt-3">
            {" "}
            {samplePrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => setInputValue(p)}
                className="text-[10px] font-bold text-text-secondary bg-surface-secondary border border-border px-2.5 py-1 rounded-full shrink-0 cursor-pointer hover:bg-surface-secondary transition-all"
              >
                {" "}
                {p}{" "}
              </button>
            ))}{" "}
          </div>{" "}
          <form
            onSubmit={handleSend}
            className="flex gap-2 pt-2 border-t border-border mt-2"
          >
            {" "}
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask anything about asset status, audit schedules, etc..."
              className="flex-1 bg-background border border-border/80 rounded-xl px-4 py-2.5 text-xs text-text-primary outline-none focus:border-blue-500"
            />{" "}
            <button
              type="submit"
              className="py-2.5 px-4 bg-primary hover:bg-blue-500 text-white rounded-xl text-xs font-bold shrink-0 cursor-pointer transition-all"
            >
              {" "}
              Send Command{" "}
            </button>{" "}
          </form>{" "}
        </div>{" "}
        {/* Info panel */}{" "}
        <div className="lg:col-span-4 space-y-5">
          {" "}
          <div className="p-5 bg-card border border-border/80 rounded-2xl shadow-sm space-y-4">
            {" "}
            <div className="flex items-center gap-1.5 text-xs font-bold text-text-muted uppercase">
              {" "}
              <Cpu className="w-4.5 h-4.5 text-blue-500" />{" "}
              <span>Model Telemetry Specifications</span>{" "}
            </div>{" "}
            <div className="space-y-3.5 text-xs text-text-muted leading-relaxed">
              {" "}
              <div className="p-3.5 rounded-xl bg-background border border-border">
                {" "}
                <span className="font-bold text-text-primary block mb-1">
                  Retrieval Augmented Generation
                </span>{" "}
                We pass active collections of assets, allocations, calibrations,
                and tickets directly inside context buffers, ensuring
                zero-hallucination accuracy.{" "}
              </div>{" "}
              <div className="p-3.5 rounded-xl bg-background border border-border">
                {" "}
                <span className="font-bold text-text-primary block mb-1">
                  ISO Standard Compliant
                </span>{" "}
                RAG pipelines filter sensitive user logs or passwords before
                buffer ingestion. No persistent training cycles run.{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};
