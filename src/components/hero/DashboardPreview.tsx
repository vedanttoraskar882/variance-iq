import React, { useState, useMemo, useEffect } from "react";
import {
  TrendingUp,
  AlertTriangle,
  Ship,
  Boxes,
  Clock,
  ShieldAlert,
  Play,
  RotateCcw
} from "lucide-react";
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine
} from "recharts";

interface ForecastPoint {
  week: string;
  weekLabel: string;
  actual: number | null;
  forecast: number | null;
  isTransition?: boolean;
  isRiskWeek?: boolean;
  eventNote?: string;
}

const HEADROOM_THRESHOLD = 50; // £50,000 in £k
const WARNING_MARGIN = 15; // £15,000 buffer above threshold (£50k–£65k = Low Cash Headroom)

const BASELINE_DATA: ForecastPoint[] = [
  { week: "W1", weekLabel: "Week 1", actual: 148.5, forecast: null },
  { week: "W2", weekLabel: "Week 2", actual: 134.0, forecast: null },
  { week: "W3", weekLabel: "Week 3", actual: 118.5, forecast: null },
  { week: "W4", weekLabel: "Week 4", actual: 102.0, forecast: 102.0, isTransition: true },
  { week: "W5", weekLabel: "Week 5", actual: null, forecast: 86.0 },
  { week: "W6", weekLabel: "Week 6", actual: null, forecast: 71.5 },
  {
    week: "W7",
    weekLabel: "Week 7",
    actual: null,
    forecast: 58.4,
    isRiskWeek: true,
    eventNote: "2 containers arrive simultaneously"
  },
  { week: "W8", weekLabel: "Week 8", actual: null, forecast: 74.0 },
  { week: "W9", weekLabel: "Week 9", actual: null, forecast: 92.5 },
  { week: "W10", weekLabel: "Week 10", actual: null, forecast: 110.0 },
  { week: "W11", weekLabel: "Week 11", actual: null, forecast: 124.5 },
  { week: "W12", weekLabel: "Week 12", actual: null, forecast: 138.0 },
  { week: "W13", weekLabel: "Week 13", actual: null, forecast: 149.0 }
];

const DELAY_SCENARIO_DATA: ForecastPoint[] = [
  { week: "W1", weekLabel: "Week 1", actual: 148.5, forecast: null },
  { week: "W2", weekLabel: "Week 2", actual: 134.0, forecast: null },
  { week: "W3", weekLabel: "Week 3", actual: 118.5, forecast: null },
  { week: "W4", weekLabel: "Week 4", actual: 102.0, forecast: 102.0, isTransition: true },
  { week: "W5", weekLabel: "Week 5", actual: null, forecast: 84.0 },
  { week: "W6", weekLabel: "Week 6", actual: null, forecast: 64.5 },
  {
    week: "W7",
    weekLabel: "Week 7",
    actual: null,
    forecast: 41.2,
    isRiskWeek: true,
    eventNote: "Delayed receipts & simultaneous container duties"
  },
  {
    week: "W8",
    weekLabel: "Week 8",
    actual: null,
    forecast: 46.5,
    isRiskWeek: true,
    eventNote: "Continued headroom breach during port clearance"
  },
  { week: "W9", weekLabel: "Week 9", actual: null, forecast: 63.0 },
  { week: "W10", weekLabel: "Week 10", actual: null, forecast: 82.5 },
  { week: "W11", weekLabel: "Week 11", actual: null, forecast: 101.0 },
  { week: "W12", weekLabel: "Week 12", actual: null, forecast: 118.5 },
  { week: "W13", weekLabel: "Week 13", actual: null, forecast: 134.0 }
];

type RiskStatus = "Healthy Cash Position" | "Low Cash Headroom" | "Cash Headroom Breach";

function getRiskStatus(valueK: number): RiskStatus {
  if (valueK < HEADROOM_THRESHOLD) return "Cash Headroom Breach";
  if (valueK <= HEADROOM_THRESHOLD + WARNING_MARGIN) return "Low Cash Headroom";
  return "Healthy Cash Position";
}

function formatGBP(valueK: number): string {
  return `£${Math.round(valueK * 1000).toLocaleString("en-GB")}`;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    payload: ForecastPoint;
  }>;
}

const CustomChartTooltip: React.FC<CustomTooltipProps> = ({ active, payload }) => {
  if (!active || !payload || payload.length === 0) return null;

  const point = payload[0].payload;
  const isActualOnly = point.actual !== null && !point.isTransition;
  const valueK = point.forecast !== null ? point.forecast : (point.actual ?? 0);
  const diffK = valueK - HEADROOM_THRESHOLD;
  const status = getRiskStatus(valueK);

  const statusStyles: Record<RiskStatus, string> = {
    "Healthy Cash Position": "bg-emerald-500/15 text-emerald-300 border-emerald-500/40",
    "Low Cash Headroom": "bg-amber-500/15 text-amber-300 border-amber-500/40",
    "Cash Headroom Breach": "bg-red-500/15 text-red-300 border-red-500/40"
  };

  return (
    <div className="bg-[#0B1628]/95 border border-slate-700 rounded-xl p-3.5 shadow-2xl text-xs min-w-[215px] max-w-[260px] backdrop-blur-md">
      <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-800">
        <span className="font-bold text-white">{point.weekLabel}</span>
        <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-800 text-slate-300">
          {point.isTransition
            ? "Actual → Forecast"
            : isActualOnly
            ? "Actual Balance"
            : "Projected Forecast"}
        </span>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-slate-400">
            {isActualOnly ? "Actual Cash:" : "Forecast Cash:"}
          </span>
          <span className="font-bold text-white text-sm">{formatGBP(valueK)}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-slate-400">Min Headroom:</span>
          <span className="text-amber-300 font-medium">{formatGBP(HEADROOM_THRESHOLD)}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-slate-400">Variance to Buffer:</span>
          <span
            className={`font-semibold ${
              diffK < 0
                ? "text-red-400"
                : diffK <= WARNING_MARGIN
                ? "text-amber-400"
                : "text-emerald-400"
            }`}
          >
            {diffK >= 0 ? `+${formatGBP(diffK)} above` : `-${formatGBP(Math.abs(diffK))} below`}
          </span>
        </div>
      </div>

      <div className="mt-2.5 pt-2 border-t border-slate-800">
        <div
          className={`inline-flex items-center justify-center w-full px-2.5 py-1 rounded-md border text-[11px] font-semibold ${statusStyles[status]}`}
        >
          {status}
        </div>
        {point.eventNote && (
          <p className="mt-1.5 text-[10px] text-amber-300/90 leading-snug">
            {point.eventNote}
          </p>
        )}
      </div>
    </div>
  );
};

interface DotProps {
  cx?: number;
  cy?: number;
  payload?: ForecastPoint;
}

const ForecastRiskDot: React.FC<DotProps> = ({ cx, cy, payload }) => {
  if (cx === undefined || cy === undefined || !payload?.isRiskWeek) return null;
  const val = payload.forecast ?? 0;
  const isBreach = val < HEADROOM_THRESHOLD;

  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={7}
        fill={isBreach ? "rgba(220, 38, 38, 0.25)" : "rgba(217, 119, 6, 0.25)"}
      />
      <circle
        cx={cx}
        cy={cy}
        r={4.5}
        fill={isBreach ? "#DC2626" : "#F59E0B"}
        stroke="#FFFFFF"
        strokeWidth={1.5}
      />
    </g>
  );
};

export const DashboardPreview: React.FC = () => {
  const [isDelaySimulated, setIsDelaySimulated] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  const chartData = useMemo(
    () => (isDelaySimulated ? DELAY_SCENARIO_DATA : BASELINE_DATA),
    [isDelaySimulated]
  );

  // Derived Week 7 metrics for Card 4 & alert banner consistency
  const w7Point = chartData[6];
  const w7CashK = w7Point.forecast ?? 58.4;
  const w7Status = getRiskStatus(w7CashK);
  const w7DiffK = w7CashK - HEADROOM_THRESHOLD;
  const isBreach = w7Status === "Cash Headroom Breach";

  return (
    <div className="relative mx-auto w-full max-w-6xl rounded-2xl bg-[#0F1D33] border border-slate-700/80 shadow-2xl overflow-hidden backdrop-blur-xl">
      {/* Top Banner: Mandatory Preview Label */}
      <div className="bg-slate-900/95 border-b border-slate-800 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-teal-400" />
          <span className="font-semibold tracking-wide text-teal-400 uppercase">
            Illustrative Platform Preview — Simulated Data
          </span>
        </div>
        <div className="flex items-center gap-3 text-slate-400">
          <span className="hidden sm:inline">Sample Entity: Horizon Trade UK Ltd</span>
          <span className="inline-flex items-center gap-1 bg-slate-800 px-2 py-0.5 rounded text-slate-300 text-[11px]">
            <Clock className="w-3 h-3 text-blue-400" /> Rolling 13-Week Direct
          </span>
        </div>
      </div>

      {/* Main Dashboard Canvas */}
      <div className="p-4 sm:p-6 lg:p-7 space-y-6 text-slate-200">
        {/* Metric Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* Card 1: Available Cash Balance (Week 4 Current) */}
          <div className="bg-[#14243D]/90 p-4 rounded-xl border border-slate-700/60 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>Current Cash Balance (W4)</span>
              <span className="text-teal-400 font-medium">Illustrative</span>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              £102,000
            </div>
            <div className="mt-2 flex items-center text-xs text-slate-400">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-400 mr-1.5" />
              Simulated Operating Account
            </div>
          </div>

          {/* Card 2: Upcoming Trade Commitments */}
          <div className="bg-[#14243D]/90 p-4 rounded-xl border border-slate-700/60 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>Upcoming Supplier Commitments</span>
              <span className="text-amber-400 font-medium">
                {isDelaySimulated ? "Shifted +14d" : "3 Triggers Next 14d"}
              </span>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              £61,300
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
              <span>Dep: £18.5k</span>
              <span className="text-slate-500">•</span>
              <span>Bal: £42.8k vs B/L</span>
            </div>
          </div>

          {/* Card 3: Active In-Transit Containers */}
          <div className="bg-[#14243D]/90 p-4 rounded-xl border border-slate-700/60 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>Active Sea Shipments</span>
              <span className="text-blue-400 font-medium">4 x 40' HC</span>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
              4 <span className="text-sm font-normal text-slate-400">vessels en route</span>
            </div>
            <div className="mt-2 flex items-center text-xs text-slate-400">
              <Ship className="w-3.5 h-3.5 text-teal-400 mr-1.5 flex-shrink-0" />
              <span>
                {isDelaySimulated
                  ? "Delayed ETA: Southampton in 18 days"
                  : "Next ETA: Southampton in 4 days"}
              </span>
            </div>
          </div>

          {/* Card 4: Forecast Headroom Warning / Breach */}
          <div
            className={`bg-[#14243D]/90 p-4 rounded-xl border shadow-sm relative overflow-hidden bg-gradient-to-br to-transparent ${
              isBreach
                ? "border-red-500/50 from-red-500/10"
                : "border-amber-500/40 from-amber-500/5"
            }`}
          >
            <div
              className={`flex items-center justify-between text-xs mb-1 ${
                isBreach ? "text-red-300" : "text-amber-300"
              }`}
            >
              <span className="flex items-center gap-1 font-semibold">
                <AlertTriangle
                  className={`w-3.5 h-3.5 ${isBreach ? "text-red-400" : "text-amber-400"}`}
                />
                {w7Status}
              </span>
              <span
                className={`text-[11px] font-bold ${
                  isBreach ? "text-red-400" : "text-amber-400"
                }`}
              >
                Week 7 Pinch
              </span>
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {formatGBP(w7CashK)}{" "}
              <span className="text-xs font-normal text-slate-400">projected</span>
            </div>
            <div
              className={`mt-2 text-xs ${
                isBreach ? "text-red-200/90" : "text-amber-200/80"
              }`}
            >
              {w7DiffK >= 0
                ? `+${formatGBP(w7DiffK)} above £50k target buffer`
                : `-${formatGBP(Math.abs(w7DiffK))} below £50k target buffer`}
            </div>
          </div>
        </div>

        {/* Middle Section: Cash Flow Chart & S2C Live Commitment */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 13-Week Cash-Flow Forecast Visualisation */}
          <div className="lg:col-span-2 bg-[#14243D]/80 p-4 sm:p-5 rounded-xl border border-slate-700/60 flex flex-col justify-between">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-teal-400" />
                  Rolling 13-Week Cash-Flow Forecast &amp; Headroom
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Illustrative scenario combining payment triggers, overheads and expected receipts
                </p>
              </div>

              {/* Scenario Simulation Toggle Button */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsDelaySimulated((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                    isDelaySimulated
                      ? "bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30"
                      : "bg-slate-800 text-slate-200 border border-slate-600/80 hover:bg-slate-700"
                  }`}
                >
                  {isDelaySimulated ? (
                    <>
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset Scenario</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-teal-400" />
                      <span>Simulate Shipment Delay</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Chart Legend */}
            <div className="flex flex-wrap items-center gap-4 text-xs mb-3">
              <span className="flex items-center gap-1.5 text-slate-300">
                <span className="w-3 h-0.5 bg-blue-500 inline-block rounded" /> Actuals (W1–W4)
              </span>
              <span className="flex items-center gap-1.5 text-slate-300">
                <span className="w-3 h-0.5 bg-teal-400 inline-block rounded" /> Forecast (W4–W13)
              </span>
              <span className="flex items-center gap-1.5 text-amber-400">
                <span className="w-3 h-0 border-t-2 border-dashed border-amber-400 inline-block" />{" "}
                £50k Min Headroom
              </span>
            </div>

            {/* Stable Recharts Responsive Chart */}
            <div className="w-full h-60 sm:h-64">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={chartData}
                  margin={{ top: 10, right: 12, left: 0, bottom: 4 }}
                >
                  <defs>
                    <linearGradient id="finceloraForecastFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#14B8A6" stopOpacity={0.32} />
                      <stop offset="100%" stopColor="#14B8A6" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="finceloraActualFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.22} />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid stroke="#334155" strokeDasharray="3 3" opacity={0.35} vertical={false} />

                  <XAxis
                    dataKey="week"
                    stroke="#64748B"
                    tick={{ fill: "#94A3B8", fontSize: 11 }}
                    tickLine={false}
                    axisLine={{ stroke: "#334155" }}
                    interval={0}
                  />

                  <YAxis
                    domain={[0, 150]}
                    ticks={[0, 25, 50, 75, 100, 125, 150]}
                    stroke="#64748B"
                    tick={{ fill: "#94A3B8", fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                    width={46}
                    tickFormatter={(val: number) => (val === 0 ? "£0" : `£${val}k`)}
                  />

                  <Tooltip
                    content={<CustomChartTooltip />}
                    cursor={{ stroke: "#475569", strokeWidth: 1, strokeDasharray: "3 3" }}
                    allowEscapeViewBox={{ x: false, y: false }}
                    wrapperStyle={{ zIndex: 20, outline: "none" }}
                  />

                  <ReferenceLine
                    y={HEADROOM_THRESHOLD}
                    stroke="#F59E0B"
                    strokeDasharray="5 5"
                    strokeWidth={1.5}
                    label={{
                      value: "£50k Min Headroom",
                      position: "insideTopLeft",
                      fill: "#FBBF24",
                      fontSize: 10,
                      fontWeight: 600
                    }}
                  />

                  {/* Historical Actuals (W1-W4) */}
                  <Area
                    type="monotone"
                    dataKey="actual"
                    name="Actuals"
                    stroke="#3B82F6"
                    strokeWidth={3}
                    fill="url(#finceloraActualFill)"
                    connectNulls={false}
                    isAnimationActive={!prefersReducedMotion}
                    animationDuration={650}
                    dot={false}
                    activeDot={{ r: 5, fill: "#3B82F6", stroke: "#FFFFFF", strokeWidth: 2 }}
                  />

                  {/* Projected Forecast (W4-W13) */}
                  <Area
                    type="monotone"
                    dataKey="forecast"
                    name="Forecast"
                    stroke="#14B8A6"
                    strokeWidth={3}
                    fill="url(#finceloraForecastFill)"
                    connectNulls={false}
                    isAnimationActive={!prefersReducedMotion}
                    animationDuration={650}
                    dot={<ForecastRiskDot />}
                    activeDot={{ r: 5, fill: "#14B8A6", stroke: "#FFFFFF", strokeWidth: 2 }}
                  />

                  {/* Explicit Line overlay for transition clarity without extra dots */}
                  <Line
                    type="monotone"
                    dataKey="forecast"
                    stroke="transparent"
                    dot={false}
                    activeDot={false}
                    isAnimationActive={false}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            {/* Sub-note */}
            <div className="mt-3 pt-2.5 border-t border-slate-700/60 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                Illustrative deterministic cash-flow forecast
              </span>
              <span
                className={`font-medium ${
                  isBreach ? "text-red-400" : "text-amber-400/90"
                }`}
              >
                {isBreach
                  ? "Breach Alert: Delayed receipts & 2 containers breach £50k buffer in Week 7"
                  : "Pinch Point Alert: 2 containers arrive simultaneously in Week 7"}
              </span>
            </div>
          </div>

          {/* Right Column: Shipment-to-Cash Live Tracker (Illustrative) */}
          <div className="bg-[#14243D]/80 p-5 rounded-xl border border-slate-700/60 space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Ship className="w-4 h-4 text-blue-400" />
                  Shipment Milestones (Illustrative)
                </h4>
                <span className="text-[11px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded font-mono">
                  PO-2026-088
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                40ft HC Container • Ningbo to Southampton
              </p>
            </div>

            {/* Vertical milestone progress stepper */}
            <div className="space-y-3 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-700">
              {/* Step 1 */}
              <div className="relative flex items-start gap-3 pl-1">
                <div className="w-5 h-5 rounded-full bg-teal-500 text-slate-900 flex items-center justify-center text-[10px] font-bold z-10">
                  ✓
                </div>
                <div className="text-xs">
                  <div className="font-semibold text-slate-200">Supplier Deposit (30%)</div>
                  <div className="text-slate-400">£18,500 on PO issuance</div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative flex items-start gap-3 pl-1">
                <div className="w-5 h-5 rounded-full bg-teal-500 text-slate-900 flex items-center justify-center text-[10px] font-bold z-10">
                  ✓
                </div>
                <div className="text-xs">
                  <div className="font-semibold text-slate-200">Vessel Departure (B/L Issued)</div>
                  <div className="text-slate-400">£42,800 supplier balance trigger</div>
                </div>
              </div>

              {/* Step 3: Current Milestone */}
              <div className="relative flex items-start gap-3 pl-1">
                <div
                  className={`w-5 h-5 rounded-full text-white flex items-center justify-center text-[10px] font-bold z-10 ${
                    isDelaySimulated ? "bg-amber-500" : "bg-blue-500"
                  }`}
                >
                  ⚓
                </div>
                <div className="text-xs">
                  <div
                    className={`font-semibold ${
                      isDelaySimulated ? "text-amber-300" : "text-blue-300"
                    }`}
                  >
                    Port Arrival &amp; Customs ({isDelaySimulated ? "Delayed" : "In Transit"})
                  </div>
                  <div className="text-slate-400">
                    {isDelaySimulated
                      ? "ETA shifted +14 days • Duty & VAT: £11,200"
                      : "ETA 4 days • Duty & Import VAT: £11,200"}
                  </div>
                </div>
              </div>

              {/* Step 4: Upcoming */}
              <div className="relative flex items-start gap-3 pl-1">
                <div className="w-5 h-5 rounded-full bg-slate-700 text-slate-400 flex items-center justify-center text-[10px] font-bold z-10">
                  4
                </div>
                <div className="text-xs">
                  <div className="font-semibold text-slate-400">Warehouse Receipt &amp; Stock</div>
                  <div className="text-slate-500">
                    {isDelaySimulated
                      ? "Receipts & availability deferred +14 days"
                      : "Haulage £1,150 • Expected stock availability"}
                  </div>
                </div>
              </div>
            </div>

            {/* Landed Cost & Gross Margin Widget (Illustrative) */}
            <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 text-xs space-y-1.5">
              <div className="flex justify-between items-center text-slate-300 font-medium">
                <span>Illustrative Landed Cost</span>
                <span className="text-white font-bold">£14.85 / unit</span>
              </div>
              <div className="flex justify-between items-center text-slate-400 text-[11px]">
                <span>Est. vs Actual Landed Cost</span>
                <span className="text-amber-400">+£0.65 (+4.5% freight)</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
                <div className="bg-teal-500 h-full w-[82%]" />
              </div>
              <div className="flex justify-between text-[10px] text-slate-400 pt-0.5">
                <span>Sample SKU-4809 Margin: 41.2%</span>
                <span className="text-teal-400">Above 35% target</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Operational Intelligence Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1 border-t border-slate-700/60 text-xs">
          <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
            <Boxes className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <div>
              <span className="font-semibold text-slate-200">Illustrative Inventory Alert:</span>
              <span className="text-slate-400 ml-1">
                {isDelaySimulated
                  ? "SKU-209 stock-out risk during 14-day delay"
                  : "SKU-209 stock-out in 18d without PO-091 delivery"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
            <ShieldAlert className="w-4 h-4 text-teal-400 flex-shrink-0" />
            <div>
              <span className="font-semibold text-slate-200">Illustrative Decision Ledger:</span>
              <span className="text-slate-400 ml-1">Sample approval log: PO-088</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
            <Clock className="w-4 h-4 text-blue-400 flex-shrink-0" />
            <div>
              <span className="font-semibold text-slate-200">Ledger Sync:</span>
              <span className="text-slate-400 ml-1">
                Simulated Xero &amp; QuickBooks Online integration
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
