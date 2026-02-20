"use client";

import React from "react";
import {
    BarChart, Bar,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
    AreaChart, Area,
} from "recharts";
import { BarChart3, Target, TrendingUp } from "lucide-react";

const DarkTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div style={{ background: "var(--bg-card2)", border: "1px solid var(--border-mid)", borderRadius: 8, padding: "8px 12px" }}>
            <p className="font-mono" style={{ fontSize: "0.7rem", color: "var(--text-lo)", marginBottom: 5 }}>{label}</p>
            {payload.map((p: any) => (
                <p key={p.dataKey} className="font-mono" style={{ fontSize: "0.75rem", color: p.color, margin: "1px 0" }}>
                    {p.name}: <strong>{p.value}</strong>
                </p>
            ))}
        </div>
    );
};

export default function AnalyticsCharts({
    hotspots,
    timeOfDay,
    radarData,
}: {
    hotspots: { zone: string; incidents: number; severity: number }[];
    timeOfDay: { hour: string; threats: number; stress: number }[];
    radarData: { metric: string; score: number }[];
}) {
    return (
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16 }}>
            {/* Bar chart */}
            <div className="glass glow-blue" style={{ padding: "20px 24px" }}>
                <h3 style={{ fontSize: "0.9rem", fontWeight: 700, marginBottom: 16, display: "flex", alignItems: "center", gap: 7 }}>
                    <BarChart3 size={16} color="var(--blue)" />
                    Stress Hotspots by Zone (Vellore + Chennai)
                </h3>
                <div style={{ height: 220 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={hotspots} margin={{ top: 4, right: 8, left: -22, bottom: 4 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(50,110,220,0.07)" vertical={false} />
                            <XAxis dataKey="zone" tick={{ fill: "var(--text-lo)", fontSize: 10, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: "var(--text-lo)", fontSize: 10, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
                            <Tooltip content={<DarkTooltip />} />
                            <Bar dataKey="incidents" name="Incidents" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="severity" name="Severity" fill="#ef4444" radius={[4, 4, 0, 0]} opacity={0.6} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Radar */}
            <div className="glass" style={{ padding: "20px 24px" }}>
                <h3 style={{ fontSize: "0.9rem", fontWeight: 700, marginBottom: 16, display: "flex", alignItems: "center", gap: 7 }}>
                    <Target size={16} color="var(--purple)" />
                    Threat Signature Radar
                </h3>
                <div style={{ height: 220 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart data={radarData}>
                            <PolarGrid stroke="rgba(50,110,220,0.15)" />
                            <PolarAngleAxis dataKey="metric" tick={{ fill: "var(--text-lo)", fontSize: 10, fontFamily: "JetBrains Mono" }} />
                            <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 100]} />
                            <Radar dataKey="score" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.25} strokeWidth={2} />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Area chart */}
            <div className="glass glow-blue" style={{ padding: "20px 24px" }}>
                <h3 style={{ fontSize: "0.9rem", fontWeight: 700, marginBottom: 16, display: "flex", alignItems: "center", gap: 7 }}>
                    <TrendingUp size={16} color="var(--amber)" />
                    Time-of-Day Threat Analysis (24h)
                </h3>
                <div style={{ height: 200 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={timeOfDay} margin={{ top: 4, right: 8, left: -22, bottom: 4 }}>
                            <defs>
                                <linearGradient id="gThreats" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.25} />
                                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="gStress" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(50,110,220,0.07)" vertical={false} />
                            <XAxis dataKey="hour" tick={{ fill: "var(--text-lo)", fontSize: 10, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: "var(--text-lo)", fontSize: 10, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
                            <Tooltip content={<DarkTooltip />} />
                            <Area type="monotone" dataKey="threats" name="Threats" stroke="#ef4444" fill="url(#gThreats)" strokeWidth={2} />
                            <Area type="monotone" dataKey="stress" name="Stress Idx" stroke="#f59e0b" fill="url(#gStress)" strokeWidth={1.5} strokeDasharray="5 3" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
