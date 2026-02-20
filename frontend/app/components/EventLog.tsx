"use client";

import React from "react";

interface LogEntry {
    time: string;
    message: string;
    type: "info" | "warn" | "critical" | "ok";
}

interface EventLogProps {
    entries: LogEntry[];
}

const TYPE_CONFIG = {
    info: { color: "#60a5fa", prefix: "INFO", bg: "rgba(59,130,246,0.06)" },
    warn: { color: "#fbbf24", prefix: "WARN", bg: "rgba(251,191,36,0.06)" },
    critical: { color: "#ef4444", prefix: "CRIT", bg: "rgba(239,68,68,0.08)" },
    ok: { color: "#34d399", prefix: "OK  ", bg: "rgba(52,211,153,0.06)" },
};

export default function EventLog({ entries }: EventLogProps) {
    return (
        <div className="glass-card border-glow-blue" style={{ padding: "18px 20px", height: "100%", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <h3 style={{ fontSize: "0.88rem", fontWeight: 700, color: "#e8f0fe" }}>Event Log</h3>
                <span style={{ fontSize: "0.68rem", color: "#6b82a8", fontFamily: "'JetBrains Mono', monospace" }}>
                    LIVE · {entries.length} events
                </span>
            </div>

            <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 4 }}>
                {entries.length === 0 && (
                    <p style={{ color: "#6b82a8", fontSize: "0.78rem", textAlign: "center", marginTop: 20 }}>
                        Awaiting events...
                    </p>
                )}
                {[...entries].reverse().map((entry, i) => {
                    const cfg = TYPE_CONFIG[entry.type];
                    return (
                        <div
                            key={i}
                            style={{
                                display: "flex",
                                gap: 10,
                                padding: "6px 10px",
                                borderRadius: "6px",
                                background: cfg.bg,
                                border: `1px solid ${cfg.color}20`,
                                animation: i === 0 ? "slide-in-top 0.3s ease" : undefined,
                            }}
                        >
                            <span
                                style={{
                                    fontFamily: "'JetBrains Mono', monospace",
                                    fontSize: "0.7rem",
                                    color: cfg.color,
                                    fontWeight: 700,
                                    flexShrink: 0,
                                    minWidth: 30,
                                }}
                            >
                                {cfg.prefix}
                            </span>
                            <span style={{ color: "#6b82a8", fontSize: "0.7rem", fontFamily: "'JetBrains Mono', monospace", flexShrink: 0 }}>
                                {entry.time}
                            </span>
                            <span style={{ fontSize: "0.75rem", color: "#c7d2e8" }}>{entry.message}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
