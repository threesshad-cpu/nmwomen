"use client";

import React from "react";
import { Shield, Cpu, Globe } from "lucide-react";

interface TopBarProps {
    tick: number;
    sosCount: number;
    totalActive: number;
    lastUpdated: string;
}

export default function TopBar({ tick, sosCount, totalActive, lastUpdated }: TopBarProps) {
    return (
        <header
            style={{
                background: "linear-gradient(90deg, rgba(8,12,20,0.98) 0%, rgba(13,21,38,0.98) 100%)",
                borderBottom: "1px solid rgba(56,130,246,0.2)",
                padding: "0 32px",
                height: 64,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                position: "sticky",
                top: 0,
                zIndex: 100,
                backdropFilter: "blur(20px)",
            }}
        >
            {/* Brand */}
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                {/* Logo mark */}
                <div
                    style={{
                        width: 40,
                        height: 40,
                        borderRadius: "10px",
                        background: "linear-gradient(135deg, #1e40af 0%, #0ea5e9 100%)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 0 20px rgba(59,130,246,0.4)",
                    }}
                >
                    <Shield size={20} color="#fff" strokeWidth={2.5} />
                </div>
                <div>
                    <h1
                        style={{
                            fontSize: "1rem",
                            fontWeight: 800,
                            color: "#e8f0fe",
                            letterSpacing: "-0.02em",
                            lineHeight: 1,
                        }}
                    >
                        SENTINEL-SKIN
                    </h1>
                    <p style={{ fontSize: "0.63rem", color: "#6b82a8", letterSpacing: "0.12em", marginTop: 2 }}>
                        TN POLICE · CONTROL ROOM · NIMIRNDHU NIL 2026
                    </p>
                </div>
            </div>

            {/* Center stats */}
            <div style={{ display: "flex", gap: 28 }}>
                <StatPill label="ACTIVE UNITS" value={`${totalActive}`} color="#3b82f6" icon={<Cpu size={12} />} />
                <StatPill
                    label="SOS ALERTS"
                    value={`${sosCount}`}
                    color={sosCount > 0 ? "#ef4444" : "#10b981"}
                    icon={<Globe size={12} />}
                    urgent={sosCount > 0}
                />
                <StatPill
                    label="TICK"
                    value={`#${tick.toString().padStart(4, "0")}`}
                    color="#a78bfa"
                    icon={null}
                />
            </div>

            {/* Right: timestamp */}
            <div style={{ textAlign: "right" }}>
                <p style={{ fontSize: "0.7rem", color: "#6b82a8", fontFamily: "'JetBrains Mono', monospace" }}>
                    LAST SYNC
                </p>
                <p
                    style={{
                        fontSize: "0.78rem",
                        color: "#60a5fa",
                        fontFamily: "'JetBrains Mono', monospace",
                        fontWeight: 600,
                    }}
                >
                    {lastUpdated || "—"}
                </p>
            </div>
        </header>
    );
}

function StatPill({
    label,
    value,
    color,
    icon,
    urgent,
}: {
    label: string;
    value: string;
    color: string;
    icon: React.ReactNode;
    urgent?: boolean;
}) {
    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "6px 18px",
                borderRadius: "8px",
                background: urgent
                    ? "rgba(239,68,68,0.1)"
                    : "rgba(255,255,255,0.03)",
                border: `1px solid ${urgent ? "rgba(239,68,68,0.3)" : "rgba(56,130,246,0.12)"}`,
                minWidth: 80,
            }}
        >
            <div style={{ display: "flex", alignItems: "center", gap: 4, color: "#6b82a8", marginBottom: 2 }}>
                {icon}
                <span style={{ fontSize: "0.58rem", letterSpacing: "0.1em" }}>{label}</span>
            </div>
            <span style={{ color, fontWeight: 800, fontSize: "1.05rem", fontFamily: "'JetBrains Mono', monospace" }}>
                {value}
            </span>
        </div>
    );
}
