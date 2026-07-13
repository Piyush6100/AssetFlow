import React from "react";
import { useApp } from "../context/AppContext";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  LineChart,
  Line,
  Legend,
} from "recharts";
import {
  FileBarChart2,
  Award,
  ArrowUpRight,
  TrendingUp,
  Cpu,
  Landmark,
  ShieldCheck,
} from "lucide-react";
export const ReportsView: React.FC = () => {
  const { assets, departments } = useApp();
  /* Compute metrics */ const totalVal = assets.reduce(
    (sum, a) => sum + a.value,
    0,
  );
  const itEquipmentVal = assets
    .filter((a) => a.category === "IT & Computing Equipment")
    .reduce((sum, a) => sum + a.value, 0);
  const fleetVal = assets
    .filter((a) => a.category === "HQ Fleet Vehicles")
    .reduce((sum, a) => sum + a.value, 0);
  /* Capital Depreciation Forecast: 5-year forecast */ const depreciationForecast =
    [
      {
        year: "Year 1",
        BookValue: totalVal,
        NetValue: totalVal - totalVal * 0.15,
      },
      {
        year: "Year 2",
        BookValue: totalVal - totalVal * 0.15,
        NetValue: totalVal - totalVal * 0.35,
      },
      {
        year: "Year 3",
        BookValue: totalVal - totalVal * 0.35,
        NetValue: totalVal - totalVal * 0.55,
      },
      {
        year: "Year 4",
        BookValue: totalVal - totalVal * 0.55,
        NetValue: totalVal - totalVal * 0.7,
      },
      {
        year: "Year 5",
        BookValue: totalVal - totalVal * 0.7,
        NetValue: totalVal - totalVal * 0.85,
      },
    ];
  /* Allocation metrics by department */ const allocationDistribution =
    departments.map((d) => {
      const deptAssets = assets.filter((a) => a.department === d.name);
      return {
        name: d.name.slice(0, 10),
        Valuation: deptAssets.reduce((sum, a) => sum + a.value, 0) / 1000,
        /* in $K */ Count: deptAssets.length,
      };
    });
  return (
    <div
      id="bi-reports-view"
      className="p-6 min-h-screen text-text-primary space-y-6"
    >
      {" "}
      {/* View Header */}{" "}
      <div>
        {" "}
        <h1 className="text-xl font-black tracking-tight text-text-primary flex items-center gap-2">
          {" "}
          BI Reports & Analytics Engine{" "}
          <span className="text-[10px] font-bold text-primary bg-blue-500/10 dark:bg-blue-500/20 px-2 py-0.5 rounded-full border border-blue-500/20">
            Executive Suite
          </span>{" "}
        </h1>{" "}
        <p className="text-xs text-text-muted mt-0.5">
          Visualize depreciation curves, analyze capital allocations, and
          evaluate asset health forecasts.
        </p>{" "}
      </div>{" "}
      {/* Corporate Summary Cards */}{" "}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {" "}
        {[
          {
            title: "Consolidated Asset Book Value",
            count: `$${totalVal.toLocaleString()}`,
            label: "Capital asset registers",
            trend: "+8.4% YoY",
            up: true,
            icon: Landmark,
            color: "blue",
          },
          {
            title: "Core Hardware Valuation",
            count: `$${itEquipmentVal.toLocaleString()}`,
            label: "Laptops, servers & hubs",
            trend: "+14% MoM",
            up: true,
            icon: Cpu,
            color: "indigo",
          },
          {
            title: "Fleet & Mobile Valuation",
            count: `$${fleetVal.toLocaleString()}`,
            label: "Vehicles & AV hardware",
            trend: "-2.5% Depr",
            up: false,
            icon: ShieldCheck,
            color: "emerald",
          },
        ].map((c, idx) => (
          <div
            key={idx}
            className="p-4.5 bg-card border border-border/80 rounded-2xl shadow-sm flex flex-col justify-between"
          >
            {" "}
            <div className="flex items-center justify-between">
              {" "}
              <div className="flex items-center gap-2">
                {" "}
                <div
                  className={`p-1.5 rounded-lg bg-${c.color}-500/10 text-${c.color}-600 dark:text-${c.color}-400`}
                >
                  {" "}
                  <c.icon className="w-4 h-4" />{" "}
                </div>{" "}
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-tight">
                  {c.title}
                </span>{" "}
              </div>{" "}
              <span
                className={`text-[10px] font-bold ${c.up ? "text-emerald-500" : "text-orange-500"}`}
              >
                {c.trend}
              </span>{" "}
            </div>{" "}
            <div className="mt-4">
              {" "}
              <span className="text-2xl font-black text-text-primary block">
                {c.count}
              </span>{" "}
              <span className="text-[11px] text-text-muted mt-0.5 font-semibold block">
                {c.label}
              </span>{" "}
            </div>{" "}
          </div>
        ))}{" "}
      </div>{" "}
      {/* Charts Grid */}{" "}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {" "}
        {/* Depreciation area chart */}{" "}
        <div className="lg:col-span-7 bg-card border border-border/80 rounded-2xl p-5 shadow-sm">
          {" "}
          <div>
            {" "}
            <h3 className="text-xs font-black text-text-muted uppercase tracking-wider">
              Capital Asset Depreciation curve
            </h3>{" "}
            <p className="text-[10.5px] text-text-muted mt-0.5">
              5-year macro depreciation trajectory projection based on
              double-declining method standards.
            </p>{" "}
          </div>{" "}
          <div className="h-64 mt-5">
            {" "}
            <ResponsiveContainer width="100%" height="100%">
              {" "}
              <AreaChart
                data={depreciationForecast}
                margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
              >
                {" "}
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f1f5f9"
                />{" "}
                <XAxis
                  dataKey="year"
                  stroke="#94a3b8"
                  fontSize={10}
                  tickLine={false}
                />{" "}
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />{" "}
                <Tooltip
                  formatter={(value) => [
                    `$${Math.round(Number(value)).toLocaleString()}`,
                    "Book Valuation",
                  ]}
                />{" "}
                <Area
                  type="monotone"
                  dataKey="BookValue"
                  stroke="#2563EB"
                  fillOpacity={0.1}
                  fill="url(#colorVal)"
                  strokeWidth={2.5}
                />{" "}
                <Area
                  type="monotone"
                  dataKey="NetValue"
                  stroke="#10B981"
                  fillOpacity={0.05}
                  fill="url(#colorNet)"
                  strokeWidth={2.5}
                />{" "}
                <defs>
                  {" "}
                  <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                    {" "}
                    <stop
                      offset="5%"
                      stopColor="#2563EB"
                      stopOpacity={0.2}
                    />{" "}
                    <stop
                      offset="95%"
                      stopColor="#2563EB"
                      stopOpacity={0}
                    />{" "}
                  </linearGradient>{" "}
                  <linearGradient id="colorNet" x1="0" y1="0" x2="0" y2="1">
                    {" "}
                    <stop
                      offset="5%"
                      stopColor="#10B981"
                      stopOpacity={0.2}
                    />{" "}
                    <stop
                      offset="95%"
                      stopColor="#10B981"
                      stopOpacity={0}
                    />{" "}
                  </linearGradient>{" "}
                </defs>{" "}
              </AreaChart>{" "}
            </ResponsiveContainer>{" "}
          </div>{" "}
        </div>{" "}
        {/* Distribution column bar chart */}{" "}
        <div className="lg:col-span-5 bg-card border border-border/80 rounded-2xl p-5 shadow-sm">
          {" "}
          <div>
            {" "}
            <h3 className="text-xs font-black text-text-muted uppercase tracking-wider">
              Corporate Allocation Distribution
            </h3>{" "}
            <p className="text-[10.5px] text-text-muted mt-0.5">
              Summary of asset metrics allocated by business unit.
            </p>{" "}
          </div>{" "}
          <div className="h-64 mt-5">
            {" "}
            <ResponsiveContainer width="100%" height="100%">
              {" "}
              <BarChart
                data={allocationDistribution}
                margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
              >
                {" "}
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f1f5f9"
                />{" "}
                <XAxis
                  dataKey="name"
                  stroke="#94a3b8"
                  fontSize={10}
                  tickLine={false}
                />{" "}
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />{" "}
                <Tooltip
                  formatter={(value) => [`${value} $K / items`, "Valuation"]}
                />{" "}
                <Bar
                  dataKey="Valuation"
                  fill="#4F46E5"
                  radius={[4, 4, 0, 0]}
                  barSize={20}
                />{" "}
              </BarChart>{" "}
            </ResponsiveContainer>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
};
