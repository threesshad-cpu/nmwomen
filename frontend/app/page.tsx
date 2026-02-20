"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Shield,
  Lock,
  User,
  Eye,
  EyeOff,
  Zap,
  ChevronRight,
  AlertCircle,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [badge, setBadge] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));

    if (badge === "TN-ADMIN" && password === "admin123") {
      router.push("/dashboard?mode=demo");
    } else {
      setError("Invalid credentials. Use TN-ADMIN / admin123, or Demo Mode.");
      setLoading(false);
    }
  };

  const enterDemo = () => {
    router.push("/dashboard?mode=demo");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "var(--bg-void)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ── Background radial glows ── */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 700,
          height: 700,
          background:
            "radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: -100,
          right: -100,
          width: 500,
          height: 500,
          background:
            "radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* ── Top header bar ── */}
      <header
        style={{
          borderBottom: "1px solid var(--border-dim)",
          padding: "12px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "rgba(7,12,23,0.8)",
          backdropFilter: "blur(20px)",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 32,
              height: 32,
              background: "linear-gradient(135deg, #1e40af, #3b82f6)",
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 14px rgba(59,130,246,0.4)",
            }}
          >
            <Shield size={16} color="#fff" strokeWidth={2.5} />
          </div>
          <div>
            <p
              style={{
                fontSize: "0.8rem",
                fontWeight: 800,
                color: "var(--text-hi)",
                letterSpacing: "-0.01em",
                lineHeight: 1,
              }}
            >
              SENTINEL-SKIN
            </p>
            <p
              style={{
                fontSize: "0.58rem",
                color: "var(--text-lo)",
                letterSpacing: "0.1em",
              }}
            >
              TN SAFE CITY · NIMIRNDHU NIL 2026
            </p>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div
            className="pulse-dot"
            style={{ background: "var(--green)" }}
          />
          <span
            className="font-mono"
            style={{ fontSize: "0.68rem", color: "var(--text-md)" }}
          >
            SYSTEM ONLINE
          </span>
        </div>
      </header>

      {/* ── Main Login Card ── */}
      <main
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 20px",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div style={{ width: "100%", maxWidth: 420 }}>
          {/* Logo */}
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: "20px",
                background:
                  "linear-gradient(135deg, #0f2560 0%, #1d4ed8 50%, #3b82f6 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 20px",
                boxShadow:
                  "0 0 0 1px rgba(59,130,246,0.3), 0 20px 60px rgba(59,130,246,0.25)",
              }}
            >
              <Shield size={40} color="#fff" strokeWidth={1.5} />
            </div>
            <h1
              style={{
                fontSize: "1.6rem",
                fontWeight: 900,
                color: "var(--text-hi)",
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
              }}
            >
              Control Room Access
            </h1>
            <p
              style={{
                marginTop: 8,
                fontSize: "0.82rem",
                color: "var(--text-md)",
              }}
            >
              Tamil Nadu Police · Sentinel-Skin Platform v2.0
            </p>
          </div>

          {/* Card */}
          <div
            className="glass glow-blue"
            style={{ padding: "32px 28px" }}
          >
            <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {/* Badge ID */}
              <div>
                <label
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    color: "var(--text-md)",
                    letterSpacing: "0.08em",
                    display: "block",
                    marginBottom: 8,
                  }}
                >
                  OFFICER BADGE ID
                </label>
                <div style={{ position: "relative" }}>
                  <User
                    size={15}
                    color="var(--text-lo)"
                    style={{
                      position: "absolute",
                      left: 14,
                      top: "50%",
                      transform: "translateY(-50%)",
                    }}
                  />
                  <input
                    id="badge-input"
                    className="input-field"
                    type="text"
                    placeholder="e.g. TN-ADMIN"
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    style={{ paddingLeft: 40 }}
                    autoComplete="username"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    color: "var(--text-md)",
                    letterSpacing: "0.08em",
                    display: "block",
                    marginBottom: 8,
                  }}
                >
                  SECURE PASSWORD
                </label>
                <div style={{ position: "relative" }}>
                  <Lock
                    size={15}
                    color="var(--text-lo)"
                    style={{
                      position: "absolute",
                      left: 14,
                      top: "50%",
                      transform: "translateY(-50%)",
                    }}
                  />
                  <input
                    id="password-input"
                    className="input-field"
                    type={showPass ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ paddingLeft: 40, paddingRight: 44 }}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    style={{
                      position: "absolute",
                      right: 12,
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "var(--text-lo)",
                      padding: 4,
                    }}
                  >
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div
                  className="anim-float"
                  style={{
                    background: "var(--red-dim)",
                    border: "1px solid rgba(239,68,68,0.3)",
                    borderRadius: 8,
                    padding: "10px 14px",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <AlertCircle size={14} color="#f87171" />
                  <span style={{ fontSize: "0.78rem", color: "#f87171" }}>
                    {error}
                  </span>
                </div>
              )}

              {/* Login btn */}
              <button
                id="login-btn"
                type="submit"
                className="btn-primary"
                disabled={loading}
                style={{ marginTop: 4 }}
              >
                {loading ? (
                  <>
                    <div
                      style={{
                        width: 16,
                        height: 16,
                        border: "2px solid rgba(255,255,255,0.3)",
                        borderTopColor: "#fff",
                        borderRadius: "50%",
                        animation: "radar-sweep 0.7s linear infinite",
                      }}
                    />
                    Authenticating...
                  </>
                ) : (
                  <>
                    <Lock size={15} />
                    Authenticate &amp; Enter
                    <ChevronRight size={15} />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                margin: "20px 0",
              }}
            >
              <div
                style={{
                  flex: 1,
                  height: 1,
                  background: "var(--border-dim)",
                }}
              />
              <span
                style={{ fontSize: "0.7rem", color: "var(--text-lo)" }}
              >
                OR
              </span>
              <div
                style={{
                  flex: 1,
                  height: 1,
                  background: "var(--border-dim)",
                }}
              />
            </div>

            {/* Demo Mode */}
            <button
              id="demo-mode-btn"
              className="btn-ghost"
              onClick={enterDemo}
              style={{ borderColor: "rgba(245,158,11,0.35)", color: "#fbbf24" }}
            >
              <Zap size={15} color="#fbbf24" />
              Bypass Authentication: Enter Demo Mode
            </button>

            <p
              style={{
                marginTop: 12,
                textAlign: "center",
                fontSize: "0.68rem",
                color: "var(--text-lo)",
              }}
            >
              Demo mode connects live to Sentinel-Skin biometric API
            </p>
          </div>

          {/* Footer note */}
          <p
            style={{
              marginTop: 24,
              textAlign: "center",
              fontSize: "0.68rem",
              color: "var(--text-lo)",
              lineHeight: 1.6,
            }}
          >
            Tamil Nadu Government · Nimirndhu Nil 2026 Hackathon
            <br />
            Unauthorized access is prohibited (IT Act §66)
          </p>
        </div>
      </main>

      {/* ── Ticker ── */}
      <div className="ticker-wrap" style={{ position: "relative", zIndex: 2 }}>
        <span className="ticker-content font-mono">
          &nbsp;&nbsp;&nbsp;&nbsp;⬤ SYSTEM ONLINE — All Sentinel-Skin Patches Active
          &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
          ⬤ Vellore Sector: 3 Units Deployed
          &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
          ⬤ Chennai Sector: 5 Units Deployed
          &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
          ⬤ Nimirndhu Nil 2026 — Bio-Kinetic Wearable Initiative
          &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
          ⬤ Encrypted Biometric Telemetry — AES-256
          &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
          ⬤ Rapid Response Protocol: ALPHA ACTIVE
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        </span>
      </div>
    </div>
  );
}
