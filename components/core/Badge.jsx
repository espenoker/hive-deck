import React from "react";

const CSS = `
.hive-badge{ display:inline-flex; align-items:center; gap:6px; font-family:var(--font-mono);
  font-size:12px; line-height:1; letter-spacing:var(--tracking-label); text-transform:uppercase;
  padding:5px 8px; border-radius:var(--radius-none); border:1px solid transparent; box-sizing:border-box; }
.hive-badge--neutral{ background:var(--surface-sunken); color:var(--text-muted); }
.hive-badge--solid{ background:var(--navy); color:var(--white-ice); }
.hive-badge--outline{ background:transparent; color:var(--navy); border-color:var(--navy); }
.hive-badge--ok{ background:var(--status-ok-bg); color:var(--status-ok); }
.hive-badge--warn{ background:var(--status-warn-bg); color:oklch(0.50 0.12 75); }
.hive-badge--critical{ background:var(--status-critical-bg); color:var(--status-critical); }
`;

if (typeof document !== "undefined" && !document.getElementById("hive-badge-css")) {
  const el = document.createElement("style");
  el.id = "hive-badge-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}

export function Badge({ children, variant = "neutral", className = "", ...rest }) {
  const cls = ["hive-badge", `hive-badge--${variant}`, className].filter(Boolean).join(" ");
  return <span className={cls} {...rest}>{children}</span>;
}
