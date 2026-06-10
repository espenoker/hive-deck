import React from "react";

const CSS = `
.hive-statusdot{ display:inline-flex; align-items:center; gap:8px; font-family:var(--font-mono);
  font-size:13px; letter-spacing:var(--tracking-label); text-transform:uppercase; color:var(--text); }
.hive-statusdot__mark{ width:10px; height:10px; flex:none; border-radius:var(--radius-none); background:var(--status-idle); }
.hive-statusdot--ok .hive-statusdot__mark{ background:var(--status-ok); }
.hive-statusdot--warn .hive-statusdot__mark{ background:var(--status-warn); }
.hive-statusdot--critical .hive-statusdot__mark{ background:var(--status-critical); }
.hive-statusdot--idle .hive-statusdot__mark{ background:var(--status-idle); }
.hive-statusdot--pulse .hive-statusdot__mark{ animation:hive-pulse 1.6s var(--ease-standard) infinite; }
@keyframes hive-pulse{ 0%,100%{ opacity:1 } 50%{ opacity:.3 } }
@media (prefers-reduced-motion: reduce){ .hive-statusdot--pulse .hive-statusdot__mark{ animation:none } }
`;

if (typeof document !== "undefined" && !document.getElementById("hive-statusdot-css")) {
  const el = document.createElement("style");
  el.id = "hive-statusdot-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}

export function StatusDot({ status = "idle", pulse = false, children, className = "", ...rest }) {
  const cls = ["hive-statusdot", `hive-statusdot--${status}`, pulse ? "hive-statusdot--pulse" : "", className]
    .filter(Boolean).join(" ");
  return (
    <span className={cls} {...rest}>
      <span className="hive-statusdot__mark" />
      {children != null ? <span>{children}</span> : null}
    </span>
  );
}
