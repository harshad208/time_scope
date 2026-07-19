import React from "react";

export function FactRow({ label, value }) {
  return (
    <div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--brass-soft)" }}>{label}</div>
      <div style={{ fontSize: "0.95rem", marginTop: 4 }}>{value}</div>
    </div>
  );
}

export function DailyCard({ icon: Icon, title, text }) {
  return (
    <div style={{ padding: "1.1rem", background: "var(--parchment)", borderRadius: 6 }}>
      <Icon size={18} color="var(--ember)" style={{ marginBottom: 8 }} />
      <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, marginBottom: 4 }}>{title}</div>
      <div style={{ fontSize: "0.88rem", lineHeight: 1.5 }}>{text}</div>
    </div>
  );
}

export function CompareRow({ label, value }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", textTransform: "uppercase", color: "var(--brass-soft)" }}>{label}</div>
      <div style={{ fontSize: "0.9rem" }}>{value}</div>
    </div>
  );
}
