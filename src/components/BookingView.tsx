import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import {
  Bookmark,
  Calendar,
  PlusCircle,
  CheckCircle,
  Clock,
  XCircle,
  Search,
  Info,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
export const BookingView: React.FC = () => {
  const { assets, bookings, employees, createBooking, updateBookingStatus } =
    useApp();
  const [assetId, setAssetId] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [notes, setNotes] = useState("");
  const [activeTab, setActiveTab] = useState<"scheduler" | "reservations">(
    "scheduler",
  );
  const [successMsg, setSuccessMsg] = useState("");
  useEffect(() => {
    if (successMsg) {
      const timer = setTimeout(() => setSuccessMsg(""), 4000);
      return () => clearTimeout(timer);
    }
  }, [successMsg]);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assetId || !employeeId || !startDate) return;
    const matchedAsset = assets.find((a) => a.id === assetId);
    const matchedEmp = employees.find((em) => em.id === employeeId);
    if (!matchedAsset || !matchedEmp) return;
    createBooking({
      assetId,
      assetName: matchedAsset.name,
      employeeId,
      employeeName: matchedEmp.name,
      startDate,
      endDate: endDate || startDate,
      notes,
    });
    setAssetId("");
    setEmployeeId("");
    setStartDate("");
    setEndDate("");
    setNotes("");
    setSuccessMsg(
      `Reservation registered for asset ${assetId} in Global Scheduler.`,
    );
  };
  return (
    <div
      id="booking-scheduler-view"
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
            Shared Resource Scheduler{" "}
            <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 dark:bg-indigo-500/20 px-2 py-0.5 rounded-full border border-indigo-500/20">
              Fleet Reservation
            </span>{" "}
          </h1>{" "}
          <p className="text-xs text-text-muted mt-0.5">
            Reserve shared development kits, projectors, or vehicle fleets;
            manage compliance calendars.
          </p>{" "}
        </div>{" "}
        {/* Tab Selection toggle */}{" "}
        <div className="flex bg-surface-secondary p-1 rounded-xl border border-border">
          {" "}
          <button
            onClick={() => setActiveTab("scheduler")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${activeTab === "scheduler" ? "bg-card text-text-primary shadow-sm" : "text-text-muted hover:text-text-primary"}`}
          >
            {" "}
            Schedule Pipeline{" "}
          </button>{" "}
          <button
            onClick={() => setActiveTab("reservations")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${activeTab === "reservations" ? "bg-card text-text-primary shadow-sm" : "text-text-muted hover:text-text-primary"}`}
          >
            {" "}
            Registered Bookings ({bookings.length}){" "}
          </button>{" "}
        </div>{" "}
      </div>{" "}
      <AnimatePresence mode="wait">
        {" "}
        {activeTab === "scheduler" && (
          <motion.div
            key="scheduler-pane"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {" "}
            {/* Form Side */}{" "}
            <div className="lg:col-span-5 bg-card border border-border/80 rounded-2xl p-5 shadow-sm space-y-5">
              {" "}
              <div className="flex items-center gap-1.5 text-xs font-bold text-text-muted uppercase">
                {" "}
                <Bookmark className="w-4 h-4 text-indigo-500" />{" "}
                <span>Book Shareable Capital Resource</span>{" "}
              </div>{" "}
              <form onSubmit={handleSubmit} className="space-y-4">
                {" "}
                <div className="grid grid-cols-2 gap-4">
                  {" "}
                  <div className="space-y-1">
                    {" "}
                    <label className="text-[9.5px] font-bold text-text-muted uppercase">
                      Target Equipment
                    </label>{" "}
                    <select
                      required
                      value={assetId}
                      onChange={(e) => setAssetId(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-background border border-border rounded-xl text-xs outline-none"
                    >
                      {" "}
                      <option value="">-- Select --</option>{" "}
                      {assets.map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.id} - {a.name.slice(0, 16)}...
                        </option>
                      ))}{" "}
                    </select>{" "}
                  </div>{" "}
                  <div className="space-y-1">
                    {" "}
                    <label className="text-[9.5px] font-bold text-text-muted uppercase">
                      Requester Holder
                    </label>{" "}
                    <select
                      required
                      value={employeeId}
                      onChange={(e) => setEmployeeId(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-background border border-border rounded-xl text-xs outline-none"
                    >
                      {" "}
                      <option value="">-- Select --</option>{" "}
                      {employees.map((e) => (
                        <option key={e.id} value={e.id}>
                          {e.name}
                        </option>
                      ))}{" "}
                    </select>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="grid grid-cols-2 gap-4">
                  {" "}
                  <div className="space-y-1">
                    {" "}
                    <label className="text-[9.5px] font-bold text-text-muted uppercase">
                      Start Date
                    </label>{" "}
                    <input
                      type="date"
                      required
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-background border border-border rounded-xl text-xs outline-none"
                    />{" "}
                  </div>{" "}
                  <div className="space-y-1">
                    {" "}
                    <label className="text-[9.5px] font-bold text-text-muted uppercase">
                      End Date (Optional)
                    </label>{" "}
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-background border border-border rounded-xl text-xs outline-none"
                    />{" "}
                  </div>{" "}
                </div>{" "}
                <div className="space-y-1">
                  {" "}
                  <label className="text-[9.5px] font-bold text-text-muted uppercase">
                    Operational Purpose / Notes
                  </label>{" "}
                  <textarea
                    rows={3}
                    required
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Detail why this equipment is needed..."
                    className="w-full px-3 py-2 bg-background border border-border rounded-xl text-xs outline-none resize-none"
                  />{" "}
                </div>{" "}
                <button
                  type="submit"
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-sm shadow-indigo-500/10 transition-all"
                >
                  {" "}
                  <PlusCircle className="w-4 h-4" />{" "}
                  <span>Publish Reservation Schedule</span>{" "}
                </button>{" "}
              </form>{" "}
            </div>{" "}
            {/* Guidelines info */}{" "}
            <div className="lg:col-span-7 bg-card border border-border/80 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
              {" "}
              <div className="space-y-4">
                {" "}
                <div className="flex items-center gap-1.5 text-xs font-bold text-text-muted uppercase">
                  {" "}
                  <Calendar className="w-4 h-4 text-blue-500" />{" "}
                  <span>Corporate Booking Protocol</span>{" "}
                </div>{" "}
                <div className="space-y-3.5 text-xs text-text-muted leading-relaxed">
                  {" "}
                  <p>
                    {" "}
                    1. <b>Shared Resource Pool:</b> Shared assets include AV,
                    laboratory spectrometers, and company delivery vehicles.
                    Laptops and server equipment are permanently allocated and
                    bypass the scheduler.{" "}
                  </p>{" "}
                  <p>
                    {" "}
                    2. <b>Custody Auditing:</b> Returning items late triggers
                    automatic overdue logs and sends Slack alerts. Maintain
                    certified equipment physical logs upon return.{" "}
                  </p>{" "}
                  <p>
                    {" "}
                    3. <b>Preventative Checks:</b> Booking systems lock
                    automatically if an item is flagged for priority calibration
                    or reactive repairs.{" "}
                  </p>{" "}
                </div>{" "}
              </div>{" "}
              <div className="p-4 rounded-xl bg-background/40 border border-border mt-4 flex gap-3 items-start">
                {" "}
                <Info className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />{" "}
                <div className="text-xs text-text-muted leading-normal">
                  {" "}
                  All reservation events are synchronized in the live SIEM
                  activity log under audit protocol standards.{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </motion.div>
        )}{" "}
        {activeTab === "reservations" && (
          <motion.div
            key="reservations-pane"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="bg-card border border-border/80 rounded-2xl shadow-sm overflow-hidden"
          >
            {" "}
            <div className="overflow-x-auto">
              {" "}
              <table className="w-full text-left border-collapse">
                {" "}
                <thead>
                  {" "}
                  <tr className="border-b border-border bg-surface-secondary text-text-muted uppercase text-[9.5px] font-extrabold tracking-wider">
                    {" "}
                    <th className="py-3 px-4">Booking ID</th>{" "}
                    <th className="py-3 px-4">Asset ID / Item Name</th>{" "}
                    <th className="py-3 px-4">Reserved By</th>{" "}
                    <th className="py-3 px-4">Scheduler Range</th>{" "}
                    <th className="py-3 px-4">Status Badge</th>{" "}
                    <th className="py-3 px-4 text-right">Action Gate</th>{" "}
                  </tr>{" "}
                </thead>{" "}
                <tbody className="divide-y divide-border">
                  {" "}
                  {bookings.length > 0 ? (
                    bookings.map((b) => (
                      <tr
                        key={b.id}
                        className="hover:bg-background/50 text-xs font-semibold"
                      >
                        {" "}
                        <td className="py-3.5 px-4 font-black text-text-muted">
                          {" "}
                          {b.id}{" "}
                        </td>{" "}
                        <td className="py-3.5 px-4">
                          {" "}
                          <div className="flex flex-col">
                            {" "}
                            <span className="text-xs font-extrabold text-text-primary">
                              {b.assetName}
                            </span>{" "}
                            <span className="text-[10px] text-primary font-bold mt-0.5">
                              {b.assetId}
                            </span>{" "}
                          </div>{" "}
                        </td>{" "}
                        <td className="py-3.5 px-4 text-text-secondary">
                          {" "}
                          {b.employeeName}{" "}
                        </td>{" "}
                        <td className="py-3.5 px-4 text-text-muted font-medium">
                          {" "}
                          {b.startDate} to {b.endDate}{" "}
                        </td>{" "}
                        <td className="py-3.5 px-4">
                          {" "}
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-bold ${b.status === "Approved" || b.status === "Active" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/10" : b.status === "Pending" ? "bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/10 animate-pulse" : "bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/10"}`}
                          >
                            {" "}
                            {b.status}{" "}
                          </span>{" "}
                        </td>{" "}
                        <td className="py-3.5 px-4 text-right">
                          {" "}
                          {b.status === "Pending" ? (
                            <div className="flex justify-end gap-1.5">
                              {" "}
                              <button
                                onClick={() =>
                                  updateBookingStatus(b.id, "Approved")
                                }
                                className="p-1 rounded bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 transition-all cursor-pointer"
                                title="Approve Booking"
                              >
                                {" "}
                                <CheckCircle className="w-4 h-4" />{" "}
                              </button>{" "}
                              <button
                                onClick={() =>
                                  updateBookingStatus(b.id, "Rejected")
                                }
                                className="p-1 rounded bg-red-500/10 text-red-600 hover:bg-red-500/20 transition-all cursor-pointer"
                                title="Reject Booking"
                              >
                                {" "}
                                <XCircle className="w-4 h-4" />{" "}
                              </button>{" "}
                            </div>
                          ) : (
                            <span className="text-[10px] text-text-muted italic">
                              No action required
                            </span>
                          )}{" "}
                        </td>{" "}
                      </tr>
                    ))
                  ) : (
                    <tr>
                      {" "}
                      <td
                        colSpan={6}
                        className="py-12 text-center text-text-muted text-xs font-semibold"
                      >
                        {" "}
                        No active bookings registered. Use scheduler panel to
                        reserve.{" "}
                      </td>{" "}
                    </tr>
                  )}{" "}
                </tbody>{" "}
              </table>{" "}
            </div>{" "}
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
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
              {" "}
              <Calendar className="w-4 h-4" />{" "}
            </div>{" "}
            <div className="flex-1 min-w-0">
              {" "}
              <span className="text-xs font-bold block">
                Reservation Created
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
