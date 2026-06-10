import React from "react";

const CSS = `
.hive-monolabel{ font-family:var(--font-mono); font-size:12px; letter-spacing:var(--tracking-label);
  text-transform:uppercase; color:var(--text-muted); display:inline-flex; align-items:center; gap:8px; }
.hive-monolabel--accent{ color:var(--text-accent); }
.hive-monolabel--strong{ color:var(--text); }
.hive-monolabel__tick{ width:14px; height:4px; background:var(--red); flex:none; }
`;

if (typeof document !== "undefined" && !document.getElementById("hive-monolabel-css")) {
  const el = document.createElement("style");
  el.id = "hive-monolabel-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}

/** Uppercase mono micro-label, optionally led by a red tick marker. */
export function MonoLabel({ children, tone = "muted", tick = false, className = "", ...rest }) {
  const cls = ["hive-monolabel", tone !== "muted" ? `hive-monolabel--${tone}` : "", className]
    .filter(Boolean).join(" ");
  return (
    <span className={cls} {...rest}>
      {tick && <span className="hive-monolabel__tick" />}
      {children}
    </span>
  );
}
