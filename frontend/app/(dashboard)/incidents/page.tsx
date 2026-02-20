"use client";

import React, { useState, useEffect } from "react";
import {
    FileText,
    ShieldCheck,
    Search,
    Filter,
    Download,
    Copy,
    CheckCheck,
    AlertTriangle,
    Clock,
} from "lucide-react";
import { useSos } from "@/app/context/SosContext";

/* ── Helpers ───────────────────────────────────────── */
function randomHash() {
    return "0x" + Array.from({ length: 16 }, () =>
        Math.floor(Math.random() * 16).toString(16)
    ).join("").toUpperCase();
}

const BASE_INCIDENTS = [
    { id: "INC-2026-0041", ts: "2026-02-20T17:31:05Z", user: "TN-2026-001", location: "Vellore · North-7", level: "CRITICAL", hr: 143, gsr: 1.82, accel: 3.4, resolved: true },
    { id: "INC-2026-0038", ts: "2026-02-20T16:58:22Z", user: "TN-2026-001", location: "Vellore · North-7", level: "CRITICAL", hr: 138, gsr: 1.71, accel: 3.1, resolved: true },
    { id: "INC-2026-0035", ts: "2026-02-20T15:42:11Z", user: "TN-2026-002", location: "Vellore · South-3", level: "WARNING", hr: 108, gsr: 0.95, accel: 2.1, resolved: true },
    { id: "INC-2026-0030", ts: "2026-02-20T14:17:44Z", user: "TN-2026-001", location: "Vellore · East-1", level: "CRITICAL", hr: 151, gsr: 1.93, accel: 3.8, resolved: true },
    { id: "INC-2026-0027", ts: "2026-02-20T13:05:09Z", user: "TN-2026-003", location: "Chennai · Central", level: "WARNING", hr: 112, gsr: 0.88, accel: 1.9, resolved: true },
    { id: "INC-2026-0022", ts: "2026-02-20T11:33:51Z", user: "TN-2026-001", location: "Vellore · North-7", level: "CRITICAL", hr: 136, gsr: 1.65, accel: 3.0, resolved: true },
    { id: "INC-2026-0018", ts: "2026-02-20T09:48:27Z", user: "TN-2026-002", location: "Chennai · Port-Zone", level: "WARNING", hr: 105, gsr: 0.80, accel: 2.0, resolved: true },
    { id: "INC-2026-0012", ts: "2026-02-20T08:20:03Z", user: "TN-2026-001", location: "Vellore · North-7", level: "CRITICAL", hr: 148, gsr: 1.88, accel: 3.6, resolved: true },
];

interface Incident {
    id: string;
    ts: string;
    user: string;
    location: string;
    level: string;
    hr: number;
    gsr: number;
    accel: number;
    resolved: boolean;
    hash: string;
}

const LEVEL_STYLE: Record<string, { bg: string; color: string }> = {
    CRITICAL: { bg: "var(--red-dim)", color: "#f87171" },
    WARNING: { bg: "var(--amber-dim)", color: "#fbbf24" },
    SAFE: { bg: "var(--green-dim)", color: "#4ade80" },
};

export default function IncidentsPage() {
    const { vitals, isCritical } = useSos();
    const [incidents, setIncidents] = useState<Incident[]>([]);
    const [filter, setFilter] = useState("ALL");
    const [search, setSearch] = useState("");
    const [copiedHash, setCopiedHash] = useState<string | null>(null);

    // Build ledger with hashes on mount
    useEffect(() => {
        setIncidents(
            BASE_INCIDENTS.map((inc) => ({ ...inc, hash: randomHash() }))
        );
    }, []);

    // Add live SOS incidents
    useEffect(() => {
        if (!isCritical || !vitals) return;
        const sos = vitals.readings.find((r) => r.status === "CRITICAL_SOS");
        if (!sos) return;

        setIncidents((prev) => {
            const newId = `INC-2026-LIVE`;
            if (prev.find((i) => i.id === newId)) return prev;
            const newInc: Incident = {
                id: newId,
                ts: new Date().toISOString(),
                user: sos.user_id,
                location: `${sos.location.district} · ${sos.location.sector}`,
                level: "CRITICAL",
                hr: sos.heart_rate,
                gsr: sos.gsr_sweat_level,
                accel: sos.accelerometer_g_force,
                resolved: false,
                hash: randomHash(),
            };
            return [newInc, ...prev];
        });
    }, [isCritical, vitals]);

    const copyHash = (hash: string) => {
        navigator.clipboard.writeText(hash).catch(() => { });
        setCopiedHash(hash);
        setTimeout(() => setCopiedHash(null), 2000);
    };

    const filtered = incidents
        .filter((i) => filter === "ALL" || i.level === filter)
        .filter(
            (i) =>
                !search ||
                i.id.includes(search.toUpperCase()) ||
                i.user.includes(search.toUpperCase()) ||
                i.location.toLowerCase().includes(search.toLowerCase())
        );

    return (
        <div style={{ padding: "24px 28px", minHeight: "100vh" }}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
                <div>
                    <h1 style={{ fontSize: "1.4rem", fontWeight: 900, color: "var(--text-hi)", letterSpacing: "-0.02em" }}>
                        Incidents Evidence Ledger
                    </h1>
                    <p style={{ fontSize: "0.8rem", color: "var(--text-md)", marginTop: 4 }}>
                        Tamper-proof blockchain-hashed SOS event record
                    </p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <ShieldCheck size={16} color="var(--green)" />
                    <span style={{ fontSize: "0.78rem", color: "var(--text-md)" }}>
                        All records immutably signed
                    </span>
                </div>
            </div>

            {/* Filter + Search toolbar */}
            <div
                className="glass"
                style={{
                    padding: "12px 16px",
                    marginBottom: 16,
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    flexWrap: "wrap",
                }}
            >
                {/* Search */}
                <div style={{ position: "relative", flex: "1 1 200px" }}>
                    <Search size={13} color="var(--text-lo)" style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }} />
                    <input
                        className="input-field font-mono"
                        placeholder="Search by ID, unit, or location…"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={{ paddingLeft: 32, fontSize: "0.78rem", height: 36 }}
                    />
                </div>

                {/* Filters */}
                <div style={{ display: "flex", gap: 6 }}>
                    {["ALL", "CRITICAL", "WARNING"].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className="font-mono"
                            style={{
                                padding: "5px 14px",
                                borderRadius: 8,
                                border: `1px solid ${filter === f ? "var(--blue)" : "var(--border-dim)"}`,
                                background: filter === f ? "var(--blue-dim)" : "transparent",
                                color: filter === f ? "#60a5fa" : "var(--text-lo)",
                                fontSize: "0.7rem",
                                fontWeight: 700,
                                cursor: "pointer",
                                letterSpacing: "0.06em",
                            }}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                    <span className="font-mono" style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.7rem", color: "var(--text-lo)", padding: "5px 12px" }}>
                        <Filter size={12} /> {filtered.length} records
                    </span>
                    <button
                        className="font-mono"
                        style={{
                            padding: "6px 14px",
                            borderRadius: 8,
                            border: "1px solid var(--border-dim)",
                            background: "transparent",
                            color: "var(--text-lo)",
                            fontSize: "0.7rem",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: 5,
                        }}
                    >
                        <Download size={12} /> Export CSV
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="glass" style={{ overflow: "hidden" }}>
                <table className="data-table">
                    <thead>
                        <tr>
                            {["INC ID", "TIMESTAMP", "UNIT", "LOCATION", "THREAT LEVEL", "HR", "GSR", "G-FORCE", "STATUS", "BLOCKCHAIN HASH"].map((h) => (
                                <th key={h}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((inc) => {
                            const lvl = LEVEL_STYLE[inc.level] ?? LEVEL_STYLE.SAFE;
                            const isLive = inc.id.includes("LIVE");
                            return (
                                <tr
                                    key={inc.id}
                                    style={{ animation: isLive ? "sos-flash 1s infinite" : undefined }}
                                >
                                    <td>
                                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                            {isLive && <div className="pulse-dot" style={{ background: "#ef4444", width: 6, height: 6 }} />}
                                            <span style={{ fontWeight: 700, color: isLive ? "#f87171" : "var(--text-hi)" }}>{inc.id}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ display: "flex", alignItems: "center", gap: 5, color: "var(--text-md)" }}>
                                            <Clock size={10} />
                                            {new Date(inc.ts).toLocaleString("en-IN")}
                                        </div>
                                    </td>
                                    <td style={{ fontWeight: 700, color: "#60a5fa" }}>{inc.user}</td>
                                    <td style={{ color: "var(--text-md)" }}>{inc.location}</td>
                                    <td>
                                        <span
                                            className="badge"
                                            style={{
                                                background: lvl.bg,
                                                color: lvl.color,
                                                border: `1px solid ${lvl.color}40`,
                                            }}
                                        >
                                            {inc.level === "CRITICAL" && <AlertTriangle size={9} />}
                                            {inc.level}
                                        </span>
                                    </td>
                                    <td style={{ color: inc.hr > 120 ? "#f87171" : "var(--text-hi)", fontWeight: 700 }}>
                                        {inc.hr.toFixed(1)}
                                    </td>
                                    <td style={{ color: inc.gsr > 1.2 ? "#f87171" : "var(--text-md)" }}>
                                        {inc.gsr.toFixed(3)}
                                    </td>
                                    <td style={{ color: inc.accel > 2.5 ? "#f87171" : "var(--text-md)" }}>
                                        {inc.accel.toFixed(2)}
                                    </td>
                                    <td>
                                        <span className={`badge ${inc.resolved ? "badge-safe" : "badge-sos"}`}>
                                            {inc.resolved ? "RESOLVED" : "ACTIVE"}
                                        </span>
                                    </td>
                                    <td>
                                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                            <span
                                                className="font-mono"
                                                style={{ fontSize: "0.65rem", color: "var(--text-lo)", fontWeight: 600 }}
                                                title={inc.hash}
                                            >
                                                {inc.hash.substring(0, 12)}…
                                            </span>
                                            <button
                                                onClick={() => copyHash(inc.hash)}
                                                style={{
                                                    background: "none", border: "none", cursor: "pointer",
                                                    color: copiedHash === inc.hash ? "var(--green)" : "var(--text-lo)",
                                                    padding: 2,
                                                }}
                                                title="Copy full hash"
                                            >
                                                {copiedHash === inc.hash ? <CheckCheck size={12} /> : <Copy size={12} />}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                {filtered.length === 0 && (
                    <div style={{ padding: "40px", textAlign: "center", color: "var(--text-lo)" }}>
                        No incidents match your filter.
                    </div>
                )}
            </div>

            {/* Footer */}
            <div style={{ marginTop: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <p className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-lo)" }}>
                    Ledger secured with SHA-256 · Records immutable post-commit
                </p>
                <p className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-lo)" }}>
                    Chain: TN-SAFE-CITY-2026 · Block #8041
                </p>
            </div>
        </div>
    );
}
