"use client";

import React, { useEffect, useRef } from "react";
import { AlertTriangle, CheckCircle2, Radio } from "lucide-react";

interface AlertBannerProps {
    status: "SAFE" | "CRITICAL_SOS" | null;
    sosUser?: string;
    sosDistrict?: string;
}

export default function AlertBanner({ status, sosUser, sosDistrict }: AlertBannerProps) {
    const audioCtx = useRef<AudioContext | null>(null);

    // Beep on SOS
    useEffect(() => {
        if (status !== "CRITICAL_SOS") return;

        const play = () => {
            try {
                if (!audioCtx.current) {
                    audioCtx.current = new (window.AudioContext || (window as any).webkitAudioContext)();
                }
                const ctx = audioCtx.current;

                const beepFrequencies = [880, 1100, 880, 1100];
                let startTime = ctx.currentTime;

                beepFrequencies.forEach((freq) => {
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.type = "square";
                    osc.frequency.setValueAtTime(freq, startTime);
                    gain.gain.setValueAtTime(0.3, startTime);
                    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.15);
                    osc.start(startTime);
                    osc.stop(startTime + 0.15);
                    startTime += 0.2;
                });
            } catch {
                // audio not supported
            }
        };

        play();
        const interval = setInterval(play, 1800);
        return () => clearInterval(interval);
    }, [status]);

    if (status === "CRITICAL_SOS") {
        return (
            <div
                className="sos-container relative rounded-xl overflow-hidden"
                style={{
                    background: "linear-gradient(135deg, #1a0000 0%, #2d0000 50%, #1a0000 100%)",
                    border: "2px solid #ef4444",
                }}
                role="alert"
                aria-live="assertive"
            >
                {/* Animated scan line */}
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background:
                            "linear-gradient(0deg, transparent 0%, rgba(255,31,31,0.08) 50%, transparent 100%)",
                        animation: "slide-in-top 0.3s ease",
                    }}
                />

                <div className="relative flex items-center gap-4 px-6 py-4">
                    {/* Pulse icon */}
                    <div className="relative flex-shrink-0">
                        <div
                            className="pulse-dot"
                            style={{ background: "#ef4444", width: 14, height: 14 }}
                        />
                    </div>

                    <AlertTriangle size={28} color="#ff6b6b" strokeWidth={2.5} className="flex-shrink-0" />

                    <div className="flex-1">
                        <p
                            className="sos-text font-black tracking-wider"
                            style={{
                                fontSize: "1.1rem",
                                color: "#ff4444",
                                textShadow: "0 0 20px rgba(255,68,68,0.8)",
                            }}
                        >
                            ⚠ THREAT DETECTED — DISPATCHING UNIT TO {sosDistrict?.toUpperCase() ?? "VELLORE"} SECTOR
                        </p>
                        <p style={{ color: "#ff9999", fontSize: "0.82rem", marginTop: "3px", fontFamily: "'JetBrains Mono', monospace" }}>
                            USER: <strong>{sosUser ?? "TN-2026-001"}</strong> &nbsp;|&nbsp;
                            PROTOCOL: RAPID RESPONSE ALPHA &nbsp;|&nbsp;
                            EST. ARRIVAL: <strong>4 MIN</strong>
                        </p>
                    </div>

                    <div className="flex-shrink-0 flex flex-col items-end gap-1">
                        <span
                            style={{
                                background: "#ef4444",
                                color: "#fff",
                                fontSize: "0.7rem",
                                fontWeight: 800,
                                padding: "3px 10px",
                                borderRadius: "20px",
                                letterSpacing: "0.1em",
                                textShadow: "none",
                                fontFamily: "'JetBrains Mono', monospace",
                            }}
                        >
                            CRITICAL SOS
                        </span>
                        <Radio size={16} color="#ff9999" />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
            className="rounded-xl"
            style={{
                background: "linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(6,182,212,0.05) 100%)",
                border: "1.5px solid rgba(16,185,129,0.35)",
                transition: "all 0.5s ease",
            }}
        >
            <div className="flex items-center gap-3 px-6 py-3">
                <div
                    className="pulse-dot"
                    style={{ background: "#10b981", width: 10, height: 10 }}
                />
                <CheckCircle2 size={20} color="#10b981" />
                <p style={{ color: "#6ee7b7", fontSize: "0.9rem", fontWeight: 600 }}>
                    SYSTEM NOMINAL &nbsp;&mdash;&nbsp; All sentinel patches operating within safe parameters.
                </p>
                <span
                    style={{
                        marginLeft: "auto",
                        color: "#34d399",
                        fontSize: "0.75rem",
                        fontFamily: "'JetBrains Mono', monospace",
                    }}
                >
                    Monitoring Active
                </span>
            </div>
        </div>
    );
}
