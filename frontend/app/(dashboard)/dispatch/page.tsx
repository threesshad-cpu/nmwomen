"use client";

import React, { useState } from "react";
import {
    Truck,
    Radio,
    MapPin,
    Clock,
    Users,
    Zap,
    CheckCircle2,
    AlertCircle,
    ArrowRight,
    Phone,
} from "lucide-react";
import { useSos } from "@/app/context/SosContext";

const VANS = [
    {
        id: "PCR-VL-01", name: "Vellore Alpha", sector: "Vellore",
        status: "DISPATCHED", officers: 4, eta: "3 min",
        location: "North-7 Rd, Vellore", range: 12,
        lastPing: "22:51:03", fuel: 87, unit_type: "SUV Patrol",
    },
    {
        id: "PCR-VL-02", name: "Vellore Bravo", sector: "Vellore",
        status: "STANDBY", officers: 3, eta: "—",
        location: "HQ Compound, Vellore", range: 0,
        lastPing: "22:50:44", fuel: 94, unit_type: "Patrol Car",
    },
    {
        id: "PCR-VL-03", name: "Vellore Charlie", sector: "Vellore",
        status: "PATROL", officers: 2, eta: "—",
        location: "South-3 Zone, Vellore", range: 6,
        lastPing: "22:50:58", fuel: 72, unit_type: "Motorcycle Unit",
    },
    {
        id: "PCR-CH-01", name: "Chennai Alpha", sector: "Chennai",
        status: "PATROL", officers: 5, eta: "—",
        location: "Central District, Chennai", range: 18,
        lastPing: "22:50:31", fuel: 65, unit_type: "SUV Patrol",
    },
    {
        id: "PCR-CH-02", name: "Chennai Bravo", sector: "Chennai",
        status: "STANDBY", officers: 4, eta: "—",
        location: "Port Zone HQ, Chennai", range: 0,
        lastPing: "22:51:01", fuel: 90, unit_type: "Command Van",
    },
    {
        id: "PCR-CH-03", name: "Chennai Gamma", sector: "Chennai",
        status: "MAINTENANCE", officers: 0, eta: "—",
        location: "Service Depot, Chennai", range: 0,
        lastPing: "22:48:12", fuel: 100, unit_type: "Armoured Van",
    },
];

const STATUS_STYLE: Record<string, { bg: string; border: string; color: string; badge: string }> = {
    DISPATCHED: { bg: "rgba(239,68,68,0.08)", border: "rgba(239,68,68,0.4)", color: "#f87171", badge: "badge-sos" },
    PATROL: { bg: "rgba(245,158,11,0.06)", border: "rgba(245,158,11,0.3)", color: "#fbbf24", badge: "badge-patrol" },
    STANDBY: { bg: "rgba(16,185,129,0.06)", border: "rgba(16,185,129,0.25)", color: "#4ade80", badge: "badge-safe" },
    MAINTENANCE: { bg: "rgba(100,116,139,0.06)", border: "rgba(100,116,139,0.2)", color: "#94a3b8", badge: "" },
};

export default function DispatchPage() {
    const { isCritical, sosUser } = useSos();
    const [selected, setSelected] = useState<string | null>(null);
    const [dispatching, setDispatching] = useState<string | null>(null);

    const handleDispatch = (id: string) => {
        setDispatching(id);
        setTimeout(() => setDispatching(null), 2500);
    };

    const counts = {
        dispatched: VANS.filter((v) => v.status === "DISPATCHED").length,
        patrol: VANS.filter((v) => v.status === "PATROL").length,
        standby: VANS.filter((v) => v.status === "STANDBY").length,
        maintenance: VANS.filter((v) => v.status === "MAINTENANCE").length,
    };

    return (
        <div style={{ padding: "24px 28px", minHeight: "100vh" }}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
                <div>
                    <h1 style={{ fontSize: "1.4rem", fontWeight: 900, color: "var(--text-hi)", letterSpacing: "-0.02em" }}>
                        Fleet Dispatch Management
                    </h1>
                    <p style={{ fontSize: "0.8rem", color: "var(--text-md)", marginTop: 4 }}>
                        PCR Mobile Van status &amp; rapid deployment console
                    </p>
                </div>
                <span className="badge badge-patrol">
                    <Radio size={11} />
                    {VANS.length} UNITS REGISTERED
                </span>
            </div>

            {/* SOS Dispatch alert */}
            {isCritical && (
                <div
                    className="glass anim-float"
                    style={{
                        padding: "14px 20px", marginBottom: 20,
                        border: "1.5px solid rgba(239,68,68,0.5)",
                        display: "flex", alignItems: "center", gap: 14,
                        animation: "sos-flash 0.9s infinite",
                    }}
                >
                    <AlertCircle size={22} color="#f87171" />
                    <div style={{ flex: 1 }}>
                        <p style={{ fontWeight: 800, color: "#f87171" }}>
                            AUTO-DISPATCH TRIGGERED — SOS from {sosUser?.user_id}
                        </p>
                        <p className="font-mono" style={{ fontSize: "0.72rem", color: "#fca5a5", marginTop: 3 }}>
                            PCR-VL-01 dispatched to {sosUser?.location?.district} ·{" "}
                            {sosUser?.location?.sector} &nbsp;|&nbsp; ETA: 3 min
                        </p>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <div className="pulse-dot" style={{ background: "#ef4444" }} />
                        <span className="font-mono" style={{ fontSize: "0.68rem", color: "#f87171", fontWeight: 700 }}>
                            LIVE DISPATCH
                        </span>
                    </div>
                </div>
            )}

            {/* KPI row */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 20 }}>
                {[
                    { label: "DISPATCHED", val: counts.dispatched, color: "#ef4444" },
                    { label: "ON PATROL", val: counts.patrol, color: "#f59e0b" },
                    { label: "STANDBY", val: counts.standby, color: "#10b981" },
                    { label: "MAINTENANCE", val: counts.maintenance, color: "#64748b" },
                ].map(({ label, val, color }) => (
                    <div key={label} className="glass" style={{ padding: "16px 20px", borderTop: `2px solid ${color}` }}>
                        <p style={{ fontSize: "0.65rem", color: "var(--text-lo)", letterSpacing: "0.1em", marginBottom: 8, fontWeight: 700 }}>{label}</p>
                        <p className="stat-value" style={{ fontSize: "2.2rem", fontWeight: 900, lineHeight: 1 }}>{val}</p>
                    </div>
                ))}
            </div>

            {/* Van grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
                {VANS.map((van) => {
                    const st = STATUS_STYLE[van.status];
                    const isSel = selected === van.id;
                    const isDisp = dispatching === van.id;

                    return (
                        <div
                            key={van.id}
                            className="glass"
                            onClick={() => setSelected(isSel ? null : van.id)}
                            style={{
                                padding: "18px 20px",
                                border: `1px solid ${isSel ? "rgba(59,130,246,0.5)" : st.border}`,
                                background: st.bg,
                                cursor: "pointer",
                                transition: "all 0.2s ease",
                                animation: van.status === "DISPATCHED" ? "sos-flash 1.2s infinite" : undefined,
                            }}
                        >
                            {/* Van header */}
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                                <div>
                                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                        <Truck size={16} color={st.color} />
                                        <span className="font-mono" style={{ fontSize: "0.82rem", fontWeight: 800, color: st.color }}>
                                            {van.id}
                                        </span>
                                    </div>
                                    <p style={{ fontSize: "0.72rem", color: "var(--text-md)", marginTop: 4 }}>{van.name}</p>
                                </div>
                                <span className={`badge ${st.badge}`}>{van.status}</span>
                            </div>

                            {/* Details */}
                            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                                {[
                                    { icon: <MapPin size={11} />, label: "Location", value: van.location },
                                    { icon: <Users size={11} />, label: "Officers", value: `${van.officers} personnel` },
                                    { icon: <Clock size={11} />, label: "Last Ping", value: van.lastPing },
                                    { icon: <Zap size={11} />, label: "Fuel", value: `${van.fuel}%` },
                                ].map(({ icon, label, value }) => (
                                    <div key={label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                        <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: "0.7rem", color: "var(--text-lo)" }}>
                                            {icon} {label}
                                        </span>
                                        <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--text-md)" }}>{value}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Dispatch button (only for standby when SOS active) */}
                            {isCritical && van.status === "STANDBY" && (
                                <button
                                    id={`dispatch-${van.id}`}
                                    onClick={(e) => { e.stopPropagation(); handleDispatch(van.id); }}
                                    className="btn-primary"
                                    style={{
                                        marginTop: 14, padding: "9px 16px", fontSize: "0.78rem",
                                        background: isDisp
                                            ? "linear-gradient(135deg, #065f46, #10b981)"
                                            : "linear-gradient(135deg, #7f1d1d, #dc2626)",
                                    }}
                                >
                                    {isDisp ? (
                                        <><CheckCircle2 size={13} /> Dispatched!</>
                                    ) : (
                                        <><ArrowRight size={13} /> Dispatch to SOS Location</>
                                    )}
                                </button>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
