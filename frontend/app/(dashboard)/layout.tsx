"use client";

import React, { Suspense, useEffect } from "react";
import Link from "next/link";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    Map,
    Truck,
    FileText,
    BarChart3,
    Shield,
    Radio,
    LogOut,
    AlertTriangle,
    Wifi,
    WifiOff,
    ChevronRight,
    Siren,
} from "lucide-react";
import { useSos } from "@/app/context/SosContext";

/* ─── Nav items ─────────────────────────────────────────────── */
const NAV = [
    { href: "/dashboard", label: "Live Vitals", icon: LayoutDashboard, id: "nav-dashboard" },
    { href: "/map", label: "Live Tracking", icon: Map, id: "nav-map" },
    { href: "/dispatch", label: "Fleet Dispatch", icon: Truck, id: "nav-dispatch" },
    { href: "/incidents", label: "Incidents Ledger", icon: FileText, id: "nav-incidents" },
    { href: "/analytics", label: "Predictive AI", icon: BarChart3, id: "nav-analytics" },
];

/* ─── Sidebar ───────────────────────────────────────────────── */
function Sidebar({
    isDemoMode,
    isConnected,
    isCritical,
    sosCount,
}: {
    isDemoMode: boolean;
    isConnected: boolean;
    isCritical: boolean;
    sosCount: number;
}) {
    const pathname = usePathname();
    const router = useRouter();

    return (
        <aside
            style={{
                width: "var(--sidebar-w)",
                flexShrink: 0,
                height: "100vh",
                position: "sticky",
                top: 0,
                display: "flex",
                flexDirection: "column",
                background:
                    "linear-gradient(180deg, var(--bg-panel) 0%, var(--bg-void) 100%)",
                borderRight: "1px solid var(--border-dim)",
                zIndex: 50,
            }}
        >
            {/* Brand */}
            <div
                style={{
                    padding: "20px 18px 16px",
                    borderBottom: "1px solid var(--border-dim)",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div
                        style={{
                            width: 36,
                            height: 36,
                            borderRadius: 10,
                            background: "linear-gradient(135deg, #1e3a8a, #3b82f6)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            boxShadow: "0 0 16px rgba(59,130,246,0.35)",
                            flexShrink: 0,
                        }}
                    >
                        <Shield size={18} color="#fff" strokeWidth={2.5} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                        <p
                            style={{
                                fontSize: "0.82rem",
                                fontWeight: 900,
                                color: "var(--text-hi)",
                                letterSpacing: "-0.01em",
                                lineHeight: 1.1,
                            }}
                        >
                            SENTINEL-SKIN
                        </p>
                        <p
                            style={{
                                fontSize: "0.56rem",
                                color: "var(--text-lo)",
                                letterSpacing: "0.09em",
                                lineHeight: 1,
                                marginTop: 2,
                                whiteSpace: "nowrap",
                            }}
                        >
                            TN SAFE CITY · 2026
                        </p>
                    </div>
                </div>

                {/* Status pill */}
                <div
                    style={{
                        marginTop: 14,
                        display: "flex",
                        alignItems: "center",
                        gap: 7,
                        padding: "6px 10px",
                        borderRadius: 8,
                        background: isDemoMode
                            ? "rgba(245,158,11,0.08)"
                            : "rgba(255,255,255,0.03)",
                        border: `1px solid ${isDemoMode ? "rgba(245,158,11,0.25)" : "var(--border-dim)"}`,
                    }}
                >
                    <div
                        className="pulse-dot"
                        style={{
                            background: isConnected
                                ? "var(--green)"
                                : isDemoMode
                                    ? "var(--amber)"
                                    : "var(--text-lo)",
                            width: 7,
                            height: 7,
                        }}
                    />
                    {isConnected ? (
                        <Wifi size={11} color="var(--green)" />
                    ) : (
                        <WifiOff size={11} color="var(--text-lo)" />
                    )}
                    <span
                        className="font-mono"
                        style={{
                            fontSize: "0.6rem",
                            color: isConnected
                                ? "var(--green)"
                                : isDemoMode
                                    ? "var(--amber)"
                                    : "var(--text-lo)",
                            fontWeight: 700,
                        }}
                    >
                        {isConnected
                            ? "API LIVE"
                            : isDemoMode
                                ? "CONNECTING…"
                                : "STATIC MODE"}
                    </span>
                </div>
            </div>

            {/* SOS indicator inside sidebar */}
            {isCritical && (
                <div
                    style={{
                        margin: "10px 12px",
                        padding: "8px 12px",
                        background: "rgba(239,68,68,0.12)",
                        border: "1px solid rgba(239,68,68,0.5)",
                        borderRadius: 8,
                        display: "flex",
                        alignItems: "center",
                        gap: 7,
                        animation: "sos-flash 0.9s infinite",
                    }}
                >
                    <Siren size={13} color="#f87171" />
                    <span
                        className="font-mono"
                        style={{ fontSize: "0.65rem", color: "#f87171", fontWeight: 800 }}
                    >
                        {sosCount} SOS ACTIVE
                    </span>
                </div>
            )}

            {/* Nav */}
            <nav
                style={{
                    flex: 1,
                    padding: "10px 10px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    overflowY: "auto",
                }}
            >
                <p
                    style={{
                        fontSize: "0.6rem",
                        color: "var(--text-lo)",
                        letterSpacing: "0.12em",
                        padding: "6px 8px 4px",
                        fontWeight: 700,
                    }}
                >
                    NAVIGATION
                </p>
                {NAV.map(({ href, label, icon: Icon, id }) => {
                    const active = pathname === href;
                    return (
                        <Link
                            key={href}
                            id={id}
                            href={`${href}?mode=demo`}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 10,
                                padding: "9px 10px",
                                borderRadius: 9,
                                textDecoration: "none",
                                background: active
                                    ? "linear-gradient(90deg, rgba(59,130,246,0.18), rgba(59,130,246,0.05))"
                                    : "transparent",
                                border: active
                                    ? "1px solid rgba(59,130,246,0.3)"
                                    : "1px solid transparent",
                                transition: "all 0.18s ease",
                                position: "relative",
                            }}
                            onMouseEnter={(e) => {
                                if (!active) {
                                    (e.currentTarget as HTMLElement).style.background =
                                        "rgba(255,255,255,0.04)";
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!active) {
                                    (e.currentTarget as HTMLElement).style.background =
                                        "transparent";
                                }
                            }}
                        >
                            {active && (
                                <div
                                    style={{
                                        position: "absolute",
                                        left: 0,
                                        top: "20%",
                                        bottom: "20%",
                                        width: 3,
                                        borderRadius: "0 3px 3px 0",
                                        background: "var(--blue)",
                                    }}
                                />
                            )}
                            <Icon
                                size={16}
                                color={active ? "#60a5fa" : "var(--text-lo)"}
                                strokeWidth={active ? 2.5 : 2}
                            />
                            <span
                                style={{
                                    fontSize: "0.82rem",
                                    fontWeight: active ? 700 : 500,
                                    color: active ? "#93c5fd" : "var(--text-md)",
                                    flex: 1,
                                }}
                            >
                                {label}
                            </span>
                            {active && (
                                <ChevronRight
                                    size={13}
                                    color="#60a5fa"
                                    style={{ opacity: 0.6 }}
                                />
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom */}
            <div
                style={{
                    borderTop: "1px solid var(--border-dim)",
                    padding: "14px 12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 9,
                        padding: "7px 8px",
                    }}
                >
                    <div
                        style={{
                            width: 28,
                            height: 28,
                            borderRadius: 8,
                            background: "linear-gradient(135deg, #1e3a8a, #2563eb)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                        }}
                    >
                        <Radio size={13} color="#fff" />
                    </div>
                    <div style={{ minWidth: 0 }}>
                        <p
                            style={{
                                fontSize: "0.72rem",
                                fontWeight: 700,
                                color: "var(--text-hi)",
                                lineHeight: 1,
                            }}
                        >
                            SP Control Room
                        </p>
                        <p
                            className="font-mono"
                            style={{
                                fontSize: "0.6rem",
                                color: "var(--text-lo)",
                                marginTop: 2,
                            }}
                        >
                            VELLORE HQ
                        </p>
                    </div>
                </div>
                <button
                    id="logout-btn"
                    onClick={() => router.push("/")}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "8px 10px",
                        background: "transparent",
                        border: "1px solid var(--border-dim)",
                        borderRadius: 8,
                        cursor: "pointer",
                        color: "var(--text-lo)",
                        fontSize: "0.78rem",
                        transition: "all 0.18s",
                        width: "100%",
                    }}
                    onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.color = "#f87171";
                        (e.currentTarget as HTMLElement).style.borderColor =
                            "rgba(239,68,68,0.35)";
                        (e.currentTarget as HTMLElement).style.background =
                            "rgba(239,68,68,0.06)";
                    }}
                    onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.color = "var(--text-lo)";
                        (e.currentTarget as HTMLElement).style.borderColor =
                            "var(--border-dim)";
                        (e.currentTarget as HTMLElement).style.background = "transparent";
                    }}
                >
                    <LogOut size={14} />
                    Sign Out
                </button>
            </div>
        </aside>
    );
}

/* ─── SOS Overlay ───────────────────────────────────────────── */
function SosGlobalOverlay({ user, district }: { user?: string; district?: string }) {
    return (
        <>
            {/* Border flash */}
            <div className="sos-overlay" />
            {/* Top banner */}
            <div
                style={{
                    position: "fixed",
                    top: 0,
                    left: "var(--sidebar-w)",
                    right: 0,
                    zIndex: 9998,
                    padding: "12px 24px",
                    background:
                        "linear-gradient(90deg, #1a0000 0%, #2d0000 50%, #1a0000 100%)",
                    borderBottom: "2px solid #ef4444",
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    animation: "sos-flash 0.8s infinite",
                }}
            >
                <AlertTriangle size={22} color="#f87171" strokeWidth={2.5} />
                <div style={{ flex: 1 }}>
                    <p
                        className="font-mono"
                        style={{
                            fontSize: "0.95rem",
                            fontWeight: 800,
                            color: "#ff4444",
                            letterSpacing: "0.08em",
                            textShadow: "0 0 14px rgba(255,68,68,0.6)",
                        }}
                    >
                        ⚠ THREAT DETECTED — DISPATCHING UNIT TO{" "}
                        {district?.toUpperCase() ?? "VELLORE"} SECTOR
                    </p>
                    <p
                        className="font-mono"
                        style={{ fontSize: "0.72rem", color: "#ff9999", marginTop: 2 }}
                    >
                        USER: {user ?? "TN-2026-001"} &nbsp;|&nbsp; PROTOCOL: RAPID
                        RESPONSE ALPHA &nbsp;|&nbsp; ETA: 4 MIN &nbsp;|&nbsp;
                        BLOCKCHAIN HASH LOCKED
                    </p>
                </div>
                <div
                    style={{
                        padding: "5px 14px",
                        background: "#ef4444",
                        borderRadius: 20,
                        color: "#fff",
                        fontSize: "0.68rem",
                        fontWeight: 900,
                        fontFamily: "var(--font-mono)",
                        letterSpacing: "0.1em",
                    }}
                >
                    CRITICAL SOS
                </div>
            </div>
        </>
    );
}

/* ─── Dashboard Inner (needs useSearchParams) ───────────────── */
function DashboardInner({ children }: { children: React.ReactNode }) {
    const searchParams = useSearchParams();
    const { isCritical, isConnected, isDemoMode, setDemoMode, vitals, sosUser } =
        useSos();

    useEffect(() => {
        if (searchParams.get("mode") === "demo") {
            setDemoMode(true);
        }
    }, [searchParams, setDemoMode]);

    return (
        <div
            style={{
                display: "flex",
                minHeight: "100vh",
                background: "var(--bg-void)",
                position: "relative",
            }}
        >
            {/* Sidebar */}
            <Sidebar
                isDemoMode={isDemoMode}
                isConnected={isConnected}
                isCritical={isCritical}
                sosCount={vitals?.sos_count ?? 0}
            />

            {/* SOS Overlay */}
            {isCritical && (
                <SosGlobalOverlay
                    user={sosUser?.user_id}
                    district={sosUser?.location?.district}
                />
            )}

            {/* Page content */}
            <div
                style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    minWidth: 0,
                    paddingTop: isCritical ? 66 : 0,
                    transition: "padding-top 0.3s ease",
                }}
            >
                {children}
            </div>
        </div>
    );
}

/* ─── Dashboard Layout (Suspense wrapper required by Next 15) ── */
export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <Suspense
            fallback={
                <div style={{ minHeight: "100vh", background: "var(--bg-void)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ color: "var(--text-lo)", fontFamily: "monospace", fontSize: "0.8rem" }}>Loading control room…</span>
                </div>
            }
        >
            <DashboardInner>{children}</DashboardInner>
        </Suspense>
    );
}
