import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  Settings,
  User,
  Shield,
  Key,
  Eye,
  EyeOff,
  CheckCircle,
  RefreshCw,
} from "lucide-react";
export const SettingsView: React.FC = () => {
  const {
    user,
    darkMode,
    setDarkMode,
    language,
    setLanguage,
    resetToDefaultData,
  } = useApp();
  const [userName, setUserName] = useState(user?.name || "Sarah Jenkins");
  const [userEmail, setUserEmail] = useState(
    user?.email || "sarah.jenkins@acme.com",
  );
  /* API Secrets config */ const [apiKey, setApiKey] = useState(
    "••••••••••••••••••••••••",
  );
  const [showKey, setShowKey] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg("Profile configuration updated successfully.");
    setTimeout(() => setSuccessMsg(""), 3000);
  };
  const handleReset = () => {
    if (
      confirm(
        "Reset local database back to seed template defaults? This will wipe all changes.",
      )
    ) {
      resetToDefaultData();
      setSuccessMsg("Database wiped. Factory seed data loaded.");
      setTimeout(() => setSuccessMsg(""), 4000);
    }
  };
  return (
    <div
      id="settings-view"
      className="p-6 min-h-screen text-text-primary space-y-6"
    >
      {" "}
      {/* View Header */}{" "}
      <div>
        {" "}
        <h1 className="text-xl font-black tracking-tight text-text-primary flex items-center gap-2">
          {" "}
          Global Settings & Configuration{" "}
          <span className="text-[10px] font-bold text-text-secondary bg-surface-secondary/50 px-2 py-0.5 rounded-full border border-border/20">
            System V1.0
          </span>{" "}
        </h1>{" "}
        <p className="text-xs text-text-muted mt-0.5">
          Enforce account constraints, secure API credentials, and toggle system
          themes.
        </p>{" "}
      </div>{" "}
      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center gap-2 text-xs">
          {" "}
          <CheckCircle className="w-4.5 h-4.5" /> <span>{successMsg}</span>{" "}
        </div>
      )}{" "}
      {/* Settings Grid split */}{" "}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {" "}
        {/* Left Side Settings Form */}{" "}
        <div className="lg:col-span-8 bg-card border border-border/80 rounded-2xl p-6 shadow-sm space-y-6">
          {" "}
          {/* Section 1: User details */}{" "}
          <form onSubmit={handleProfileSave} className="space-y-4">
            {" "}
            <div className="flex items-center gap-2 border-b border-border pb-2">
              {" "}
              <User className="w-4.5 h-4.5 text-blue-500" />{" "}
              <span className="text-xs font-black uppercase tracking-wider">
                Profile Credentials
              </span>{" "}
            </div>{" "}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {" "}
              <div className="space-y-1">
                {" "}
                <label className="text-[10px] font-bold text-text-muted uppercase">
                  Operator Name
                </label>{" "}
                <input
                  type="text"
                  required
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full px-3 py-1.5 bg-background border border-border rounded-xl text-xs outline-none"
                />{" "}
              </div>{" "}
              <div className="space-y-1">
                {" "}
                <label className="text-[10px] font-bold text-text-muted uppercase">
                  Registered Email
                </label>{" "}
                <input
                  type="email"
                  required
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  className="w-full px-3 py-1.5 bg-background border border-border rounded-xl text-xs outline-none"
                />{" "}
              </div>{" "}
            </div>{" "}
            <button
              type="submit"
              className="py-1.5 px-3 bg-primary hover:bg-blue-500 text-white text-xs font-bold rounded-xl cursor-pointer"
            >
              {" "}
              Update Credentials{" "}
            </button>{" "}
          </form>{" "}
          {/* Section 2: API Keys Secrets */}{" "}
          <div className="space-y-4">
            {" "}
            <div className="flex items-center gap-2 border-b border-border pb-2">
              {" "}
              <Key className="w-4.5 h-4.5 text-indigo-500" />{" "}
              <span className="text-xs font-black uppercase tracking-wider">
                Master API Secrets
              </span>{" "}
            </div>{" "}
            <p className="text-[11px] text-text-muted leading-normal">
              {" "}
              These credentials authenticate server-side requests with Gemini
              LLM systems. Never share secret hashes. Defined securely
              in`.env.example`.{" "}
            </p>{" "}
            <div className="space-y-1 max-w-md">
              {" "}
              <label className="text-[10px] font-bold text-text-muted uppercase">
                GEMINI_API_KEY secret
              </label>{" "}
              <div className="relative">
                {" "}
                <input
                  type={showKey ? "text" : "password"}
                  disabled
                  value={apiKey}
                  className="w-full pl-3 pr-10 py-1.5 bg-background border border-border rounded-xl text-xs outline-none text-text-muted font-mono"
                />{" "}
                <button
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary"
                >
                  {" "}
                  {showKey ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}{" "}
                </button>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          {/* Section 3: State Reset */}{" "}
          <div className="space-y-3.5 border-t border-border pt-5">
            {" "}
            <div className="flex items-center gap-2">
              {" "}
              <Shield className="w-4.5 h-4.5 text-red-500" />{" "}
              <span className="text-xs font-black uppercase tracking-wider text-red-500">
                Factory Diagnostic Reset
              </span>{" "}
            </div>{" "}
            <p className="text-[11px] text-text-muted leading-normal">
              {" "}
              Clear all customized allocations, maintenance boards, or
              registered equipment to reload factory seat seeding
              templates.{" "}
            </p>{" "}
            <button
              onClick={handleReset}
              className="py-1.5 px-3 bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 text-xs font-bold rounded-xl cursor-pointer flex items-center gap-1.5"
            >
              {" "}
              <RefreshCw className="w-3.5 h-3.5" />{" "}
              <span>Perform Factory Reset</span>{" "}
            </button>{" "}
          </div>{" "}
        </div>{" "}
        {/* Right Side Settings Info */}{" "}
        <div className="lg:col-span-4 space-y-6">
          {" "}
          <div className="p-5 bg-card border border-border/80 rounded-2xl shadow-sm space-y-4">
            {" "}
            <div className="flex items-center gap-1.5 text-xs font-bold text-text-muted uppercase">
              {" "}
              <Settings className="w-4.5 h-4.5 text-blue-500" />{" "}
              <span>Workspace Preferences</span>{" "}
            </div>{" "}
            <div className="space-y-3.5 text-xs">
              {" "}
              <div className="space-y-1">
                {" "}
                <span className="text-[10px] text-text-muted block font-bold uppercase">
                  Language Selection
                </span>{" "}
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-background border border-border rounded-xl text-xs outline-none"
                >
                  {" "}
                  <option value="en">English (US)</option>{" "}
                  <option value="es">Español (ES)</option>{" "}
                  <option value="de">Deutsch (DE)</option>{" "}
                  <option value="jp">日本語 (JP)</option>{" "}
                </select>{" "}
              </div>{" "}
              <div className="space-y-1.5 pt-2">
                {" "}
                <span className="text-[10px] text-text-muted block font-bold uppercase">
                  Interface Mode
                </span>{" "}
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="w-full py-1.5 bg-background border border-border rounded-xl text-xs font-bold text-text-secondary cursor-pointer text-center"
                >
                  {" "}
                  Switch to {darkMode ? "Light Theme" : "Dark Theme"}{" "}
                </button>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};
