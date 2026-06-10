import React from "react";

const CSS = `
.hive-check{ display:inline-flex; align-items:flex-start; gap:10px; font-family:var(--font-body);
  font-size:15px; color:var(--text); cursor:pointer; user-select:none; }
.hive-check input{ position:absolute; opacity:0; width:0; height:0; }
.hive-check__box{ width:20px; height:20px; flex:none; margin-top:1px; background:var(--surface);
  border:1px solid var(--border); border-radius:var(--radius-none); display:inline-flex; align-items:center;
  justify-content:center; transition:background var(--dur-fast) var(--ease-standard), border-color var(--dur-fast) var(--ease-standard); }
.hive-check:hover .hive-check__box{ border-color:var(--text-muted); }
.hive-check__box svg{ width:13px; height:13px; opacity:0; color:var(--white-ice); }
.hive-check input:checked + .hive-check__box{ background:var(--navy); border-color:var(--navy); }
.hive-check input:checked + .hive-check__box svg{ opacity:1; }
.hive-check input:focus-visible + .hive-check__box{ outline:2px solid var(--focus-ring); outline-offset:2px; }
.hive-check input:disabled ~ *{ color:var(--text-faint); }
.hive-check input:disabled + .hive-check__box{ background:var(--surface-sunken); }
`;

if (typeof document !== "undefined" && !document.getElementById("hive-check-css")) {
  const el = document.createElement("style");
  el.id = "hive-check-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}

export function Checkbox({ label, className = "", ...rest }) {
  return (
    <label className={["hive-check", className].filter(Boolean).join(" ")}>
      <input type="checkbox" {...rest} />
      <span className="hive-check__box">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M3 8.5l3.5 3.5L13 4" />
        </svg>
      </span>
      {label != null && <span>{label}</span>}
    </label>
  );
}
