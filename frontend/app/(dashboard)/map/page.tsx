"use client";

import React, { useState, useEffect } from "react";
import { Map, Navigation, Radio, AlertTriangle, Shield, Layers } from "lucide-react";
import { useSos } from "@/app/context/SosContext";

/* ── Static unit definitions ───────────────────────── */
const STATIC_UNITS = [
    { id: "TN-2026-001", name: "Unit Alpha", sector: "Vellore", zone: "North-7", x: 38, y: 35, status: "active" },
    { id: "TN-2026-002", name: "Unit Beta", sector: "Vellore", zone: "South-3", x: 52, y: 58, status: "active" },
    { id: "TN-2026-003", name: "Unit Gamma", sector: "Vellore", zone: "East-1", x: 68, y: 42, status: "active" },
    { id: "TN-2026-004", name: "Unit Delta", sector: "Chennai", zone: "Central", x: 28, y: 72, status: "patrol" },
    { id: "TN-2026-005", name: "Unit Epsilon", sector: "Chennai", zone: "Port-Zone", x: 72, y: 78, status: "patrol" },
];

const GEOFENCE_ZONES = [
    { id: "vellore", label: "VELLORE SECTOR", x: 22, y: 18, w: 58, h: 52, color: "rgba(59,130,246,0.08)", border: "rgba(59,130,246,0.3)" },
    { id: "chennai", label: "CHENNAI SECTOR", x: 18, y: 62, w: 68, h: 26, color: "rgba(139,92,246,0.06)", border: "rgba(139,92,246,0.25)" },
];

export default function MapPage() {
    const { vitals, isCritical } = useSos();
    const [selected, setSelected] = useState<string | null>(null);
    const [tick, setTick] = useState(0);

    useEffect(() => {
        const id = setInterval(() => setTick((t) => t + 1), 1500);
        return () => clearInterval(id);
    }, []);

    const sosUserIds = new Set(
        vitals?.readings.filter((r) => r.status === "CRITICAL_SOS").map((r) => r.user_id) ?? []
    );

    const getUnitStatus = (id: string) => {
        if (sosUserIds.has(id)) return "sos";
        const r = vitals?.readings.find((r) => r.user_id === id);
        return r?.status === "SAFE" ? "safe" : "static";
    };

    const DOT_COLOR = { sos: "#ef4444", safe: "#10b981", patrol: "#f59e0b", static: "#60a5fa" };

    const selectedUnit =
        selected
            ? STATIC_UNITS.find((u) => u.id === selected)
            : null;
    const selectedReading = vitals?.readings.find((r) => r.user_id === selected);

    return (
        <div style={{ padding: "24px 28px", minHeight: "100vh" }}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
                <div>
                    <h1 style={{ fontSize: "1.4rem", fontWeight: 900, color: "var(--text-hi)", letterSpacing: "-0.02em" }}>
                        Live Tracking & Geo-Fencing
                    </h1>
                    <p style={{ fontSize: "0.8rem", color: "var(--text-md)", marginTop: 4 }}>
                        Real-time spatial view of all active Sentinel-Skin deployments
                    </p>
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                    <span className="badge badge-safe"><div className="pulse-dot" style={{ background: "#10b981", width: 6, height: 6 }} /> {(vitals?.total_active ?? 3) - (vitals?.sos_count ?? 0)} SAFE</span>
                    {isCritical && <span className="badge badge-sos"><div className="pulse-dot" style={{ background: "#ef4444", width: 6, height: 6 }} /> {vitals?.sos_count} SOS</span>}
                </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 16 }}>
                {/* Map */}
                <div
                    className="glass glow-blue"
                    style={{
                        position: "relative",
                        height: 520,
                        overflow: "hidden",
                        border: isCritical ? "1px solid rgba(239,68,68,0.4)" : "1px solid var(--border-mid)",
                    }}
                >
                    {/* Grid lines */}
                    <svg
                        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
                        preserveAspectRatio="none"
                    >
                        <defs>
                            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(59,130,246,0.06)" strokeWidth="1" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>

                    {/* Geo-fence zones */}
                    {GEOFENCE_ZONES.map((z) => (
                        <div
                            key={z.id}
                            style={{
                                position: "absolute",
                                left: `${z.x}%`,
                                top: `${z.y}%`,
                                width: `${z.w}%`,
                                height: `${z.h}%`,
                                background: z.id === "vellore" && isCritical
                                    ? "rgba(239,68,68,0.06)"
                                    : z.color,
                                border: `1px dashed ${z.id === "vellore" && isCritical ? "rgba(239,68,68,0.5)" : z.border}`,
                                borderRadius: 8,
                            }}
                        >
                            <span
                                className="font-mono"
                                style={{
                                    position: "absolute",
                                    top: 8,
                                    left: 12,
                                    fontSize: "0.62rem",
                                    fontWeight: 800,
                                    color: z.id === "vellore" && isCritical ? "#f87171" : "rgba(100,140,200,0.7)",
                                    letterSpacing: "0.1em",
                                }}
                            >
                                {z.label}
                            </span>
                        </div>
                    ))}

                    {/* Units */}
                    {STATIC_UNITS.map((u) => {
                        const status = u.status === "patrol" ? "patrol" : getUnitStatus(u.id);
                        const color = DOT_COLOR[status as keyof typeof DOT_COLOR];
                        const isSel = selected === u.id;

                        return (
                            <div
                                key={u.id}
                                onClick={() => setSelected(isSel ? null : u.id)}
                                style={{
                                    position: "absolute",
                                    left: `${u.x}%`,
                                    top: `${u.y}%`,
                                    transform: "translate(-50%,-50%)",
                                    cursor: "pointer",
                                    zIndex: isSel ? 10 : 5,
                                }}
                            >
                                {/* Pulse ring */}
                                <div
                                    style={{
                                        position: "absolute",
                                        inset: -6,
                                        borderRadius: "50%",
                                        border: `2px solid ${color}`,
                                        opacity: tick % 2 === 0 ? 0.7 : 0.2,
                                        transition: "opacity 0.7s ease",
                                    }}
                                />
                                <div
                                    style={{
                                        position: "absolute",
                                        inset: -14,
                                        borderRadius: "50%",
                                        border: `1px solid ${color}`,
                                        opacity: tick % 2 === 1 ? 0.4 : 0.05,
                                        transition: "opacity 0.7s ease",
                                    }}
                                />

                                {/* Dot */}
                                <div
                                    style={{
                                        width: status === "sos" ? 18 : 13,
                                        height: status === "sos" ? 18 : 13,
                                        borderRadius: "50%",
                                        background: color,
                                        boxShadow: `0 0 ${status === "sos" ? 20 : 10}px ${color}`,
                                        border: `2px solid ${isSel ? "#fff" : color}`,
                                        transition: "all 0.3s ease",
                                    }}
                                />

                                {/* Label */}
                                <div
                                    className="font-mono"
                                    style={{
                                        position: "absolute",
                                        top: "120%",
                                        left: "50%",
                                        transform: "translateX(-50%)",
                                        whiteSpace: "nowrap",
                                        background: "rgba(7,12,23,0.85)",
                                        border: `1px solid ${color}40`,
                                        borderRadius: 4,
                                        padding: "2px 6px",
                                        fontSize: "0.58rem",
                                        color,
                                        fontWeight: 700,
                                    }}
                                >
                                    {u.id}
                                </div>
                            </div>
                        );
                    })}

                    {/* Radar sweep on SOS */}
                    {isCritical && (
                        <div
                            style={{
                                position: "absolute",
                                left: "38%",
                                top: "35%",
                                width: 120,
                                height: 120,
                                transform: "translate(-50%,-50%)",
                                borderRadius: "50%",
                                border: "1px solid rgba(239,68,68,0.2)",
                                overflow: "hidden",
                                pointerEvents: "none",
                            }}
                        >
                            <div
                                style={{
                                    position: "absolute",
                                    inset: 0,
                                    background:
                                        "conic-gradient(from 0deg, transparent 0deg, rgba(239,68,68,0.15) 30deg, transparent 30deg)",
                                    animation: "radar-sweep 2s linear infinite",
                                }}
                            />
                        </div>
                    )}

                    {/* Map label */}
                    <div
                        className="font-mono"
                        style={{
                            position: "absolute",
                            bottom: 12,
                            left: 16,
                            fontSize: "0.65rem",
                            color: "var(--text-lo)",
                            display: "flex",
                            alignItems: "center",
                            gap: 6,
                        }}
                    >
                        <Layers size={12} />
                        Sentinel Deployment Map · Tamil Nadu · Tick {tick}
                    </div>
                </div>

                {/* Side panel */}
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    {/* Legend */}
                    <div className="glass" style={{ padding: "16px" }}>
                        <p className="font-mono" style={{ fontSize: "0.65rem", fontWeight: 700, color: "var(--text-lo)", marginBottom: 12, letterSpacing: "0.1em" }}>LEGEND</p>
                        {[
                            { color: "#10b981", label: "Safe Unit" },
                            { color: "#ef4444", label: "SOS Triggered" },
                            { color: "#f59e0b", label: "Patrol Unit" },
                            { color: "#60a5fa", label: "Static (no API)" },
                        ].map(({ color, label }) => (
                            <div key={label} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                                <div style={{ width: 10, height: 10, borderRadius: "50%", background: color, boxShadow: `0 0 6px ${color}` }} />
                                <span style={{ fontSize: "0.74rem", color: "var(--text-md)" }}>{label}</span>
                            </div>
                        ))}
                    </div>

                    {/* Unit detail */}
                    {selectedUnit ? (
                        <div className="glass glow-blue" style={{ padding: "16px", animation: "float-up 0.3s ease" }}>
                            <p className="font-mono" style={{ fontSize: "0.65rem", fontWeight: 700, color: "var(--text-lo)", marginBottom: 12, letterSpacing: "0.1em" }}>UNIT DETAIL</p>
                            <p className="font-mono" style={{ color: "#60a5fa", fontWeight: 800, marginBottom: 8 }}>{selectedUnit.id}</p>
                            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                                {[
                                    ["Name", selectedUnit.name],
                                    ["Sector", selectedUnit.sector],
                                    ["Zone", selectedUnit.zone],
                                    ["HR", selectedReading ? `${selectedReading.heart_rate.toFixed(1)} bpm` : "N/A"],
                                    ["GSR", selectedReading ? `${selectedReading.gsr_sweat_level.toFixed(3)} μS` : "N/A"],
                                    ["Status", selectedReading?.status ?? "STATIC"],
                                ].map(([k, v]) => (
                                    <div key={k} style={{ display: "flex", justifyContent: "space-between" }}>
                                        <span style={{ fontSize: "0.7rem", color: "var(--text-lo)" }}>{k}</span>
                                        <span className="font-mono" style={{ fontSize: "0.75rem", fontWeight: 700, color: v === "CRITICAL_SOS" ? "#f87171" : "var(--text-hi)" }}>{v}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="glass" style={{ padding: "20px 16px", textAlign: "center" }}>
                            <Navigation size={28} color="var(--text-lo)" style={{ margin: "0 auto 10px" }} />
                            <p style={{ fontSize: "0.78rem", color: "var(--text-lo)" }}>
                                Click a unit dot on the map to view details
                            </p>
                        </div>
                    )}

                    {/* Sector summary */}
                    <div className="glass" style={{ padding: "16px" }}>
                        <p className="font-mono" style={{ fontSize: "0.65rem", fontWeight: 700, color: "var(--text-lo)", marginBottom: 12, letterSpacing: "0.1em" }}>SECTOR STATUS</p>
                        {["Vellore", "Chennai"].map((sector) => {
                            const sectorUnits = STATIC_UNITS.filter((u) => u.sector === sector);
                            const sosCount = sectorUnits.filter((u) => sosUserIds.has(u.id)).length;
                            return (
                                <div key={sector} style={{ marginBottom: 10, padding: "8px 10px", borderRadius: 8, background: sosCount > 0 ? "var(--red-dim)" : "var(--green-dim)", border: `1px solid ${sosCount > 0 ? "rgba(239,68,68,0.3)" : "rgba(16,185,129,0.25)"}` }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                        <span style={{ fontSize: "0.78rem", fontWeight: 700, color: sosCount > 0 ? "#f87171" : "#4ade80" }}>{sector} Sector</span>
                                        <span className="badge" style={sosCount > 0 ? { background: "var(--red-dim)", color: "#f87171", border: "none" } : { background: "var(--green-dim)", color: "#4ade80", border: "none" }}>
                                            {sosCount > 0 ? `${sosCount} SOS` : "CLEAR"}
                                        </span>
                                    </div>
                                    <p className="font-mono" style={{ fontSize: "0.65rem", color: "var(--text-lo)", marginTop: 4 }}>{sectorUnits.length} units deployed</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
