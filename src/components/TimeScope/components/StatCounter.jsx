import React, { useRef, useState, useEffect } from "react";
import { useCountUp } from "../hooks/useCountUp";

export default function StatCounter({ stat }) {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setStarted(true)),
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const count = useCountUp(stat.value, started);
  return (
    <div ref={ref} style={{ padding: "1.5rem", background: "var(--parchment-dim)", borderRadius: 6, minWidth: 180 }}>
      <div style={{ fontFamily: "var(--font-display)", fontSize: "2.6rem", fontWeight: 600, color: "var(--ember)" }}>
        {count.toFixed(stat.decimals)}
        <span style={{ fontSize: "1.4rem" }}>{stat.suffix}</span>
      </div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink)", marginTop: 6 }}>
        {stat.label}
      </div>
    </div>
  );
}
