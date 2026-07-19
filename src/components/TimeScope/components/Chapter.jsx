import React from "react";

export function Chapter({ idx, revealed, children, tone = "parchment" }) {
  return (
    <section
      data-idx={idx}
      className="ts-chapter"
      style={{
        background: tone === "parchment" ? "var(--parchment)" : "var(--parchment-dim)",
        color: "var(--paper-text)",
        borderRadius: 10,
        padding: "clamp(1.5rem, 4vw, 3rem)",
        margin: "0 auto 2.5rem",
        maxWidth: 900,
        opacity: revealed ? 1 : 0,
        transform: revealed ? "translateY(0)" : "translateY(28px)",
        transition: "opacity .7s ease, transform .7s ease",
      }}
    >
      {children}
    </section>
  );
}

export function ChapterEyebrow({ index, total, label }) {
  return (
    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", letterSpacing: "0.08em", color: "var(--brass-soft)", marginBottom: 10 }}>
      CHAPTER {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} — {label.toUpperCase()}
    </div>
  );
}
