"use client";

import React from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    ReferenceLine,
} from "recharts";

interface ChartPoint { time: string; hr: number; gsr: number; }

const ChartTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div style={{ background: "var(--bg-card2)", border: "1px solid var(--border-mid)", borderRadius: 8, padding: "10px 14px" }}>
            <p className="font-mono" style={{ color: "var(--text-lo)", fontSize: "0.7rem", marginBottom: 6 }}>{label}</p>
            {payload.map((p: any) => (
                <p key={p.dataKey} className="font-mono" style={{ color: p.color, fontSize: "0.78rem", margin: "2px 0" }}>
                    {p.dataKey === "hr" ? "HR" : "GSR"}: <strong>{p.value}</strong>
                    {p.dataKey === "hr" ? " bpm" : " ×100"}
                </p>
            ))}
        </div>
    );
};

export default function VitalsChart({ data, isCritical }: { data: ChartPoint[]; isCritical: boolean }) {
    return (
        <div style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 4, right: 8, left: -22, bottom: 4 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(50,110,220,0.07)" vertical={false} />
                    <XAxis dataKey="time" tick={{ fill: "var(--text-lo)", fontSize: 10, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} interval="preserveStartEnd" />
                    <YAxis tick={{ fill: "var(--text-lo)", fontSize: 10, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} domain={[40, 200]} />
                    <Tooltip content={<ChartTooltip />} />
                    <ReferenceLine y={120} stroke="rgba(239,68,68,0.35)" strokeDasharray="6 3"
                        label={{ value: "SOS @ 120bpm", position: "insideRight", fill: "rgba(239,68,68,0.55)", fontSize: 9, fontFamily: "JetBrains Mono" }} />
                    <Line type="monotone" dataKey="hr" stroke={isCritical ? "#ef4444" : "#3b82f6"} strokeWidth={2.5} dot={false} isAnimationActive={false} />
                    <Line type="monotone" dataKey="gsr" stroke="#06b6d4" strokeWidth={1.8} dot={false} strokeDasharray="5 3" isAnimationActive={false} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
