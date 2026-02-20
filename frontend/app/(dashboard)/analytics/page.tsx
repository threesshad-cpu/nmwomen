"use client";

import React from "react";
import dynamic from "next/dynamic";
import { BarChart3, Brain, TrendingUp, Zap, AlertTriangle, Target } from "lucide-react";
import { useSos } from "@/app/context/SosContext";

const AnalyticsCharts = dynamic(() => import("@/app/components/AnalyticsCharts"), { ssr: false });

/* ── Datasets ──────────────────────────────────────────── */
const HOTSPOTS = [
    { zone: "North-7", incidents: 14, severity: 92 },
    { zone: "South-3", incidents: 8, severity: 64 },
    { zone: "East-1", incidents: 11, severity: 78 },
    { zone: "West-2", incidents: 5, severity: 40 },
    { zone: "Central", incidents: 9, severity: 71 },
    { zone: "Port-Zone", incidents: 6, severity: 48 },
];

const TIME_OF_DAY = [
    { hour: "00:00", threats: 2, stress: 18 },
    { hour: "02:00", threats: 1, stress: 12 },
    { hour: "04:00", threats: 3, stress: 22 },
    { hour: "06:00", threats: 5, stress: 35 },
    { hour: "08:00", threats: 8, stress: 58 },
    { hour: "10:00", threats: 6, stress: 44 },
    { hour: "12:00", threats: 9, stress: 67 },
    { hour: "14:00", threats: 7, stress: 52 },
    { hour: "16:00", threats: 11, stress: 80 },
    { hour: "18:00", threats: 15, stress: 94 },
    { hour: "20:00", threats: 12, stress: 82 },
    { hour: "22:00", threats: 7, stress: 54 },
];

const RADAR_DATA = [
    { metric: "HR Spike", score: 88 },
    { metric: "GSR Surge", score: 72 },
    { metric: "G-Force", score: 94 },
    { metric: "Zone Risk", score: 68 },
    { metric: "Time Risk", score: 80 },
    { metric: "Recurrence", score: 62 },
];

const AI_INSIGHTS = [
    { icon: <AlertTriangle size={14} color="#f87171" />, title: "High-Risk Window Detected", desc: "18:00–20:00 shows 94th-percentile stress index. Recommend 2× patrol density in North-7.", confidence: 92, color: "#ef4444" },
    { icon: <Target size={14} color="#fbbf24" />, title: "Zone North-7 Recurrence Pattern", desc: "14 incidents in 7 days. AI predicts 87% probability of SOS event within 24h.", confidence: 87, color: "#f59e0b" },
    { icon: <Zap size={14} color="#60a5fa" />, title: "Physiological Pre-SOS Signature", desc: "HR > 95 bpm + GSR > 0.8 μS at T-90s predicts imminent SOS with 79% accuracy.", confidence: 79, color: "#3b82f6" },
    { icon: <TrendingUp size={14} color="#4ade80" />, title: "Thursday Spike Anomaly", desc: "Thursday incidents 3× higher than baseline. Cross-reference with local event calendar.", confidence: 74, color: "#10b981" },
];

function HeatCell({ value, label }: { value: number; label: string }) {
    const alpha = Math.max(0.1, value / 100);
    const hue = value > 70 ? 0 : value > 40 ? 38 : 142;
    return (
        <div
            title={`${label}: ${value}`}
            style={{ height: 40, borderRadius: 6, background: `hsla(${hue},80%,50%,${alpha})`, border: `1px solid hsla(${hue},80%,50%,${Math.min(1, alpha + 0.2)})`, display: "flex", alignItems: "center", justifyContent: "center" }}
        >
            <span className="font-mono" style={{ fontSize: "0.65rem", fontWeight: 700, color: "rgba(255,255,255,0.9)" }}>{value}</span>
        </div>
    );
}

export default function AnalyticsPage() {
    return (
        <div style={{ padding: "24px 28px", minHeight: "100vh" }}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
                <div>
                    <h1 style={{ fontSize: "1.4rem", fontWeight: 900, color: "var(--text-hi)", letterSpacing: "-0.02em" }}>Predictive AI Analytics</h1>
                    <p style={{ fontSize: "0.8rem", color: "var(--text-md)", marginTop: 4 }}>Stress hotspot mapping, threat pattern recognition &amp; early-warning intelligence</p>
                </div>
                <span className="badge badge-dispatch"><Brain size={12} />AI MODEL: SK-PREDICT v1.4</span>
            </div>

            {/* KPI strip */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 20 }}>
                {[
                    { label: "TOTAL INCIDENTS (30d)", value: "283", unit: "", accent: "#ef4444" },
                    { label: "SOS EVENTS (30d)", value: "47", unit: "", accent: "#f59e0b" },
                    { label: "AVG RESPONSE TIME", value: "4.2", unit: "min", accent: "#3b82f6" },
                    { label: "PREDICTION ACCURACY", value: "84", unit: "%", accent: "#10b981" },
                ].map(({ label, value, unit, accent }) => (
                    <div key={label} className="glass" style={{ padding: "16px 20px", borderTop: `2px solid ${accent}` }}>
                        <p style={{ fontSize: "0.64rem", color: "var(--text-lo)", letterSpacing: "0.1em", fontWeight: 700, marginBottom: 8 }}>{label}</p>
                        <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                            <span className="stat-value" style={{ fontSize: "2.2rem", fontWeight: 900, lineHeight: 1 }}>{value}</span>
                            {unit && <span style={{ fontSize: "0.75rem", color: "var(--text-lo)" }}>{unit}</span>}
                        </div>
                    </div>
                ))}
            </div>

            {/* Recharts — client only */}
            <AnalyticsCharts hotspots={HOTSPOTS} timeOfDay={TIME_OF_DAY} radarData={RADAR_DATA} />

            {/* Heatmap */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16, marginBottom: 16, marginTop: 16 }}>
                <div className="glass" style={{ padding: "20px 24px" }}>
                    <h3 style={{ fontSize: "0.9rem", fontWeight: 700, marginBottom: 14, display: "flex", alignItems: "center", gap: 7 }}>
                        <Zap size={16} color="var(--cyan)" />Zone × Severity Heat Map
                    </h3>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 6 }}>
                        {HOTSPOTS.map((z) => (
                            <div key={z.zone} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                                <p className="font-mono" style={{ fontSize: "0.6rem", color: "var(--text-lo)", textAlign: "center", fontWeight: 700 }}>{z.zone}</p>
                                <HeatCell value={z.severity} label={z.zone} />
                                <HeatCell value={z.incidents * 6} label={z.zone + " incidents"} />
                            </div>
                        ))}
                    </div>
                    <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 10 }}>
                        {[{ color: "hsla(142,80%,50%,0.6)", label: "Low" }, { color: "hsla(38,80%,50%,0.6)", label: "Med" }, { color: "hsla(0,80%,50%,0.6)", label: "High" }].map(({ color, label }) => (
                            <div key={label} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                                <div style={{ width: 10, height: 10, borderRadius: 2, background: color }} />
                                <span style={{ fontSize: "0.65rem", color: "var(--text-lo)" }}>{label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Weekly trend placeholder */}
                <div className="glass" style={{ padding: "20px 24px" }}>
                    <h3 style={{ fontSize: "0.9rem", fontWeight: 700, marginBottom: 14, display: "flex", alignItems: "center", gap: 7 }}>
                        <BarChart3 size={16} color="var(--purple)" />Weekly SOS Trend
                    </h3>
                    {[
                        { day: "Mon", sos: 3, w: 7 },
                        { day: "Tue", sos: 5, w: 9 },
                        { day: "Wed", sos: 2, w: 5 },
                        { day: "Thu", sos: 8, w: 14 },
                        { day: "Fri", sos: 6, w: 11 },
                        { day: "Sat", sos: 4, w: 8 },
                        { day: "Sun", sos: 1, w: 3 },
                    ].map(({ day, sos, w }) => (
                        <div key={day} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                            <span className="font-mono" style={{ width: 30, fontSize: "0.7rem", color: "var(--text-lo)", flexShrink: 0 }}>{day}</span>
                            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
                                <div style={{ height: 6, borderRadius: 3, background: "var(--border-dim)" }}>
                                    <div style={{ height: "100%", width: `${(sos / 15) * 100}%`, background: "#ef4444", borderRadius: 3 }} />
                                </div>
                                <div style={{ height: 6, borderRadius: 3, background: "var(--border-dim)" }}>
                                    <div style={{ height: "100%", width: `${(w / 15) * 100}%`, background: "#f59e0b", borderRadius: 3 }} />
                                </div>
                            </div>
                            <span className="font-mono" style={{ fontSize: "0.65rem", color: "var(--text-lo)", flexShrink: 0 }}>{sos}/{w}</span>
                        </div>
                    ))}
                    <div style={{ display: "flex", gap: 14, marginTop: 8 }}>
                        {[{ color: "#ef4444", label: "SOS" }, { color: "#f59e0b", label: "Warnings" }].map(({ color, label }) => (
                            <div key={label} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                                <div style={{ width: 12, height: 4, borderRadius: 2, background: color }} />
                                <span style={{ fontSize: "0.65rem", color: "var(--text-lo)" }}>{label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* AI Insights */}
            <h2 style={{ fontSize: "0.72rem", color: "var(--text-lo)", letterSpacing: "0.12em", marginBottom: 12, fontWeight: 700, display: "flex", alignItems: "center", gap: 7 }}>
                <Brain size={13} />AI GENERATED INSIGHTS &amp; RECOMMENDATIONS
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12 }}>
                {AI_INSIGHTS.map((insight) => (
                    <div key={insight.title} className="glass" style={{ padding: "16px 18px", borderLeft: `3px solid ${insight.color}` }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                            {insight.icon}
                            <h4 style={{ fontSize: "0.84rem", fontWeight: 700, color: "var(--text-hi)" }}>{insight.title}</h4>
                            <span className="font-mono" style={{ marginLeft: "auto", fontSize: "0.65rem", fontWeight: 700, color: insight.color, padding: "2px 8px", borderRadius: 20, background: `${insight.color}18`, border: `1px solid ${insight.color}40` }}>
                                {insight.confidence}% conf
                            </span>
                        </div>
                        <p style={{ fontSize: "0.78rem", color: "var(--text-md)", lineHeight: 1.5 }}>{insight.desc}</p>
                        <div style={{ marginTop: 10, height: 3, borderRadius: 3, background: "var(--border-dim)" }}>
                            <div style={{ height: "100%", width: `${insight.confidence}%`, background: insight.color, borderRadius: 3 }} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
