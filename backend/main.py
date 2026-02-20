"""
Sentinel-Skin Backend — Simulated Biometric Data Generator
Nimirndhu Nil 2026 | Tamil Nadu Police Control Room Integration
"""

import random
import math
from datetime import datetime
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(
    title="Sentinel-Skin API",
    description="Bio-kinetic wearable patch biometric data simulator for TN Police",
    version="1.0.0",
)

# ─── CORS (allow local dev + any Vercel deployment) ─────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],          # Vercel preview URLs are dynamic; allow all
    allow_credentials=False,
    allow_methods=["GET", "OPTIONS"],
    allow_headers=["*"],
)

# ─── State for simulation ────────────────────────────────────────────────────
_tick = 0           # increments each call; drives periodic SOS spikes
_scenario_phase = 0 # 0=calm, 1=escalating, 2=critical, 3=recovering

USER_IDS = ["TN-2026-001", "TN-2026-002", "TN-2026-003"]

def _simulate_vitals(user_id: str):
    """
    Returns a dict of biometric readings for one user.
    Every ~15 calls the user_id TN-2026-001 enters a CRITICAL_SOS window.
    """
    global _tick, _scenario_phase

    # Only TN-2026-001 triggers SOS for demo clarity
    if user_id == "TN-2026-001":
        cycle = _tick % 30           # 30-call cycle
        if cycle < 18:               # calm phase
            hr   = round(72 + random.uniform(-4, 6), 1)
            gsr  = round(0.3 + random.uniform(0, 0.15), 3)
            accel = round(0.9 + random.uniform(-0.2, 0.3), 2)
        elif cycle < 24:             # escalation
            progress = (cycle - 18) / 6
            hr   = round(72 + progress * 65 + random.uniform(-2, 4), 1)
            gsr  = round(0.3 + progress * 1.2 + random.uniform(0, 0.1), 3)
            accel = round(0.9 + progress * 2.1 + random.uniform(0, 0.4), 2)
        elif cycle < 27:             # CRITICAL
            hr   = round(138 + random.uniform(-3, 8), 1)
            gsr  = round(1.6 + random.uniform(0, 0.3), 3)
            accel = round(3.1 + random.uniform(0, 0.6), 2)
        else:                        # recovery
            progress = (cycle - 27) / 3
            hr   = round(138 - progress * 60 + random.uniform(-3, 4), 1)
            gsr  = round(1.6 - progress * 1.0 + random.uniform(0, 0.1), 3)
            accel = round(3.1 - progress * 2.0 + random.uniform(-0.1, 0.2), 2)
    else:
        # Other users are always SAFE (random healthy readings)
        hr   = round(random.uniform(65, 95), 1)
        gsr  = round(random.uniform(0.2, 0.6), 3)
        accel = round(random.uniform(0.7, 1.4), 2)

    # Clamp physiological extremes
    hr    = max(40, min(200, hr))
    gsr   = max(0.0, min(3.0, gsr))
    accel = max(0.0, min(6.0, accel))

    # SOS Decision Logic (as specified)
    if hr > 120 and accel > 2.5:
        status = "CRITICAL_SOS"
    else:
        status = "SAFE"

    return {
        "timestamp":           datetime.utcnow().isoformat() + "Z",
        "user_id":             user_id,
        "heart_rate":          hr,
        "gsr_sweat_level":     gsr,
        "accelerometer_g_force": accel,
        "status":              status,
        "patch_battery_pct":   round(random.uniform(78, 99), 1),
        "signal_strength_dbm": round(random.uniform(-62, -38), 1),
        "location": {
            "district": "Vellore",
            "sector":   "North-7",
            "lat":      12.9165 + random.uniform(-0.001, 0.001),
            "lon":      79.1325 + random.uniform(-0.001, 0.001),
        },
    }


# ─── Endpoints ───────────────────────────────────────────────────────────────

@app.get("/")
def root():
    return {"service": "Sentinel-Skin API", "status": "online", "version": "1.0.0"}


@app.get("/api/vitals")
def get_vitals():
    """
    Returns live biometric readings for ALL tracked users.
    The primary user TN-2026-001 cycles through calm → escalation → CRITICAL_SOS → recovery.
    """
    global _tick
    _tick += 1

    readings = [_simulate_vitals(uid) for uid in USER_IDS]

    # Aggregate summary
    sos_users = [r for r in readings if r["status"] == "CRITICAL_SOS"]
    return {
        "server_tick":      _tick,
        "timestamp":        datetime.utcnow().isoformat() + "Z",
        "total_active":     len(readings),
        "sos_count":        len(sos_users),
        "system_status":    "CRITICAL_SOS" if sos_users else "SAFE",
        "readings":         readings,
    }


@app.get("/api/vitals/{user_id}")
def get_user_vitals(user_id: str):
    """Returns the latest reading for a specific user."""
    if user_id not in USER_IDS:
        return {"error": f"User {user_id} not found", "valid_ids": USER_IDS}
    return _simulate_vitals(user_id)


@app.get("/api/users")
def get_users():
    return {"active_users": USER_IDS, "patch_version": "SK-v2.1"}
