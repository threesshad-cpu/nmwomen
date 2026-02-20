"use client";

import React from "react";
import { Heart, Zap, Move3d, Battery, Wifi, MapPin, User } from "lucide-react";

interface Reading {
    timestamp: string;
    user_id: string;
    heart_rate: number;
    gsr_sweat_level: number;
    accelerometer_g_force: number;
    status: "SAFE" | "CRITICAL_SOS";
    patch_battery_pct: number;
    signal_strength_dbm: number;
    location: {
        district: string;
        sector: string;
        lat: number;
        lon: number;
    };
}

interface UserCardProps {
    reading: Reading;
    primary?: boolean;
}

function MetricRow({
    icon,
    label,
    value,
    unit,
    color,
    warn,
}: {
    icon: React.ReactNode;
    label: string;
    value: number | string;
    unit?: string;
    color?: string;
    warn?: boolean;
}) {
    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "7px 0",
                borderBottom: "1px solid rgba(56,130,246,0.07)",
            }}
        >
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#6b82a8", fontSize: "0.78rem" }}>
                {icon}
                <span>{label}</span>
            </div>
            <span
                style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 700,
                    fontSize: "0.88rem",
                    color: warn ? "#ef4444" : color ?? "#e8f0fe",
                    textShadow: warn ? "0 0 10px rgba(239,68,68,0.5)" : undefined,
                }}
            >
                {value}
                {unit && (
                    <span style={{ fontSize: "0.7rem", color: "#6b82a8", fontWeight: 400, marginLeft: 3 }}>
                        {unit}
                    </span>
                )}
            </span>
        </div>
    );
}

export default function UserCard({ reading, primary = false }: UserCardProps) {
    const isSOS = reading.status === "CRITICAL_SOS";

    return (
        <div
            className={`glass-card ${isSOS ? "border-glow-red" : "border-glow-blue"}`}
            style={{
                padding: "18px 20px",
                border: isSOS
                    ? "1.5px solid rgba(239,68,68,0.5)"
                    : primary
                        ? "1.5px solid rgba(59,130,246,0.4)"
                        : "1px solid rgba(56,130,246,0.15)",
                transition: "all 0.4s ease",
            }}
        >
            {/* Card Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                        <User size={14} color={primary ? "#3b82f6" : "#6b82a8"} />
                        <span
                            style={{
                                fontFamily: "'JetBrains Mono', monospace",
                                fontWeight: 700,
                                fontSize: "0.85rem",
                                color: primary ? "#60a5fa" : "#94a3b8",
                            }}
                        >
                            {reading.user_id}
                        </span>
                        {primary && (
                            <span
                                style={{
                                    background: "rgba(59,130,246,0.2)",
                                    color: "#60a5fa",
                                    fontSize: "0.62rem",
                                    padding: "2px 7px",
                                    borderRadius: "20px",
                                    border: "1px solid rgba(59,130,246,0.4)",
                                    fontWeight: 700,
                                }}
                            >
                                PRIMARY
                            </span>
                        )}
                    </div>
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 5,
                            marginTop: 5,
                            color: "#6b82a8",
                            fontSize: "0.72rem",
                        }}
                    >
                        <MapPin size={11} />
                        <span>
                            {reading.location.district} · {reading.location.sector}
                        </span>
                    </div>
                </div>

                <span
                    className={isSOS ? "status-sos" : "status-safe"}
                    style={{
                        fontSize: "0.68rem",
                        fontWeight: 800,
                        padding: "4px 10px",
                        borderRadius: "20px",
                        fontFamily: "'JetBrains Mono', monospace",
                        letterSpacing: "0.05em",
                    }}
                >
                    {isSOS ? "⬤ SOS" : "⬤ SAFE"}
                </span>
            </div>

            {/* Metrics */}
            <MetricRow
                icon={<Heart size={13} />}
                label="Heart Rate"
                value={reading.heart_rate}
                unit="bpm"
                color={reading.heart_rate > 120 ? "#f87171" : reading.heart_rate > 100 ? "#fbbf24" : "#34d399"}
                warn={reading.heart_rate > 120}
            />
            <MetricRow
                icon={<Zap size={13} />}
                label="GSR Sweat"
                value={reading.gsr_sweat_level.toFixed(3)}
                unit="μS"
                color={reading.gsr_sweat_level > 1.2 ? "#f87171" : "#a5b4fc"}
                warn={reading.gsr_sweat_level > 1.2}
            />
            <MetricRow
                icon={<Move3d size={13} />}
                label="Accel G-Force"
                value={reading.accelerometer_g_force.toFixed(2)}
                unit="G"
                color={reading.accelerometer_g_force > 2.5 ? "#f87171" : "#67e8f9"}
                warn={reading.accelerometer_g_force > 2.5}
            />
            <MetricRow
                icon={<Battery size={13} />}
                label="Patch Battery"
                value={`${reading.patch_battery_pct}%`}
                color={reading.patch_battery_pct < 20 ? "#fbbf24" : "#4ade80"}
            />
            <MetricRow
                icon={<Wifi size={13} />}
                label="Signal"
                value={`${reading.signal_strength_dbm} dBm`}
                color="#a78bfa"
            />
        </div>
    );
}
