"use client";

import React from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface StatCardProps {
    label: string;
    value: string | number;
    unit?: string;
    subtext?: string;
    trend?: "up" | "down" | "neutral";
    trendLabel?: string;
    accentColor?: string;
    icon?: React.ReactNode;
}

export default function StatCard({
    label,
    value,
    unit,
    subtext,
    trend,
    trendLabel,
    accentColor = "#3b82f6",
    icon,
}: StatCardProps) {
    const TrendIcon =
        trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;
    const trendColor =
        trend === "up" ? "#f87171" : trend === "down" ? "#34d399" : "#6b82a8";

    return (
        <div
            className="glass-card"
            style={{
                padding: "18px 20px",
                borderTop: `2px solid ${accentColor}`,
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Background glow */}
            <div
                style={{
                    position: "absolute",
                    top: -30,
                    right: -30,
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    background: accentColor,
                    opacity: 0.04,
                    filter: "blur(20px)",
                    pointerEvents: "none",
                }}
            />

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                    <p style={{ fontSize: "0.68rem", color: "#6b82a8", letterSpacing: "0.1em", marginBottom: 8 }}>
                        {label}
                    </p>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                        <span
                            className="metric-shimmer"
                            style={{ fontSize: "2rem", fontWeight: 800, lineHeight: 1 }}
                        >
                            {value}
                        </span>
                        {unit && (
                            <span style={{ fontSize: "0.78rem", color: "#6b82a8", fontWeight: 500 }}>{unit}</span>
                        )}
                    </div>
                    {subtext && (
                        <p style={{ fontSize: "0.72rem", color: "#6b82a8", marginTop: 6 }}>{subtext}</p>
                    )}
                </div>
                {icon && (
                    <div
                        style={{
                            width: 40,
                            height: 40,
                            borderRadius: "10px",
                            background: `${accentColor}18`,
                            border: `1px solid ${accentColor}30`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        {icon}
                    </div>
                )}
            </div>

            {trendLabel && (
                <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 10 }}>
                    <TrendIcon size={12} color={trendColor} />
                    <span style={{ fontSize: "0.72rem", color: trendColor }}>{trendLabel}</span>
                </div>
            )}
        </div>
    );
}
