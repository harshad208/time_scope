import React from "react";
import { Clock } from "lucide-react";

export default function Traveling({ displayYear, city }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative" }}>
      <div className="ts-clock-spin" style={{ marginBottom: 24 }}>
        <Clock size={54} color="var(--brass)" />
      </div>
      <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(3rem, 10vw, 5rem)", fontWeight: 600, color: "var(--parchment)" }}>
        {displayYear}
      </div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "var(--brass)", marginTop: 10, letterSpacing: "0.06em" }}>
        traveling to {city}…
      </div>
    </div>
  );
}
