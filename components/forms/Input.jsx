import React from "react";

const CSS = `
.hive-field{ display:flex; flex-direction:column; gap:6px; font-family:var(--font-body); }
.hive-field__label{ font-family:var(--font-mono); font-size:12px; letter-spacing:var(--tracking-label);
  text-transform:uppercase; color:var(--text-muted); }
.hive-field__req{ color:var(--text-accent); }
.hive-input{ font-family:var(--font-body); font-size:15px; color:var(--text); background:var(--surface);
  border:1px solid var(--border); border-radius:var(--radius-none); height:44px; padding:0 12px; box-sizing:border-box;
  width:100%; transition:border-color var(--dur-fast) var(--ease-standard); }
.hive-input::placeholder{ color:var(--text-faint); }
.hive-input:hover{ border-color:var(--text-muted); }
.hive-input:focus{ outline:2px solid var(--focus-ring); outline-offset:-1px; border-color:transparent; }
.hive-input--mono{ font-family:var(--font-mono); font-size:14px; }
.hive-input[disabled]{ background:var(--surface-sunken); color:var(--text-faint); cursor:not-allowed; }
.hive-input--invalid{ border-color:var(--red); }
.hive-field__hint{ font-family:var(--font-mono); font-size:11px; color:var(--text-faint); letter-spacing:0.02em; }
.hive-field__hint--error{ color:var(--red); }
`;

if (typeof document !== "undefined" && !document.getElementById("hive-input-css")) {
  const el = document.createElement("style");
  el.id = "hive-input-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}

export function Input({
  label,
  hint,
  error,
  required = false,
  mono = false,
  id,
  className = "",
  ...rest
}) {
  const fid = id || (label ? `hive-${label.replace(/\s+/g, "-").toLowerCase()}` : undefined);
  const cls = ["hive-input", mono ? "hive-input--mono" : "", error ? "hive-input--invalid" : "", className]
    .filter(Boolean).join(" ");
  return (
    <div className="hive-field">
      {label && (
        <label className="hive-field__label" htmlFor={fid}>
          {label}{required && <span className="hive-field__req">&nbsp;*</span>}
        </label>
      )}
      <input id={fid} className={cls} aria-invalid={!!error} {...rest} />
      {(error || hint) && (
        <span className={"hive-field__hint" + (error ? " hive-field__hint--error" : "")}>
          {error || hint}
        </span>
      )}
    </div>
  );
}
