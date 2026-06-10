import React from "react";

const CSS = `
.hive-metric{ display:flex; flex-direction:column; gap:6px; padding:var(--space-5) var(--space-6);
  background:var(--surface); border:1px solid var(--border); border-radius:var(--radius-none); box-sizing:border-box; }
.hive-metric__label{ font-family:var(--font-mono); font-size:11px; letter-spacing:var(--tracking-label);
  text-transform:uppercase; color:var(--text-muted); }
.hive-metric__value{ font-family:var(--font-display); font-weight:var(--weight-semibold); font-size:40px;
  line-height:1; color:var(--text); letter-spacing:var(--tracking-display); display:flex; align-items:baseline; gap:6px; }
.hive-metric__unit{ font-size:16px; font-weight:var(--weight-regular); color:var(--text-muted); letter-spacing:0; }
.hive-metric__delta{ font-family:var(--font-mono); font-size:12px; display:inline-flex; align-items:center; gap:4px; }
.hive-metric__delta--up{ color:var(--status-ok); }
.hive-metric__delta--down{ color:var(--red); }
.hive-metric__delta--flat{ color:var(--text-faint); }
.hive-metric--inverse{ background:var(--surface-raised); border-color:var(--border); }
`;

if (typeof document !== "undefined" && !document.getElementById("hive-metric-css")) {
  const el = document.createElement("style");
  el.id = "hive-metric-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}

export function MetricTile({ label, value, unit, delta, deltaDir = "flat", className = "", ...rest }) {
  const cls = ["hive-metric", className].filter(Boolean).join(" ");
  return (
    <div className={cls} {...rest}>
      {label && <span className="hive-metric__label">{label}</span>}
      <span className="hive-metric__value">
        {value}{unit && <span className="hive-metric__unit">{unit}</span>}
      </span>
      {delta != null && (
        <span className={`hive-metric__delta hive-metric__delta--${deltaDir}`}>
          {deltaDir === "up" ? "▲" : deltaDir === "down" ? "▼" : "■"} {delta}
        </span>
      )}
    </div>
  );
}
