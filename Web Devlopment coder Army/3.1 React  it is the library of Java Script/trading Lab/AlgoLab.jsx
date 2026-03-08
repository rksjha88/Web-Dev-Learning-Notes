import { useState, useEffect, useRef } from "react";

// ─── Color Tokens ───────────────────────────────────────────────────────────
const C = {
  bg: "#0b1120",
  surface: "#111827",
  card: "#151f2e",
  border: "#1e2d40",
  accent: "#0ea5e9",
  accentDim: "#0369a1",
  teal: "#14b8a6",
  profit: "#22c55e",
  loss: "#ef4444",
  warn: "#f59e0b",
  muted: "#4b6280",
  text: "#e2e8f0",
  textDim: "#94a3b8",
};

// ─── Mock Data ───────────────────────────────────────────────────────────────
const EQUITY_POINTS = (() => {
  let v = 100000, pts = [];
  for (let i = 0; i < 60; i++) {
    v += (Math.random() - 0.42) * 800;
    pts.push({ x: i, y: Math.max(94000, v) });
  }
  return pts;
})();

const POSITIONS = [
  { symbol: "NIFTY 24500 CE", qty: 25, entry: 142.5, ltp: 168.3, pnl: 645.0, side: "BUY" },
  { symbol: "BANKNIFTY FUT", qty: 1, entry: 48210, ltp: 48390, pnl: 180.0, side: "BUY" },
  { symbol: "RELIANCE 2800 PE", qty: 50, entry: 34.2, ltp: 28.6, pnl: -280.0, side: "SELL" },
];

const TRADES = [
  { time: "09:17:43", symbol: "NIFTY FUT", side: "BUY", qty: 1, price: 24318.5, exit: 24402.0, pnl: 83.5 },
  { time: "10:03:12", symbol: "BANKNIFTY CE", side: "SELL", qty: 25, price: 88.0, exit: 64.5, pnl: 587.5 },
  { time: "11:22:05", symbol: "NIFTY FUT", side: "SELL", qty: 1, price: 24488.0, exit: 24512.0, pnl: -24.0 },
  { time: "12:47:30", symbol: "HDFC BANK FUT", side: "BUY", qty: 1, price: 1624.0, exit: 1648.5, pnl: 24.5 },
  { time: "14:01:58", symbol: "NIFTY PE", side: "BUY", qty: 50, price: 45.0, exit: 68.0, pnl: 1150.0 },
];

const METRICS = [
  { label: "Win Rate", value: "67.4%", sub: "From 89 trades", color: C.profit, icon: "📈" },
  { label: "Max Drawdown", value: "−4.2%", sub: "₹4,200 peak drop", color: C.loss, icon: "📉" },
  { label: "Sharpe Ratio", value: "1.84", sub: "Annualized", color: C.accent, icon: "⚡" },
  { label: "Profit Factor", value: "2.31", sub: "Gross P/L ratio", color: C.teal, icon: "💎" },
];

// ─── Tiny SVG Equity Chart ───────────────────────────────────────────────────
function EquitySparkline({ points, w = 600, h = 160 }) {
  const minY = Math.min(...points.map(p => p.y));
  const maxY = Math.max(...points.map(p => p.y));
  const pad = { t: 16, b: 16, l: 0, r: 0 };
  const scaleX = i => (i / (points.length - 1)) * w;
  const scaleY = y => h - pad.b - ((y - minY) / (maxY - minY)) * (h - pad.t - pad.b);
  const d = points.map((p, i) => `${i === 0 ? "M" : "L"}${scaleX(i).toFixed(1)},${scaleY(p.y).toFixed(1)}`).join(" ");
  const area = d + ` L${w},${h} L0,${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height: h }}>
      <defs>
        <linearGradient id="eq-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={C.teal} stopOpacity="0.35" />
          <stop offset="100%" stopColor={C.teal} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#eq-grad)" />
      <path d={d} fill="none" stroke={C.teal} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* latest dot */}
      <circle cx={scaleX(points.length - 1)} cy={scaleY(points[points.length - 1].y)} r="4" fill={C.teal} />
    </svg>
  );
}

// ─── Candlestick Placeholder ─────────────────────────────────────────────────
function CandlestickPlaceholder() {
  const candles = Array.from({ length: 28 }, (_, i) => {
    const o = 100 + Math.random() * 40;
    const c = o + (Math.random() - 0.48) * 20;
    const h = Math.max(o, c) + Math.random() * 8;
    const l = Math.min(o, c) - Math.random() * 8;
    return { o, c, h, l, bull: c >= o };
  });
  const allY = candles.flatMap(c => [c.h, c.l]);
  const minY = Math.min(...allY), maxY = Math.max(...allY);
  const W = 560, H = 160;
  const sy = y => H - 4 - ((y - minY) / (maxY - minY)) * (H - 8);
  const cw = 14, gap = 6;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: H }}>
      {candles.map((c, i) => {
        const x = i * (cw + gap) + 4;
        const top = sy(Math.max(c.o, c.c));
        const bot = sy(Math.min(c.o, c.c));
        const col = c.bull ? C.profit : C.loss;
        return (
          <g key={i}>
            <line x1={x + cw / 2} y1={sy(c.h)} x2={x + cw / 2} y2={sy(c.l)} stroke={col} strokeWidth="1.5" />
            <rect x={x} y={top} width={cw} height={Math.max(2, bot - top)} fill={col} rx="1" opacity="0.9" />
          </g>
        );
      })}
    </svg>
  );
}

// ─── Mini Sparkline ──────────────────────────────────────────────────────────
function MiniSpark({ color = C.teal }) {
  const pts = Array.from({ length: 20 }, (_, i) => ({ x: i, y: 50 + (Math.random() - 0.45) * 30 }));
  const d = pts.map((p, i) => `${i === 0 ? "M" : "L"}${(p.x / 19) * 100},${100 - p.y}`).join(" ");
  return (
    <svg viewBox="0 0 100 100" className="w-16 h-8" preserveAspectRatio="none">
      <path d={d} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Badge ───────────────────────────────────────────────────────────────────
function Badge({ label, color, bg }) {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold" style={{ background: bg, color }}>
      {label}
    </span>
  );
}

// ─── Sidebar ─────────────────────────────────────────────────────────────────
const NAV = [
  { id: "dashboard", icon: "◈", label: "Dashboard" },
  { id: "strategy", icon: "⟨/⟩", label: "Strategy Editor" },
  { id: "backtest", icon: "⏱", label: "Backtesting" },
  { id: "live", icon: "◉", label: "Live Trading" },
  { id: "risk", icon: "⛨", label: "Risk Management" },
  { id: "logs", icon: "☰", label: "Trade Logs" },
];

function Sidebar({ active, setActive }) {
  return (
    <aside className="fixed left-0 top-0 h-screen flex flex-col z-20" style={{ width: 240, background: C.surface, borderRight: `1px solid ${C.border}` }}>
      {/* Logo */}
      <div className="flex items-center gap-2 px-6 py-5" style={{ borderBottom: `1px solid ${C.border}` }}>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold" style={{ background: `linear-gradient(135deg, ${C.accent}, ${C.teal})` }}>A</div>
        <span className="text-base font-bold tracking-tight" style={{ color: C.text, fontFamily: "'DM Mono', monospace" }}>AlgoLab</span>
        <span className="ml-auto text-xs px-1.5 py-0.5 rounded" style={{ background: "#0c2a1a", color: C.profit, fontFamily: "monospace" }}>v2.1</span>
      </div>

      {/* Section label */}
      <div className="px-6 pt-5 pb-2">
        <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: C.muted }}>Navigation</span>
      </div>

      {/* Nav Items */}
      <nav className="flex flex-col gap-0.5 px-3 flex-1">
        {NAV.map(n => {
          const isActive = active === n.id;
          return (
            <button
              key={n.id}
              onClick={() => setActive(n.id)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 text-left w-full"
              style={{
                background: isActive ? `linear-gradient(90deg, ${C.accent}22, ${C.teal}11)` : "transparent",
                color: isActive ? C.accent : C.textDim,
                borderLeft: isActive ? `2px solid ${C.accent}` : "2px solid transparent",
              }}
            >
              <span className="w-5 text-center text-base leading-none" style={{ fontFamily: "monospace" }}>{n.icon}</span>
              {n.label}
              {n.id === "live" && (
                <span className="ml-auto w-2 h-2 rounded-full animate-pulse" style={{ background: C.profit }} />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4" style={{ borderTop: `1px solid ${C.border}` }}>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: C.accentDim, color: "#fff" }}>RK</div>
          <div>
            <p className="text-xs font-semibold" style={{ color: C.text }}>Rahul Kumar</p>
            <p className="text-xs" style={{ color: C.muted }}>Pro Trader</p>
          </div>
          <div className="ml-auto w-2 h-2 rounded-full" style={{ background: C.profit }} />
        </div>
      </div>
    </aside>
  );
}

// ─── Header ──────────────────────────────────────────────────────────────────
function Header({ liveActive, setLiveActive }) {
  const [time, setTime] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(t); }, []);
  const pnl = 2347.50;
  const risk = "Safe";
  const riskColor = { Safe: C.profit, Moderate: C.warn, Locked: C.loss }[risk];
  const riskBg = { Safe: "#0c2a1a", Moderate: "#1c1505", Locked: "#200808" }[risk];
  const riskDot = { Safe: "🟢", Moderate: "🟡", Locked: "🔴" }[risk];

  return (
    <header className="fixed top-0 right-0 z-10 flex items-center gap-4 px-6 py-3" style={{ left: 240, background: `${C.surface}ee`, borderBottom: `1px solid ${C.border}`, backdropFilter: "blur(8px)" }}>
      {/* Time */}
      <span className="text-xs font-mono" style={{ color: C.muted }}>{time.toLocaleTimeString("en-IN", { hour12: false })}</span>

      <div className="flex-1" />

      {/* Balance */}
      <div className="flex flex-col items-end">
        <span className="text-xs" style={{ color: C.muted }}>Account Balance</span>
        <span className="text-sm font-bold font-mono" style={{ color: C.text }}>₹1,02,347.50</span>
      </div>

      {/* Divider */}
      <div className="w-px h-8" style={{ background: C.border }} />

      {/* P&L */}
      <div className="flex flex-col items-end">
        <span className="text-xs" style={{ color: C.muted }}>Today P&amp;L</span>
        <span className="text-sm font-bold font-mono" style={{ color: pnl >= 0 ? C.profit : C.loss }}>
          {pnl >= 0 ? "+" : ""}₹{pnl.toFixed(2)}
        </span>
      </div>

      {/* Divider */}
      <div className="w-px h-8" style={{ background: C.border }} />

      {/* Risk Status */}
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl" style={{ background: riskBg, border: `1px solid ${riskColor}44` }}>
        <span className="text-xs">{riskDot}</span>
        <span className="text-xs font-semibold" style={{ color: riskColor }}>Risk: {risk}</span>
      </div>

      {/* Live Toggle */}
      <button
        onClick={() => setLiveActive(v => !v)}
        className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200"
        style={{
          background: liveActive ? `linear-gradient(135deg, #7f1d1d, ${C.loss})` : `linear-gradient(135deg, ${C.accentDim}, ${C.accent})`,
          color: "#fff",
          boxShadow: liveActive ? `0 0 12px ${C.loss}55` : `0 0 12px ${C.accent}55`,
        }}
      >
        <span className={`w-2 h-2 rounded-full ${liveActive ? "animate-pulse" : ""}`} style={{ background: liveActive ? "#fff" : "#fff" }} />
        {liveActive ? "Stop Live" : "Start Live"}
      </button>
    </header>
  );
}

// ─── MetricCard ──────────────────────────────────────────────────────────────
function MetricCard({ label, value, sub, color, icon }) {
  return (
    <div className="rounded-2xl p-5 flex flex-col gap-3 transition-transform duration-150 hover:-translate-y-0.5 cursor-default" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: `0 4px 24px #00000033` }}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: C.muted }}>{label}</span>
        <span className="text-lg">{icon}</span>
      </div>
      <div className="text-2xl font-bold font-mono" style={{ color }}>{value}</div>
      <div className="flex items-center justify-between">
        <span className="text-xs" style={{ color: C.textDim }}>{sub}</span>
        <MiniSpark color={color} />
      </div>
    </div>
  );
}

// ─── Section Title ───────────────────────────────────────────────────────────
function SectionTitle({ title, sub }) {
  return (
    <div className="mb-4">
      <h2 className="text-base font-bold" style={{ color: C.text }}>{title}</h2>
      {sub && <p className="text-xs mt-0.5" style={{ color: C.muted }}>{sub}</p>}
    </div>
  );
}

// ─── Card Wrapper ─────────────────────────────────────────────────────────────
function Card({ children, className = "", style = {} }) {
  return (
    <div className={`rounded-2xl p-5 ${className}`} style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: "0 4px 32px #00000033", ...style }}>
      {children}
    </div>
  );
}

// ─── Dashboard Page ───────────────────────────────────────────────────────────
function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Equity Curve */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <div>
            <SectionTitle title="Equity Curve" sub="Intraday capital progression" />
          </div>
          <div className="flex items-center gap-2">
            {["1D", "1W", "1M"].map(t => (
              <button key={t} className="px-3 py-1 rounded-lg text-xs font-semibold transition-all" style={{ background: t === "1D" ? C.accent : C.border, color: t === "1D" ? "#fff" : C.textDim }}>{t}</button>
            ))}
          </div>
        </div>
        <div className="relative">
          <EquitySparkline points={EQUITY_POINTS} w={700} h={160} />
          <div className="absolute top-2 right-2 text-xs font-mono px-2 py-1 rounded-lg" style={{ background: "#0c2a1a", color: C.profit }}>+2.34% today</div>
        </div>
        <div className="flex gap-6 mt-3 pt-3" style={{ borderTop: `1px solid ${C.border}` }}>
          {[["Open", "₹1,00,000"], ["High", "₹1,02,890"], ["Current", "₹1,02,347"], ["Drawdown", "−₹1,200"]].map(([l, v]) => (
            <div key={l}>
              <p className="text-xs" style={{ color: C.muted }}>{l}</p>
              <p className="text-sm font-mono font-semibold" style={{ color: C.text }}>{v}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Metrics Grid */}
      <div className="grid grid-cols-4 gap-4">
        {METRICS.map(m => <MetricCard key={m.label} {...m} />)}
      </div>

      {/* Open Positions */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <SectionTitle title="Open Positions" sub={`${POSITIONS.length} active positions`} />
          <Badge label="Live" color={C.profit} bg="#0c2a1a" />
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ color: C.muted, borderBottom: `1px solid ${C.border}` }}>
              {["Symbol", "Side", "Qty", "Entry", "LTP", "P&L"].map(h => (
                <th key={h} className="text-left pb-2 font-semibold text-xs uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {POSITIONS.map((p, i) => (
              <tr key={i} className="transition-colors hover:bg-white hover:bg-opacity-5" style={{ borderBottom: `1px solid ${C.border}22` }}>
                <td className="py-2.5 font-mono font-semibold" style={{ color: C.text }}>{p.symbol}</td>
                <td><Badge label={p.side} color={p.side === "BUY" ? C.profit : C.loss} bg={p.side === "BUY" ? "#0c2a1a" : "#200808"} /></td>
                <td className="font-mono" style={{ color: C.textDim }}>{p.qty}</td>
                <td className="font-mono" style={{ color: C.textDim }}>₹{p.entry.toLocaleString()}</td>
                <td className="font-mono font-semibold" style={{ color: C.text }}>₹{p.ltp.toLocaleString()}</td>
                <td className="font-mono font-bold" style={{ color: p.pnl >= 0 ? C.profit : C.loss }}>{p.pnl >= 0 ? "+" : ""}₹{p.pnl.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

// ─── Strategy Editor ──────────────────────────────────────────────────────────
const SAMPLE_CODE = `# AlgoLab Strategy: VWAP Momentum Breakout
# Author: Rahul Kumar | Version: 2.1.0

import pandas as pd
import numpy as np
from datetime import datetime

class VWAPMomentum:
    def __init__(self, symbol="NIFTY", lot_size=50):
        self.symbol = symbol
        self.lot_size = lot_size
        self.position = 0
        self.entry_price = 0

    def calculate_vwap(self, df):
        """Rolling VWAP calculation"""
        typical_price = (df['high'] + df['low'] + df['close']) / 3
        vwap = (typical_price * df['volume']).cumsum() / df['volume'].cumsum()
        return vwap

    def generate_signal(self, df):
        df['vwap'] = self.calculate_vwap(df)
        df['momentum'] = df['close'].pct_change(5)
        df['vol_ratio'] = df['volume'] / df['volume'].rolling(20).mean()

        latest = df.iloc[-1]
        if latest['close'] > latest['vwap'] * 1.002 and \\
           latest['momentum'] > 0.003 and latest['vol_ratio'] > 1.5:
            return "BUY"
        elif latest['close'] < latest['vwap'] * 0.998 and \\
             latest['momentum'] < -0.003:
            return "SELL"
        return "HOLD"
`;

function StrategyEditor() {
  const [lang, setLang] = useState("Python");
  const [code, setCode] = useState(SAMPLE_CODE);
  const [saved, setSaved] = useState(false);
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <SectionTitle title="Strategy Editor" sub="Write, test, and deploy your trading logic" />
        <div className="flex items-center gap-2">
          {["Python", "C++"].map(l => (
            <button key={l} onClick={() => setLang(l)} className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all" style={{ background: lang === l ? C.accent : C.border, color: lang === l ? "#fff" : C.textDim }}>{l}</button>
          ))}
        </div>
      </div>
      <Card style={{ padding: 0 }}>
        {/* Editor chrome */}
        <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: `1px solid ${C.border}` }}>
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full" style={{ background: "#ef4444" }} />
            <div className="w-3 h-3 rounded-full" style={{ background: "#f59e0b" }} />
            <div className="w-3 h-3 rounded-full" style={{ background: "#22c55e" }} />
          </div>
          <span className="text-xs font-mono ml-2" style={{ color: C.muted }}>strategy.py — AlgoLab Editor</span>
          <div className="ml-auto flex items-center gap-1 text-xs font-mono px-2 py-0.5 rounded" style={{ background: "#0c2a1a", color: C.profit }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: C.profit }} />
            {lang}
          </div>
        </div>
        <div className="relative">
          {/* Line numbers */}
          <div className="absolute top-0 left-0 bottom-0 w-10 flex flex-col pt-4 pb-4 text-right pr-2 select-none" style={{ color: C.muted, fontFamily: "monospace", fontSize: 12, borderRight: `1px solid ${C.border}` }}>
            {code.split("\n").map((_, i) => <div key={i} style={{ lineHeight: "1.65" }}>{i + 1}</div>)}
          </div>
          <textarea
            value={code}
            onChange={e => setCode(e.target.value)}
            spellCheck={false}
            className="w-full resize-none outline-none pl-14 pr-4 pt-4 pb-4 text-sm leading-relaxed"
            style={{ fontFamily: "'Fira Code', 'Cascadia Code', monospace", background: "transparent", color: "#7dd3fc", minHeight: 360, caretColor: C.accent }}
            rows={code.split("\n").length + 2}
          />
        </div>
      </Card>
      {/* Action buttons */}
      <div className="flex gap-3">
        <button onClick={handleSave} className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all" style={{ background: saved ? C.profit : C.border, color: saved ? "#fff" : C.textDim }}>
          {saved ? "✓ Saved!" : "💾 Save Strategy"}
        </button>
        <button className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:brightness-110" style={{ background: `${C.accent}22`, color: C.accent, border: `1px solid ${C.accent}44` }}>
          ▶ Run Backtest
        </button>
        <button className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:brightness-110" style={{ background: `${C.teal}22`, color: C.teal, border: `1px solid ${C.teal}44` }}>
          🚀 Deploy Live
        </button>
        <div className="ml-auto flex items-center gap-2 text-xs" style={{ color: C.muted }}>
          <span>Last saved: 14:22:03</span>
        </div>
      </div>
    </div>
  );
}

// ─── Backtest Page ────────────────────────────────────────────────────────────
function Backtest() {
  return (
    <div className="space-y-5">
      <SectionTitle title="Backtesting Engine" sub="Historical simulation — NIFTY 50 | 5min | Jan–Mar 2024" />
      <div className="grid grid-cols-3 gap-4">
        {[["Net Profit", "+₹24,350", C.profit], ["Total Trades", "89", C.accent], ["Avg Trade", "+₹273.60", C.teal], ["Win Rate", "67.4%", C.profit], ["Max DD", "−₹4,200", C.loss], ["Profit Factor", "2.31", C.teal]].map(([l, v, c]) => (
          <div key={l} className="rounded-xl px-4 py-3 flex justify-between items-center" style={{ background: C.card, border: `1px solid ${C.border}` }}>
            <span className="text-xs" style={{ color: C.muted }}>{l}</span>
            <span className="text-sm font-bold font-mono" style={{ color: c }}>{v}</span>
          </div>
        ))}
      </div>
      <Card>
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold" style={{ color: C.text }}>Price Chart — NIFTY FUT</span>
          <div className="flex gap-2">
            {["1m", "5m", "15m", "1h"].map(t => (
              <button key={t} className="px-2 py-0.5 rounded text-xs font-mono" style={{ background: t === "5m" ? C.accent : C.border, color: t === "5m" ? "#fff" : C.textDim }}>{t}</button>
            ))}
          </div>
        </div>
        <CandlestickPlaceholder />
      </Card>
      <Card>
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold" style={{ color: C.text }}>Trade History</span>
          <span className="text-xs font-mono px-2 py-0.5 rounded" style={{ background: "#0c2a1a", color: C.profit }}>89 trades</span>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ color: C.muted, borderBottom: `1px solid ${C.border}` }}>
              {["Time", "Symbol", "Side", "Qty", "Entry", "Exit", "P&L"].map(h => <th key={h} className="text-left pb-2 text-xs uppercase tracking-wider font-semibold">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {TRADES.map((t, i) => (
              <tr key={i} className="hover:bg-white hover:bg-opacity-5 transition-colors" style={{ borderBottom: `1px solid ${C.border}22` }}>
                <td className="py-2 font-mono text-xs" style={{ color: C.muted }}>{t.time}</td>
                <td className="font-mono font-semibold text-xs" style={{ color: C.text }}>{t.symbol}</td>
                <td><Badge label={t.side} color={t.side === "BUY" ? C.profit : C.loss} bg={t.side === "BUY" ? "#0c2a1a" : "#200808"} /></td>
                <td className="font-mono text-xs" style={{ color: C.textDim }}>{t.qty}</td>
                <td className="font-mono text-xs" style={{ color: C.textDim }}>{t.price.toFixed(1)}</td>
                <td className="font-mono text-xs" style={{ color: C.textDim }}>{t.exit.toFixed(1)}</td>
                <td className="font-mono font-bold text-xs" style={{ color: t.pnl >= 0 ? C.profit : C.loss }}>{t.pnl >= 0 ? "+" : ""}₹{t.pnl.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

// ─── Live Trading Page ────────────────────────────────────────────────────────
function LiveTrading({ liveActive }) {
  const [price, setPrice] = useState(24388.5);
  useEffect(() => {
    if (!liveActive) return;
    const t = setInterval(() => setPrice(p => +(p + (Math.random() - 0.5) * 6).toFixed(1)), 800);
    return () => clearInterval(t);
  }, [liveActive]);
  const entry = 24318.5;
  const sl = 24280.0;
  const target = 24450.0;
  const pnl = (price - entry) * 50;
  const progress = Math.max(0, Math.min(100, ((price - sl) / (target - sl)) * 100));

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <SectionTitle title="Live Trading" sub="Real-time market feed and position control" />
        {liveActive
          ? <Badge label="● LIVE" color={C.profit} bg="#0c2a1a" />
          : <Badge label="○ OFFLINE" color={C.muted} bg={C.border} />}
      </div>
      <div className="grid grid-cols-2 gap-5">
        {/* Price Card */}
        <Card>
          <p className="text-xs uppercase tracking-widest font-semibold mb-1" style={{ color: C.muted }}>NIFTY FUT — Live Price</p>
          <div className="flex items-end gap-3 mb-4">
            <span className="text-4xl font-black font-mono" style={{ color: C.text }}>{price.toFixed(1)}</span>
            <span className="text-sm font-semibold mb-1" style={{ color: price > entry ? C.profit : C.loss }}>
              {price > entry ? "▲" : "▼"} {Math.abs(price - entry).toFixed(1)} ({((price / entry - 1) * 100).toFixed(2)}%)
            </span>
          </div>
          <EquitySparkline points={Array.from({ length: 30 }, (_, i) => ({ x: i, y: 24320 + Math.sin(i / 4) * 60 + Math.random() * 20 }))} w={400} h={80} />
          <div className="grid grid-cols-3 gap-3 mt-3 pt-3" style={{ borderTop: `1px solid ${C.border}` }}>
            {[["Open", "24305.0"], ["High", "24412.5"], ["Low", "24288.0"]].map(([l, v]) => (
              <div key={l}>
                <p className="text-xs" style={{ color: C.muted }}>{l}</p>
                <p className="text-sm font-mono font-semibold" style={{ color: C.text }}>{v}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Position Card */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs uppercase tracking-widest font-semibold" style={{ color: C.muted }}>Current Position</p>
            <Badge label="LONG" color={C.profit} bg="#0c2a1a" />
          </div>
          <div className="space-y-3">
            {[["Entry Price", `₹${entry}`], ["Quantity", "1 Lot (50 units)"], ["Strategy", "VWAP Momentum"]].map(([l, v]) => (
              <div key={l} className="flex justify-between">
                <span className="text-sm" style={{ color: C.textDim }}>{l}</span>
                <span className="text-sm font-semibold font-mono" style={{ color: C.text }}>{v}</span>
              </div>
            ))}
            <div className="flex justify-between pt-1" style={{ borderTop: `1px solid ${C.border}` }}>
              <span className="text-sm" style={{ color: C.textDim }}>Unrealized P&L</span>
              <span className="text-base font-bold font-mono" style={{ color: pnl >= 0 ? C.profit : C.loss }}>{pnl >= 0 ? "+" : ""}₹{pnl.toFixed(2)}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* SL / Target */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm font-semibold" style={{ color: C.text }}>Risk / Reward Meter</p>
          <span className="text-xs font-mono" style={{ color: C.muted }}>R:R = 1:2.5</span>
        </div>
        <div className="relative h-6 rounded-full overflow-hidden mb-3" style={{ background: C.border }}>
          <div className="absolute inset-y-0 left-0 rounded-full transition-all duration-500" style={{ width: `${progress}%`, background: `linear-gradient(90deg, ${C.loss}, ${C.warn}, ${C.profit})` }} />
          <div className="absolute inset-0 flex items-center justify-center text-xs font-bold" style={{ color: "#fff" }}>{progress.toFixed(0)}% to target</div>
        </div>
        <div className="flex justify-between text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded" style={{ background: C.loss }} />
            <span style={{ color: C.textDim }}>Stop Loss</span>
            <span className="font-mono font-bold" style={{ color: C.loss }}>₹{sl.toFixed(1)}</span>
          </div>
          <div className="text-center">
            <span className="font-mono text-xs" style={{ color: C.muted }}>Current: </span>
            <span className="font-mono font-bold" style={{ color: C.text }}>₹{price.toFixed(1)}</span>
          </div>
          <div className="flex items-center gap-2">
            <span style={{ color: C.textDim }}>Target</span>
            <span className="font-mono font-bold" style={{ color: C.profit }}>₹{target.toFixed(1)}</span>
            <div className="w-3 h-3 rounded" style={{ background: C.profit }} />
          </div>
        </div>
        <button className="mt-5 w-full py-3 rounded-xl text-sm font-bold tracking-wide transition-all hover:brightness-110" style={{ background: `linear-gradient(135deg, #7f1d1d, ${C.loss})`, color: "#fff", boxShadow: `0 0 20px ${C.loss}44` }}>
          ✕ Manual Close Position
        </button>
      </Card>
    </div>
  );
}

// ─── Risk Management ──────────────────────────────────────────────────────────
function RiskManagement() {
  const [kill, setKill] = useState(false);
  const [fields, setFields] = useState({ riskPct: "1.5", maxLoss: "5000", maxTrades: "10" });
  return (
    <div className="space-y-5">
      <SectionTitle title="Risk Management" sub="Configure global risk parameters for all strategies" />

      {/* Kill Switch */}
      <div className="rounded-2xl p-5 flex items-center justify-between" style={{ background: kill ? "#200808" : C.card, border: `1px solid ${kill ? C.loss + "88" : C.border}`, boxShadow: kill ? `0 0 24px ${C.loss}33` : "none", transition: "all 0.3s" }}>
        <div>
          <p className="font-bold text-sm" style={{ color: kill ? C.loss : C.text }}>🔴 Emergency Kill Switch</p>
          <p className="text-xs mt-1" style={{ color: C.muted }}>Immediately cancel all orders and flatten all positions</p>
        </div>
        <button
          onClick={() => setKill(v => !v)}
          className="px-6 py-2.5 rounded-xl font-bold text-sm transition-all"
          style={{ background: kill ? C.loss : C.border, color: kill ? "#fff" : C.textDim, boxShadow: kill ? `0 0 16px ${C.loss}55` : "none" }}
        >
          {kill ? "KILL ACTIVE" : "Activate Kill Switch"}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {[
          { key: "riskPct", label: "Risk Per Trade (%)", hint: "Max capital at risk per trade", suffix: "%" },
          { key: "maxLoss", label: "Max Daily Loss (₹)", hint: "Auto-halt when breached", suffix: "₹" },
          { key: "maxTrades", label: "Max Trades Per Day", hint: "Total order limit per session", suffix: "#" },
        ].map(f => (
          <Card key={f.key}>
            <label className="text-xs font-semibold uppercase tracking-widest block mb-1" style={{ color: C.muted }}>{f.label}</label>
            <p className="text-xs mb-3" style={{ color: C.textDim }}>{f.hint}</p>
            <div className="flex items-center gap-2">
              <span className="text-sm font-mono" style={{ color: C.muted }}>{f.suffix}</span>
              <input
                type="number"
                value={fields[f.key]}
                onChange={e => setFields(v => ({ ...v, [f.key]: e.target.value }))}
                className="flex-1 rounded-lg px-3 py-2 text-sm font-mono outline-none"
                style={{ background: C.bg, border: `1px solid ${C.border}`, color: C.text }}
              />
            </div>
          </Card>
        ))}

        <Card>
          <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: C.muted }}>Daily Usage</p>
          <p className="text-xs mb-3" style={{ color: C.textDim }}>Risk consumed today</p>
          <div className="space-y-2">
            {[["Capital Used", 38, C.accent], ["Daily Loss", 47, C.warn], ["Trade Count", 30, C.teal]].map(([l, p, c]) => (
              <div key={l}>
                <div className="flex justify-between text-xs mb-1">
                  <span style={{ color: C.muted }}>{l}</span>
                  <span style={{ color: c }}>{p}%</span>
                </div>
                <div className="h-1.5 rounded-full" style={{ background: C.border }}>
                  <div className="h-full rounded-full transition-all" style={{ width: `${p}%`, background: c }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="flex gap-3">
        <button className="px-5 py-2.5 rounded-xl text-sm font-semibold" style={{ background: C.accent, color: "#fff" }}>Save Parameters</button>
        <button className="px-5 py-2.5 rounded-xl text-sm font-semibold" style={{ background: C.border, color: C.textDim }}>Reset to Defaults</button>
      </div>
    </div>
  );
}

// ─── Trade Logs ───────────────────────────────────────────────────────────────
function TradeLogs() {
  const allTrades = [...TRADES, ...TRADES.map(t => ({ ...t, pnl: -t.pnl * 0.4, side: t.side === "BUY" ? "SELL" : "BUY" }))].sort(() => Math.random() - 0.5);
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <SectionTitle title="Trade Logs" sub="Complete execution history for the current session" />
        <div className="flex gap-2">
          <button className="px-3 py-1.5 rounded-lg text-xs font-semibold" style={{ background: C.teal, color: "#fff" }}>Export CSV</button>
          <button className="px-3 py-1.5 rounded-lg text-xs font-semibold" style={{ background: C.border, color: C.textDim }}>Filter</button>
        </div>
      </div>
      <Card>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ color: C.muted, borderBottom: `1px solid ${C.border}` }}>
              {["#", "Time", "Symbol", "Side", "Qty", "Entry", "Exit", "P&L", "Status"].map(h => <th key={h} className="text-left pb-3 text-xs uppercase tracking-wider font-semibold">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {allTrades.map((t, i) => (
              <tr key={i} className="hover:bg-white hover:bg-opacity-5 transition-colors" style={{ borderBottom: `1px solid ${C.border}22` }}>
                <td className="py-2.5 text-xs font-mono" style={{ color: C.muted }}>{i + 1}</td>
                <td className="font-mono text-xs" style={{ color: C.muted }}>{t.time}</td>
                <td className="font-mono font-semibold text-xs" style={{ color: C.text }}>{t.symbol}</td>
                <td><Badge label={t.side} color={t.side === "BUY" ? C.profit : C.loss} bg={t.side === "BUY" ? "#0c2a1a" : "#200808"} /></td>
                <td className="font-mono text-xs" style={{ color: C.textDim }}>{t.qty}</td>
                <td className="font-mono text-xs" style={{ color: C.textDim }}>{t.price.toFixed(1)}</td>
                <td className="font-mono text-xs" style={{ color: C.textDim }}>{t.exit.toFixed(1)}</td>
                <td className="font-mono font-bold text-xs" style={{ color: t.pnl >= 0 ? C.profit : C.loss }}>{t.pnl >= 0 ? "+" : ""}₹{Math.abs(t.pnl).toFixed(1)}</td>
                <td><Badge label="Closed" color={C.muted} bg={C.border} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [active, setActive] = useState("dashboard");
  const [liveActive, setLiveActive] = useState(false);

  const pages = {
    dashboard: <Dashboard />,
    strategy: <StrategyEditor />,
    backtest: <Backtest />,
    live: <LiveTrading liveActive={liveActive} />,
    risk: <RiskManagement />,
    logs: <TradeLogs />,
  };

  return (
    <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'IBM Plex Sans', 'DM Sans', system-ui, sans-serif" }}>
      <Sidebar active={active} setActive={setActive} />
      <Header liveActive={liveActive} setLiveActive={setLiveActive} />
      <main style={{ marginLeft: 240, paddingTop: 60 }}>
        <div className="p-6 max-w-6xl">
          {pages[active]}
        </div>
      </main>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;600;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; background: #0b1120; }
        ::-webkit-scrollbar-thumb { background: #1e2d40; border-radius: 4px; }
        textarea { scrollbar-width: thin; }
      `}</style>
    </div>
  );
}
