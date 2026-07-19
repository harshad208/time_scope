export const GLOBAL_STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..900&family=Source+Serif+4:wght@400;600&family=Space+Mono:wght@400;700&display=swap');

  .ts-root {
    --void: #0b0d14;
    --void-soft: #12141f;
    --parchment: #f1e8d3;
    --parchment-dim: #e6dabd;
    --brass: #c89b3c;
    --brass-soft: #8f6f2c;
    --ink: #26313a;
    --ember: #a6402a;
    --paper-text: #362a1c;
    --font-display: 'Fraunces', serif;
    --font-body: 'Source Serif 4', serif;
    --font-mono: 'Space Mono', monospace;
    background: var(--void);
    color: var(--parchment);
    font-family: var(--font-body);
  }

  .ts-root *:focus-visible {
    outline: 2px solid var(--brass);
    outline-offset: 2px;
  }

  @keyframes ts-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes ts-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }
  @keyframes ts-drift { 0% { transform: translateY(0px); } 50% { transform: translateY(-6px); } 100% { transform: translateY(0px); } }

  .ts-clock-spin { animation: ts-spin 6s linear infinite; }
  .ts-pulse { animation: ts-pulse 2.4s ease-in-out infinite; }
  .ts-drift { animation: ts-drift 4.5s ease-in-out infinite; }

  .ts-scroll::-webkit-scrollbar { width: 8px; }
  .ts-scroll::-webkit-scrollbar-thumb { background: var(--brass-soft); border-radius: 4px; }
  .ts-scroll::-webkit-scrollbar-track { background: var(--void-soft); }

  @media (prefers-reduced-motion: reduce) {
    .ts-root * { animation: none !important; transition: none !important; }
  }
`;

export const inputStyle = {
  fontFamily: "var(--font-body)",
  fontSize: "1rem",
  padding: "0.8rem 1rem",
  borderRadius: 6,
  border: "1px solid rgba(200,155,60,0.35)",
  background: "rgba(241,232,211,0.05)",
  color: "var(--parchment)",
  outline: "none",
};

export const buttonStyle = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.85rem",
  letterSpacing: "0.04em",
  padding: "0.9rem 1.2rem",
  borderRadius: 6,
  border: "1px solid var(--brass)",
  background: "var(--brass)",
  color: "var(--void)",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: 700,
};

export const presetChipStyle = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.72rem",
  padding: "0.5rem 0.8rem",
  borderRadius: 999,
  border: "1px solid rgba(200,155,60,0.4)",
  background: "transparent",
  color: "var(--parchment)",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
};
