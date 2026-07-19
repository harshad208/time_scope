import React from "react";
import { Clock, ArrowRight, MapPin } from "lucide-react";
import { PRESETS } from "../data/presets";
import { inputStyle, buttonStyle, presetChipStyle } from "../styles/theme";

export default function Landing({ cityInput, setCityInput, yearInput, setYearInput, notice, onExplore, onPreset }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem", position: "relative", overflow: "hidden" }}>
      {/* ambient brass ring */}
      <div
        className="ts-drift"
        style={{
          position: "absolute",
          width: 520,
          height: 520,
          borderRadius: "50%",
          border: "1px solid rgba(200,155,60,0.25)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 360,
          height: 360,
          borderRadius: "50%",
          border: "1px solid rgba(200,155,60,0.15)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />

      <div style={{ position: "relative", textAlign: "center", maxWidth: 480 }}>
        <div className="ts-pulse" style={{ display: "inline-flex", marginBottom: 18 }}>
          <Clock size={30} color="var(--brass)" />
        </div>
        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "clamp(2.4rem, 6vw, 3.6rem)", letterSpacing: "0.02em", margin: 0 }}>
          TimeScope
        </h1>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "var(--brass)", marginTop: 10, letterSpacing: "0.04em" }}>
          where would you like to go?
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 32 }}>
          <input
            value={cityInput}
            onChange={(e) => setCityInput(e.target.value)}
            placeholder="City"
            style={inputStyle}
          />
          <input
            value={yearInput}
            onChange={(e) => setYearInput(e.target.value)}
            placeholder="Year"
            style={inputStyle}
          />
          <button onClick={onExplore} style={buttonStyle}>
            Explore History <ArrowRight size={16} style={{ marginLeft: 8 }} />
          </button>
          {notice && (
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--ember)", marginTop: 4 }}>
              {notice}
            </div>
          )}
        </div>

        <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "rgba(241,232,211,0.45)", marginTop: 28, lineHeight: 1.6 }}>
          Concept demo — the destinations below use illustrative datasets, not verified historical records.
        </p>

        <div style={{ display: "flex", gap: 12, marginTop: 22, flexWrap: "wrap", justifyContent: "center" }}>
          {Object.entries(PRESETS).map(([key, d]) => (
            <button key={key} onClick={() => onPreset(key)} style={presetChipStyle}>
              <MapPin size={13} style={{ marginRight: 6 }} />
              {d.city}, {d.year}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
