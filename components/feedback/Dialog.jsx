import React from "react";

const CSS = `
.hive-dialog__scrim{ position:fixed; inset:0; background:rgba(31,38,45,0.55); display:flex;
  align-items:center; justify-content:center; padding:24px; z-index:1000;
  animation:hive-dialog-fade var(--dur-base) var(--ease-standard); }
.hive-dialog{ background:var(--surface); color:var(--text); width:100%; max-width:480px;
  border-radius:var(--radius-none); box-shadow:var(--shadow-pop); border-top:3px solid var(--navy);
  box-sizing:border-box; animation:hive-dialog-rise var(--dur-base) var(--ease-out); }
.hive-dialog--accent{ border-top-color:var(--red); }
.hive-dialog__head{ display:flex; align-items:flex-start; justify-content:space-between; gap:16px;
  padding:var(--space-6) var(--space-6) 0; }
.hive-dialog__title{ font-family:var(--font-display); font-weight:var(--weight-semibold); font-size:22px;
  line-height:1.1; margin:0; }
.hive-dialog__close{ appearance:none; background:none; border:none; cursor:pointer; color:var(--text-muted);
  font-family:var(--font-mono); font-size:18px; line-height:1; padding:4px; }
.hive-dialog__close:hover{ color:var(--text); }
.hive-dialog__body{ padding:var(--space-4) var(--space-6); font-family:var(--font-body); font-size:15px;
  line-height:var(--leading-normal); color:var(--text-muted); }
.hive-dialog__foot{ display:flex; justify-content:flex-end; gap:10px; padding:var(--space-4) var(--space-6) var(--space-6); }
@keyframes hive-dialog-fade{ from{ opacity:0 } to{ opacity:1 } }
@keyframes hive-dialog-rise{ from{ opacity:0; transform:translateY(8px) } to{ opacity:1; transform:none } }
@media (prefers-reduced-motion: reduce){ .hive-dialog__scrim,.hive-dialog{ animation:none } }
`;

if (typeof document !== "undefined" && !document.getElementById("hive-dialog-css")) {
  const el = document.createElement("style");
  el.id = "hive-dialog-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}

export function Dialog({ open = true, onClose, title, accent = false, children, footer, className = "", ...rest }) {
  if (!open) return null;
  return (
    <div className="hive-dialog__scrim" onClick={onClose}>
      <div
        className={["hive-dialog", accent ? "hive-dialog--accent" : "", className].filter(Boolean).join(" ")}
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        {...rest}
      >
        {title != null && (
          <div className="hive-dialog__head">
            <h2 className="hive-dialog__title">{title}</h2>
            {onClose && <button className="hive-dialog__close" aria-label="Close" onClick={onClose}>✕</button>}
          </div>
        )}
        <div className="hive-dialog__body">{children}</div>
        {footer && <div className="hive-dialog__foot">{footer}</div>}
      </div>
    </div>
  );
}
