import React from "react";

const CSS = `
.hive-progress{ display:flex; flex-direction:column; gap:6px; font-family:var(--font-mono); }
.hive-progress__top{ display:flex; justify-content:space-between; align-items:baseline; }
.hive-progress__label{ font-size:11px; letter-spacing:var(--tracking-label); text-transform:uppercase; color:var(--text-muted); }
.hive-progress__val{ font-size:12px; color:var(--text); }
.hive-progress__track{ height:6px; background:var(--surface-sunken); border-radius:var(--radius-none); overflow:hidden; }
.hive-progress__fill{ height:100%; background:var(--navy); transition:width var(--dur-slow) var(--ease-out); }
.hive-progress--ok .hive-progress__fill{ background:var(--status-ok); }
.hive-progress--warn .hive-progress__fill{ background:var(--status-warn); }
.hive-progress--critical .hive-progress__fill{ background:var(--status-critical); }
@media (prefers-reduced-motion: reduce){ .hive-progress__fill{ transition:none } }
`;

if (typeof document !== "undefined" && !document.getElementById("hive-progress-css")) {
  const el = document.createElement("style");
  el.id = "hive-progress-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}

export function ProgressBar({ value = 0, max = 100, label, showValue = true, tone = "default", className = "", ...rest }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const cls = ["hive-progress", tone !== "default" ? `hive-progress--${tone}` : "", className]
    .filter(Boolean).join(" ");
  return (
    <div className={cls} {...rest}>
      {(label || showValue) && (
        <div className="hive-progress__top">
          {label && <span className="hive-progress__label">{label}</span>}
          {showValue && <span className="hive-progress__val">{Math.round(pct)}%</span>}
        </div>
      )}
      <div className="hive-progress__track" role="progressbar" aria-valuenow={value} aria-valuemax={max}>
        <div className="hive-progress__fill" style={{ width: pct + "%" }} />
      </div>
    </div>
  );
}
