import React from "react";

const CSS = `
.hive-toast{ display:flex; align-items:flex-start; gap:12px; background:var(--navy); color:var(--white-ice);
  border-radius:var(--radius-none); padding:14px 16px; min-width:300px; max-width:420px; box-sizing:border-box;
  border-left:3px solid var(--white-ice); font-family:var(--font-body);
  animation:hive-toast-in var(--dur-base) var(--ease-out); }
.hive-toast--ok{ border-left-color:var(--status-ok); }
.hive-toast--warn{ border-left-color:var(--status-warn); }
.hive-toast--critical{ border-left-color:var(--red); }
.hive-toast__body{ display:flex; flex-direction:column; gap:2px; flex:1; }
.hive-toast__title{ font-family:var(--font-mono); font-size:11px; letter-spacing:var(--tracking-label);
  text-transform:uppercase; color:var(--text-faint); }
.hive-toast__msg{ font-size:14px; line-height:1.3; }
.hive-toast__close{ appearance:none; background:none; border:none; color:var(--text-faint); cursor:pointer;
  font-family:var(--font-mono); font-size:14px; line-height:1; padding:2px; }
.hive-toast__close:hover{ color:var(--white-ice); }
@keyframes hive-toast-in{ from{ opacity:0; transform:translateY(8px) } to{ opacity:1; transform:none } }
@media (prefers-reduced-motion: reduce){ .hive-toast{ animation:none } }
`;

if (typeof document !== "undefined" && !document.getElementById("hive-toast-css")) {
  const el = document.createElement("style");
  el.id = "hive-toast-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}

export function Toast({ status = "default", title, children, onClose, className = "", ...rest }) {
  const cls = ["hive-toast", status !== "default" ? `hive-toast--${status}` : "", className]
    .filter(Boolean).join(" ");
  return (
    <div className={cls} role="status" {...rest}>
      <div className="hive-toast__body">
        {title && <span className="hive-toast__title">{title}</span>}
        <span className="hive-toast__msg">{children}</span>
      </div>
      {onClose && <button className="hive-toast__close" aria-label="Dismiss" onClick={onClose}>✕</button>}
    </div>
  );
}
