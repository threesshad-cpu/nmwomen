"use client";

import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
    useRef,
    ReactNode,
} from "react";

/* ─── Types ─────────────────────────────────────────────────── */
export interface Reading {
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

export interface VitalsPayload {
    server_tick: number;
    timestamp: string;
    total_active: number;
    sos_count: number;
    system_status: "SAFE" | "CRITICAL_SOS";
    readings: Reading[];
}

interface SosCtx {
    vitals: VitalsPayload | null;
    isCritical: boolean;
    isConnected: boolean;
    isDemoMode: boolean;
    setDemoMode: (v: boolean) => void;
    sosUser: Reading | undefined;
}

/* ─── Context ───────────────────────────────────────────────── */
const SosContext = createContext<SosCtx>({
    vitals: null,
    isCritical: false,
    isConnected: false,
    isDemoMode: false,
    setDemoMode: () => { },
    sosUser: undefined,
});

export const useSos = () => useContext(SosContext);

/* ─── Provider ──────────────────────────────────────────────── */
export function SosProvider({ children }: { children: ReactNode }) {
    const [vitals, setVitals] = useState<VitalsPayload | null>(null);
    const [isDemoMode, setDemoMode] = useState(false);
    const [isConnected, setIsConnected] = useState(false);
    const audioCtx = useRef<AudioContext | null>(null);
    const prevStatus = useRef<string>("SAFE");

    const playAlert = useCallback(() => {
        try {
            if (!audioCtx.current) {
                audioCtx.current = new (window.AudioContext ||
                    (window as unknown as { webkitAudioContext: typeof AudioContext })
                        .webkitAudioContext)();
            }
            const ctx = audioCtx.current;
            const freqs = [880, 1320, 880, 1320];
            let t = ctx.currentTime;
            freqs.forEach((f) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.type = "square";
                osc.frequency.setValueAtTime(f, t);
                gain.gain.setValueAtTime(0.25, t);
                gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
                osc.start(t);
                osc.stop(t + 0.14);
                t += 0.18;
            });
        } catch {/* audio blocked */ }
    }, []);

    const fetchVitals = useCallback(async () => {
        try {
            const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
            const res = await fetch(`${API}/api/vitals`, {
                cache: "no-store",
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data: VitalsPayload = await res.json();
            setVitals(data);
            setIsConnected(true);

            // Trigger audio on SOS transition
            if (
                data.system_status === "CRITICAL_SOS" &&
                prevStatus.current !== "CRITICAL_SOS"
            ) {
                playAlert();
            }
            prevStatus.current = data.system_status;
        } catch {
            setIsConnected(false);
        }
    }, [playAlert]);

    useEffect(() => {
        if (!isDemoMode) return;
        fetchVitals();
        const id = setInterval(fetchVitals, 2000);
        return () => clearInterval(id);
    }, [isDemoMode, fetchVitals]);

    const isCritical = vitals?.system_status === "CRITICAL_SOS";
    const sosUser = vitals?.readings?.find((r) => r.status === "CRITICAL_SOS");

    return (
        <SosContext.Provider
            value={{ vitals, isCritical, isConnected, isDemoMode, setDemoMode, sosUser }}
        >
            {children}
        </SosContext.Provider>
    );
}
