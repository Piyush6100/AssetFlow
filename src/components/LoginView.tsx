import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  Key,
  Mail,
  Shield,
  User,
  ArrowRight,
  Activity,
  Cpu,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
export const LoginView: React.FC = () => {
  const { login } = useApp();
  const [email, setEmail] = useState("sarah.j@assetflow.com");
  const [role, setRole] = useState("Administrator");
  const [password, setPassword] = useState("••••••••••••");
  const [step, setStep] = useState<"credentials" | "otp">("credentials");
  const [otpCode, setOtpCode] = useState(["", "", "", "", ""]);
  const [errorMsg, setErrorMsg] = useState("");
  const handleCredentialsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMsg("Please enter an authorized corporate email.");
      return;
    }
    setErrorMsg("");
    setStep("otp");
  };
  const handleOtpChange = (index: number, val: string) => {
    if (isNaN(Number(val)) && val !== "") return;
    const newOtp = [...otpCode];
    newOtp[index] = val;
    setOtpCode(newOtp);
    /* Focus next input automatically */ if (val !== "" && index < 4) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      nextInput?.focus();
    }
  };
  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && otpCode[index] === "" && index > 0) {
      const prevInput = document.getElementById(`otp-input-${index - 1}`);
      prevInput?.focus();
    }
  };
  const handleLoginComplete = () => {
    const success = login(email, role);
    if (!success) {
      setErrorMsg(
        "Authentication session expired. Please contact IT Help Desk.",
      );
    }
  };
  return (
    <div
      id="login-container"
      className="min-h-screen relative overflow-hidden flex items-center justify-center bg-background text-text-primary font-sans px-4"
    >
      {" "}
      {/* Decorative Moving Gradients (Cyber-mesh effect) */}{" "}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-primary/20 blur-3xl animate-pulse duration-10000" />{" "}
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-indigo-600/20 blur-3xl animate-pulse duration-10000" />{" "}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl" />{" "}
      {/* Grid Pattern Accent */}{" "}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />{" "}
      {/* Main Container */}{" "}
      <motion.div
        id="login-card"
        initial={{ opacity: 1, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", damping: 20, stiffness: 100 }}
        className="w-full max-w-4xl grid md:grid-cols-12 rounded-3xl overflow-hidden border border-border bg-card/60 backdrop-blur-xl shadow-2xl z-10"
      >
        {" "}
        {/* Left Info/Hero Panel */}{" "}
        <div className="md:col-span-5 bg-gradient-to-br from-blue-900/50 via-slate-900 to-slate-950 p-8 flex flex-col justify-between border-r border-border">
          {" "}
          <div className="flex items-center gap-3">
            {" "}
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-blue-500/30">
              {" "}
              <Activity className="w-5 h-5 text-white" />{" "}
            </div>{" "}
            <div>
              {" "}
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">
                AssetFlow
              </span>{" "}
              <p className="text-[10px] text-text-muted tracking-widest uppercase">
                Enterprise ERP
              </p>{" "}
            </div>{" "}
          </div>{" "}
          <div className="my-10 space-y-6">
            {" "}
            <div className="space-y-2">
              {" "}
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                {" "}
                <Sparkles className="w-3.5 h-3.5 animate-spin duration-3000" />{" "}
                <span>Predictive ML Powered</span>{" "}
              </div>{" "}
              <h2 className="text-2xl font-bold leading-tight">
                Elite Resource Orchestration.
              </h2>{" "}
            </div>{" "}
            <p className="text-text-muted text-sm leading-relaxed">
              {" "}
              Unlock absolute visibility. Align logistics, infrastructure, and
              hardware inventory with automated predictive lifecycle
              models.{" "}
            </p>{" "}
            <div className="space-y-3.5 pt-4">
              {" "}
              <div className="flex items-center gap-3 text-xs text-text-secondary">
                {" "}
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />{" "}
                <span>Unified Hardware Lifecycle (MDM Integrated)</span>{" "}
              </div>{" "}
              <div className="flex items-center gap-3 text-xs text-text-secondary">
                {" "}
                <div className="w-2 h-2 rounded-full bg-blue-500" />{" "}
                <span>Google Maps Facility Synchronization</span>{" "}
              </div>{" "}
              <div className="flex items-center gap-3 text-xs text-text-secondary">
                {" "}
                <div className="w-2 h-2 rounded-full bg-indigo-500" />{" "}
                <span>ISO 27001 Cryptographic Auditing</span>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <div className="text-[11px] text-text-muted flex justify-between">
            {" "}
            <span>v4.2.1-Prod</span> <span>© 2026 AssetFlow Inc.</span>{" "}
          </div>{" "}
        </div>{" "}
        {/* Right Form Panel */}{" "}
        <div className="md:col-span-7 p-8 md:p-12 flex flex-col justify-center bg-card/40 relative overflow-hidden">
          {" "}
          <AnimatePresence mode="wait">
            {" "}
            {step === "credentials" ? (
              <motion.form
                key="credentials-form"
                initial={{ opacity: 1, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                onSubmit={handleCredentialsSubmit}
                className="space-y-6"
              >
                {" "}
                <div className="space-y-2">
                  {" "}
                  <h1 className="text-2xl font-bold text-white tracking-tight">
                    Enterprise Gateway
                  </h1>{" "}
                  <p className="text-text-muted text-sm">
                    Deploy role-specific authorizations via single sign-on.
                  </p>{" "}
                </div>{" "}
                {errorMsg && (
                  <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                    {" "}
                    {errorMsg}{" "}
                  </div>
                )}{" "}
                <div className="space-y-4">
                  {" "}
                  {/* Email */}{" "}
                  <div className="space-y-1.5">
                    {" "}
                    <label className="text-xs text-text-muted font-medium">
                      Corporate Email Address
                    </label>{" "}
                    <div className="relative">
                      {" "}
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-text-muted" />{" "}
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="user@company.com"
                        className="w-full pl-10 pr-4 py-3 bg-background/50 border border-border rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 text-sm text-text-primary outline-none transition-colors"
                        required
                      />{" "}
                    </div>{" "}
                  </div>{" "}
                  {/* Password */}{" "}
                  <div className="space-y-1.5">
                    {" "}
                    <label className="text-xs text-text-muted font-medium">
                      Security Key / SSO Token
                    </label>{" "}
                    <div className="relative">
                      {" "}
                      <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-text-muted" />{" "}
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••••••"
                        className="w-full pl-10 pr-4 py-3 bg-background/50 border border-border rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 text-sm text-text-primary outline-none transition-colors"
                        required
                      />{" "}
                    </div>{" "}
                  </div>{" "}
                  {/* Role based access selector */}{" "}
                  <div className="space-y-1.5">
                    {" "}
                    <label className="text-xs text-text-muted font-medium">
                      Authorized Clearance Level
                    </label>{" "}
                    <div className="grid grid-cols-2 gap-2">
                      {" "}
                      {[
                        { name: "Administrator", desc: "Full Master Access" },
                        { name: "Manager", desc: "Operations & Logistics" },
                        { name: "Auditor", desc: "Compliance Checks" },
                        {
                          name: "Technician",
                          desc: "Engineering & Maintenance",
                        },
                      ].map((r) => (
                        <button
                          key={r.name}
                          type="button"
                          onClick={() => setRole(r.name)}
                          className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${role === r.name ? "bg-primary/10 border-blue-500 text-blue-300 shadow-sm" : "bg-background/30 border-border hover:border-border text-text-muted hover:text-text-primary"}`}
                        >
                          {" "}
                          <div className="text-xs font-bold">{r.name}</div>{" "}
                          <div className="text-[10px] opacity-70 truncate">
                            {r.desc}
                          </div>{" "}
                        </button>
                      ))}{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="flex items-center justify-between text-xs">
                  {" "}
                  <label className="flex items-center gap-2 cursor-pointer text-text-muted select-none">
                    {" "}
                    <input
                      type="checkbox"
                      defaultChecked
                      className="rounded border-border bg-background text-blue-500 focus:ring-blue-500 focus:ring-offset-slate-900"
                    />{" "}
                    <span>Remember Session</span>{" "}
                  </label>{" "}
                  <a href="#forgot" className="text-blue-400 hover:underline">
                    SSO Recovery Key?
                  </a>{" "}
                </div>{" "}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-medium text-sm flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-blue-500/20 transition-all cursor-pointer"
                >
                  {" "}
                  <span>Authorize Credentials</span>{" "}
                  <ArrowRight className="w-4.5 h-4.5" />{" "}
                </motion.button>{" "}
                {/* Mock Social Sign In */}{" "}
                <div className="relative pt-4">
                  {" "}
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border" />
                  </div>{" "}
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card/60 px-3 text-text-muted">
                      Or Federated SSO
                    </span>
                  </div>{" "}
                </div>{" "}
                <div className="grid grid-cols-2 gap-3">
                  {" "}
                  <button
                    type="button"
                    onClick={() =>
                      login("sarah.j@assetflow.com", "Administrator")
                    }
                    className="py-2 px-3 bg-background/50 border border-border hover:border-border rounded-xl text-xs text-text-secondary hover:bg-card flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    {" "}
                    <Shield className="w-3.5 h-3.5 text-blue-400" />{" "}
                    <span>Admin Demo</span>{" "}
                  </button>{" "}
                  <button
                    type="button"
                    onClick={() => login("lucas.v@assetflow.com", "Manager")}
                    className="py-2 px-3 bg-background/50 border border-border hover:border-border rounded-xl text-xs text-text-secondary hover:bg-card flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    {" "}
                    <User className="w-3.5 h-3.5 text-indigo-400" />{" "}
                    <span>Manager Demo</span>{" "}
                  </button>{" "}
                </div>{" "}
              </motion.form>
            ) : (
              <motion.div
                key="otp-form"
                initial={{ opacity: 1, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {" "}
                <div className="space-y-2">
                  {" "}
                  <h1 className="text-2xl font-bold text-white tracking-tight">
                    MFA Verification
                  </h1>{" "}
                  <p className="text-text-muted text-sm">
                    We've dispatched a cryptographic 5-digit verification
                    passcode to your device.
                  </p>{" "}
                </div>{" "}
                <div className="py-6 flex justify-center gap-3">
                  {" "}
                  {otpCode.map((digit, i) => (
                    <input
                      key={i}
                      id={`otp-input-${i}`}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(i, e)}
                      className="w-12 h-14 bg-background/80 border-2 border-border rounded-xl focus:border-blue-500 text-center text-xl font-bold text-blue-400 outline-none focus:ring-1 focus:ring-blue-500/30 transition-all"
                    />
                  ))}{" "}
                </div>{" "}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={handleLoginComplete}
                  className="w-full py-3 px-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl font-medium text-sm flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-emerald-500/20 transition-all cursor-pointer"
                >
                  {" "}
                  <span>Complete Audited Access</span>{" "}
                  <Shield className="w-4.5 h-4.5" />{" "}
                </motion.button>{" "}
                <div className="flex justify-between items-center text-xs">
                  {" "}
                  <button
                    type="button"
                    onClick={() => setStep("credentials")}
                    className="text-text-muted hover:text-text-primary hover:underline cursor-pointer"
                  >
                    Back to Credentials
                  </button>{" "}
                  <button
                    type="button"
                    onClick={() => setOtpCode(["1", "2", "3", "4", "5"])}
                    className="text-blue-400 hover:underline cursor-pointer"
                  >
                    Autofill Mock OTP (12345)
                  </button>{" "}
                </div>{" "}
              </motion.div>
            )}{" "}
          </AnimatePresence>{" "}
        </div>{" "}
      </motion.div>{" "}
    </div>
  );
};
