import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import {
  Bell,
  Search,
  Sun,
  Moon,
  Globe,
  Bot,
  User,
  LogOut,
  Settings,
  HelpCircle,
  Menu,
  ChevronDown,
  Monitor,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
export const Navbar: React.FC<{ onToggleAiPanel: () => void }> = ({
  onToggleAiPanel,
}) => {
  const {
    user,
    logout,
    theme,
    setTheme,
    language,
    setLanguage,
    sidebarCollapsed,
    setSidebarCollapsed,
    notifications,
    markNotificationsAsRead,
    setShowSearch,
  } = useApp();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;
  /* Handle Ctrl+K shortcut */ useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setShowSearch(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setShowSearch]);
  const languages = [
    { code: "en", name: "English (US)" },
    { code: "es", name: "Español (ES)" },
    { code: "de", name: "Deutsch (DE)" },
    { code: "jp", name: "日本語 (JP)" },
  ];
  return (
    <header
      id="navbar-header"
      className="h-[68px] border-b border-border bg-navbar backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-20 select-none"
    >
      {" "}
      {/* Left section: Hamburger (for mobile) & Global Search Trigger */}{" "}
      <div className="flex items-center gap-4">
        {" "}
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="p-1.5 rounded-lg hover:bg-surface-secondary text-text-muted md:hidden"
        >
          {" "}
          <Menu className="w-5 h-5" />{" "}
        </button>{" "}
        {/* Global Search Bar */}{" "}
        <div
          onClick={() => setShowSearch(true)}
          className="hidden sm:flex items-center gap-2.5 px-3 py-1.5 rounded-xl border border-border bg-surface-secondary hover:bg-surface-secondary/70 text-text-muted hover:text-text-muted cursor-pointer w-60 md:w-80 transition-all select-none"
        >
          {" "}
          <Search className="w-4 h-4 text-text-muted" />{" "}
          <span className="text-xs font-medium text-text-muted truncate">
            Search assets, logs, schedules...
          </span>{" "}
          <span className="text-[10px] font-bold text-text-muted border border-border px-1.5 py-0.5 rounded bg-card shadow-xs ml-auto shrink-0">
            {" "}
            Ctrl + K{" "}
          </span>{" "}
        </div>{" "}
      </div>{" "}
      {/* Right section: System Utilities */}{" "}
      <div className="flex items-center gap-3">
        {" "}
        {/* Floating AI Copilot Trigger */}{" "}
        <button
          onClick={onToggleAiPanel}
          className="p-2 rounded-xl bg-primary/10 border border-blue-500/10 hover:bg-primary/20 text-primary transition-all cursor-pointer flex items-center gap-1.5"
          title="Toggle AI Copilot"
        >
          {" "}
          <Bot className="w-4.5 h-4.5" />{" "}
          <span className="hidden lg:inline text-xs font-bold">
            Ask Copilot
          </span>{" "}
        </button>{" "}
        {/* Theme Selector */}{" "}
        <button
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="p-2 rounded-xl hover:bg-surface-secondary text-text-muted hover:text-text-primary transition-all cursor-pointer"
          title={`Theme: ${theme}`}
        >
          {" "}
          {theme === "light" ? (
            <Moon className="w-[18px] h-[18px]" />
          ) : (
            <Sun className="w-[18px] h-[18px]" />
          )}{" "}
        </button>{" "}
        {/* Language Selector */}{" "}
        <div className="relative">
          {" "}
          <button
            onClick={() => {
              setLangOpen(!langOpen);
              setNotifOpen(false);
              setProfileOpen(false);
            }}
            className="p-2 rounded-xl hover:bg-surface-secondary text-text-muted transition-all flex items-center gap-1 cursor-pointer"
          >
            {" "}
            <Globe className="w-[18px] h-[18px]" />{" "}
            <span className="hidden md:inline text-xs font-semibold uppercase">
              {language}
            </span>{" "}
          </button>{" "}
          <AnimatePresence>
            {" "}
            {langOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -8 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className="absolute right-0 mt-2 w-40 rounded-xl border border-border bg-card shadow-lg py-1.5 z-40 origin-top-right"
              >
                {" "}
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLanguage(l.code);
                      setLangOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-1.5 text-xs font-medium flex items-center justify-between ${language === l.code ? "text-primary bg-blue-50/40 dark:bg-blue-950/20 dark:text-blue-400" : "text-text-secondary hover:bg-surface-secondary"}`}
                  >
                    {" "}
                    <span>{l.name}</span>{" "}
                  </button>
                ))}{" "}
              </motion.div>
            )}{" "}
          </AnimatePresence>{" "}
        </div>{" "}
        {/* Notification Center */}{" "}
        <div className="relative">
          {" "}
          <button
            onClick={() => {
              setNotifOpen(!notifOpen);
              setProfileOpen(false);
              setLangOpen(false);
              if (!notifOpen) markNotificationsAsRead();
            }}
            className="p-2 rounded-xl hover:bg-surface-secondary text-text-muted transition-all relative cursor-pointer"
          >
            {" "}
            <Bell className="w-[18px] h-[18px]" />{" "}
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-red-500 border border-white text-[9px] font-extrabold text-white flex items-center justify-center animate-pulse">
                {" "}
                {unreadCount}{" "}
              </span>
            )}{" "}
          </button>{" "}
          <AnimatePresence>
            {" "}
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -8 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className="absolute right-0 mt-2 w-80 rounded-2xl border border-border bg-card shadow-xl py-2 z-40 origin-top-right"
              >
                {" "}
                <div className="px-4.5 py-2 border-b border-border flex items-center justify-between">
                  {" "}
                  <span className="text-xs font-bold text-text-primary">
                    Live Alerts & Logs
                  </span>{" "}
                  <span className="text-[10px] font-bold text-primary bg-blue-50 dark:bg-blue-950/40 px-2 py-0.5 rounded-full">
                    {" "}
                    {notifications.length} alerts{" "}
                  </span>{" "}
                </div>{" "}
                <div className="max-h-64 overflow-y-auto divide-y divide-border">
                  {" "}
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className="p-3.5 hover:bg-background/50 transition-colors flex gap-2.5"
                    >
                      {" "}
                      <div className="mt-0.5">
                        {" "}
                        <div
                          className={`w-2 h-2 rounded-full ${n.type === "alert" ? "bg-red-500" : n.type === "success" ? "bg-emerald-500" : "bg-blue-500"}`}
                        />{" "}
                      </div>{" "}
                      <div className="flex flex-col gap-0.5">
                        {" "}
                        <span className="text-xs font-semibold text-text-primary leading-tight">
                          {n.title}
                        </span>{" "}
                        <span className="text-[10.5px] text-text-muted leading-normal">
                          {n.desc}
                        </span>{" "}
                        <span className="text-[9px] text-text-muted mt-1">
                          {n.date}
                        </span>{" "}
                      </div>{" "}
                    </div>
                  ))}{" "}
                </div>{" "}
              </motion.div>
            )}{" "}
          </AnimatePresence>{" "}
        </div>{" "}
        {/* User Profile Card Dropdown */}{" "}
        {user && (
          <div className="relative">
            {" "}
            <button
              onClick={() => {
                setProfileOpen(!profileOpen);
                setNotifOpen(false);
                setLangOpen(false);
              }}
              className="flex items-center gap-1.5 p-1 rounded-xl hover:bg-surface-secondary transition-all cursor-pointer"
            >
              {" "}
              <img
                src={user.avatar}
                alt={user.name}
                className="w-7.5 h-7.5 rounded-lg object-cover ring-2 ring-blue-500/10"
              />{" "}
              <ChevronDown className="w-3.5 h-3.5 text-text-muted" />{" "}
            </button>{" "}
            <AnimatePresence>
              {" "}
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -8 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute right-0 mt-2 w-56 rounded-2xl border border-border bg-card shadow-xl py-2 z-40 origin-top-right"
                >
                  {" "}
                  <div className="px-4 py-2.5 border-b border-border flex flex-col">
                    {" "}
                    <span className="text-xs font-bold text-text-primary">
                      {user.name}
                    </span>{" "}
                    <span className="text-[10px] text-text-muted truncate mt-0.5">
                      {user.email}
                    </span>{" "}
                  </div>{" "}
                  <div className="p-1 space-y-0.5 border-b border-border">
                    {" "}
                    <button className="w-full text-left px-3 py-1.5 text-xs text-text-secondary hover:bg-surface-secondary rounded-lg flex items-center gap-2">
                      {" "}
                      <User className="w-3.5 h-3.5 text-text-muted" />{" "}
                      <span>My Profile</span>{" "}
                    </button>{" "}
                    <button className="w-full text-left px-3 py-1.5 text-xs text-text-secondary hover:bg-surface-secondary rounded-lg flex items-center gap-2">
                      {" "}
                      <Settings className="w-3.5 h-3.5 text-text-muted" />{" "}
                      <span>Account Settings</span>{" "}
                    </button>{" "}
                    <button className="w-full text-left px-3 py-1.5 text-xs text-text-secondary hover:bg-surface-secondary rounded-lg flex items-center gap-2">
                      {" "}
                      <HelpCircle className="w-3.5 h-3.5 text-text-muted" />{" "}
                      <span>Help Center</span>{" "}
                    </button>{" "}
                  </div>{" "}
                  <div className="p-1">
                    {" "}
                    <button
                      onClick={logout}
                      className="w-full text-left px-3 py-1.5 text-xs text-red-600 dark:text-red-400 hover:bg-red-500/10 rounded-lg flex items-center gap-2 font-semibold"
                    >
                      {" "}
                      <LogOut className="w-3.5 h-3.5" />{" "}
                      <span>Disconnect SSO</span>{" "}
                    </button>{" "}
                  </div>{" "}
                </motion.div>
              )}{" "}
            </AnimatePresence>{" "}
          </div>
        )}{" "}
      </div>{" "}
    </header>
  );
};
