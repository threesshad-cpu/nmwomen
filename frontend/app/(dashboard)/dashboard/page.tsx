"use client";

import React, { useState, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";
import {
    Heart, Zap, Move3d, Users, Activity,
    Clock, MapPin, Battery, Wifi,
    CheckCircle2, AlertTriangle,
} from "lucide-react";
import { useSos, Reading } from "@/app/context/SosContext";

/* ─── Dynamic chart import (no SSR) ─────────────────── */
const VitalsChart = dynamic(() => import("@/app/components/VitalsChart"), { ssr: false });

/* ─── Types ── */
interface ChartPoint { time: string; hr: number; gsr: number; }

function fmt(iso: string) {
    try {
        return new Date(iso).toLocaleTimeString("en-IN", {
            hour: "2-digit", minute: "2-digit", second: "2-digit",
        });
    } catch { return iso; }
}

/* ─── User Card ── */
function UserCard({ r, primary }: { r: Reading; primary?: boolean }) {
    const sos = r.status === "CRITICAL_SOS";
    return (
        <div
            className="glass"
            style={{
                padding: "16px 18px",
                border: `1px solid ${sos ? "rgba(239,68,68,0.45)" : primary ? "rgba(59,130,246,0.35)" : "var(--border-dim)"}`,
                boxShadow: sos ? "0 0 24px rgba(239,68,68,0.15)" : undefined,
                animation: sos ? "sos-flash 0.9s infinite" : undefined,
            }}
        >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                <div>
                    <p className="font-mono" style={{ fontSize: "0.78rem", fontWeight: 700, color: primary ? "#60a5fa" : "var(--text-md)" }}>
                        {r.user_id}
                        {primary && (
                            <span style={{ marginLeft: 6, fontSize: "0.6rem", background: "var(--blue-dim)", color: "#60a5fa", padding: "1px 6px", borderRadius: 10, border: "1px solid rgba(59,130,246,0.3)" }}>
                                PRIMARY
                            </span>
                        )}
                    </p>
                    <p style={{ fontSize: "0.68rem", color: "var(--text-lo)", marginTop: 4, display: "flex", alignItems: "center", gap: 4 }}>
                        <MapPin size={10} />{r.location.district} · {r.location.sector}
                    </p>
                </div>
                <span className={`badge ${sos ? "badge-sos" : "badge-safe"}`}>{sos ? "⬤ SOS" : "⬤ SAFE"}</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                    { icon: <Heart size={12} />, label: "HR", value: `${r.heart_rate.toFixed(1)} bpm`, warn: r.heart_rate > 120 },
                    { icon: <Zap size={12} />, label: "GSR", value: `${r.gsr_sweat_level.toFixed(3)} μS`, warn: r.gsr_sweat_level > 1.2 },
                    { icon: <Move3d size={12} />, label: "G-Force", value: `${r.accelerometer_g_force.toFixed(2)} G`, warn: r.accelerometer_g_force > 2.5 },
                    { icon: <Battery size={12} />, label: "Battery", value: `${r.patch_battery_pct}%`, warn: false },
                    { icon: <Wifi size={12} />, label: "Signal", value: `${r.signal_strength_dbm} dBm`, warn: false },
                ].map(({ icon, label, value, warn }) => (
                    <div key={label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: "0.72rem", color: "var(--text-lo)" }}>{icon} {label}</span>
                        <span className="font-mono" style={{ fontSize: "0.78rem", fontWeight: 700, color: warn ? "#f87171" : "var(--text-hi)" }}>{value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ─── Main ── */
export default function DashboardPage() {
    const { vitals, isCritical, isConnected, isDemoMode } = useSos();
    const [chart, setChart] = useState<ChartPoint[]>([]);

    useEffect(() => {
        if (!vitals) return;
        const primary = vitals.readings.find((r) => r.user_id === "TN-2026-001");
        if (primary) {
            setChart((prev) => [
                ...prev.slice(-29),
                { time: fmt(primary.timestamp), hr: primary.heart_rate, gsr: Math.round(primary.gsr_sweat_level * 100) },
            ]);
        }
    }, [vitals]);

    const primary = vitals?.readings?.find((r) => r.user_id === "TN-2026-001");

    return (
        <div style={{ padding: "24px 28px", minHeight: "100vh" }}>
            {/* Page header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
                <div>
                    <h1 style={{ fontSize: "1.4rem", fontWeight: 900, color: "var(--text-hi)", letterSpacing: "-0.02em" }}>
                        Live Vitals Monitor
                    </h1>
                    <p style={{ fontSize: "0.8rem", color: "var(--text-md)", marginTop: 4 }}>
                        Real-time biometric feed from all active Sentinel-Skin patches
                    </p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {isDemoMode ? (
                        <span className="badge badge-safe">
                            <div className="pulse-dot" style={{ background: "#10b981", width: 6, height: 6 }} />
                            DEMO · LIVE
                        </span>
                    ) : (
                        <span className="badge badge-patrol">STATIC PREVIEW</span>
                    )}
                    {vitals && (
                        <div className="font-mono" style={{ display: "flex", alignItems: "center", gap: 5, fontSize: "0.68rem", color: "var(--text-lo)" }}>
                            <Clock size={11} />
                            {fmt(vitals.timestamp)}
                        </div>
                    )}
                </div>
            </div>

            {/* Alert Banner */}
            <div style={{ marginBottom: 20 }}>
                {isCritical ? (
                    <div className="glass" style={{ padding: "14px 20px", border: "1.5px solid rgba(239,68,68,0.5)", display: "flex", alignItems: "center", gap: 12, animation: "sos-flash 0.9s infinite" }}>
                        <AlertTriangle size={22} color="#f87171" />
                        <div>
                            <p style={{ fontWeight: 800, color: "#f87171", fontSize: "1rem" }}>
                                ⚠ THREAT DETECTED — DISPATCHING UNIT TO VELLORE SECTOR
                            </p>
                            <p className="font-mono" style={{ fontSize: "0.72rem", color: "#fca5a5", marginTop: 3 }}>
                                Rapid Response Alpha dispatched · Blockchain hash recorded · ETA 4 min
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="glass" style={{ padding: "10px 20px", border: "1px solid rgba(16,185,129,0.3)", display: "flex", alignItems: "center", gap: 10 }}>
                        <CheckCircle2 size={18} color="#10b981" />
                        <div className="pulse-dot" style={{ background: "#10b981", width: 7, height: 7 }} />
                        <p style={{ fontSize: "0.85rem", color: "#6ee7b7", fontWeight: 600 }}>
                            SYSTEM NOMINAL — All Sentinel-Skin patches operating within safe parameters
                        </p>
                        <span className="font-mono" style={{ marginLeft: "auto", fontSize: "0.7rem", color: "var(--text-lo)" }}>
                            {isDemoMode ? "Auto-refresh: 2s" : "—"}
                        </span>
                    </div>
                )}
            </div>

            {/* KPI cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 20 }}>
                {[
                    { label: "HEART RATE (PRIMARY)", icon: <Heart size={18} color={primary && primary.heart_rate > 120 ? "#ef4444" : "#3b82f6"} />, value: primary ? primary.heart_rate.toFixed(1) : "—", unit: "bpm", accent: primary && primary.heart_rate > 120 ? "#ef4444" : "#3b82f6", sub: primary && primary.heart_rate > 120 ? "Above threshold!" : "Normal range" },
                    { label: "GSR SWEAT LEVEL", icon: <Zap size={18} color="#06b6d4" />, value: primary ? primary.gsr_sweat_level.toFixed(3) : "—", unit: "μS", accent: "#06b6d4", sub: "Electrodermal activity" },
                    { label: "G-FORCE ACCEL", icon: <Move3d size={18} color="#8b5cf6" />, value: primary ? primary.accelerometer_g_force.toFixed(2) : "—", unit: "G", accent: primary && primary.accelerometer_g_force > 2.5 ? "#ef4444" : "#8b5cf6", sub: primary && primary.accelerometer_g_force > 2.5 ? "HIGH — struggle detected" : "Stable motion" },
                    { label: "ACTIVE PATCHES", icon: <Users size={18} color={isCritical ? "#ef4444" : "#10b981"} />, value: vitals?.total_active ?? 0, unit: "units", accent: isCritical ? "#ef4444" : "#10b981", sub: `${vitals?.sos_count ?? 0} SOS alert(s)` },
                ].map(({ label, icon, value, unit, accent, sub }) => (
                    <div key={label} className="glass" style={{ padding: "18px 20px", borderTop: `2px solid ${accent}` }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                            <p style={{ fontSize: "0.65rem", color: "var(--text-lo)", letterSpacing: "0.1em", fontWeight: 700 }}>{label}</p>
                            {icon}
                        </div>
                        <div style={{ display: "flex", alignItems: "baseline", gap: 5 }}>
                            <span className="stat-value" style={{ fontSize: "2.2rem", fontWeight: 900, lineHeight: 1 }}>{value}</span>
                            <span style={{ fontSize: "0.75rem", color: "var(--text-lo)" }}>{unit}</span>
                        </div>
                        <p style={{ fontSize: "0.7rem", color: "var(--text-md)", marginTop: 8 }}>{sub}</p>
                    </div>
                ))}
            </div>

            {/* Chart (CSR only) */}
            <div className="glass glow-blue" style={{ padding: "20px 24px", marginBottom: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <Activity size={16} color="var(--blue)" />
                        <h2 style={{ fontSize: "0.9rem", fontWeight: 700 }}>Biometric Feed — TN-2026-001 (Primary Unit)</h2>
                    </div>
                    <div style={{ display: "flex", gap: 16 }}>
                        {[{ color: isCritical ? "#ef4444" : "#3b82f6", label: "Heart Rate" }, { color: "#06b6d4", label: "GSR ×100" }].map(({ color, label }) => (
                            <span key={label} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: "0.72rem", color: "var(--text-lo)" }}>
                                <span style={{ width: 20, height: 2, background: color, display: "inline-block", borderRadius: 2 }} />{label}
                            </span>
                        ))}
                    </div>
                </div>
                <VitalsChart data={chart} isCritical={isCritical} />
                {!isDemoMode && (
                    <p className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-lo)", marginTop: 8, textAlign: "center" }}>
                        ⚡ Activate demo mode to see live chart data
                    </p>
                )}
            </div>

            {/* User cards */}
            <h2 style={{ fontSize: "0.72rem", color: "var(--text-lo)", letterSpacing: "0.12em", marginBottom: 12, fontWeight: 700 }}>ACTIVE FIELD UNITS</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
                {vitals?.readings?.map((r) => (
                    <UserCard key={r.user_id} r={r} primary={r.user_id === "TN-2026-001"} />
                )) ?? (
                        <div style={{ gridColumn: "1/-1", padding: 40, textAlign: "center", color: "var(--text-lo)" }}>
                            {!isDemoMode ? "Enable Demo Mode to load live patch data." : "Connecting to API…"}
                        </div>
                    )}
            </div>
        </div>
    );
}
