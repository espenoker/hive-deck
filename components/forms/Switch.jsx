import React from "react";

const CSS = `
.hive-switch{ display:inline-flex; align-items:center; gap:10px; font-family:var(--font-body);
  font-size:15px; color:var(--text); cursor:pointer; user-select:none; }
.hive-switch input{ position:absolute; opacity:0; width:0; height:0; }
.hive-switch__track{ width:40px; height:22px; flex:none; background:var(--dark-blue-ice);
  border-radius:var(--radius-pill); position:relative; transition:background var(--dur-base) var(--ease-standard); }
.hive-switch__thumb{ position:absolute; top:3px; left:3px; width:16px; height:16px; background:var(--white);
  border-radius:var(--radius-pill); transition:transform var(--dur-base) var(--ease-standard); }
.hive-switch input:checked + .hive-switch__track{ background:var(--navy); }
.hive-switch input:checked + .hive-switch__track .hive-switch__thumb{ transform:translateX(18px); }
.hive-switch input:focus-visible + .hive-switch__track{ outline:2px solid var(--focus-ring); outline-offset:2px; }
.hive-switch input:disabled + .hive-switch__track{ opacity:.5; }
@media (prefers-reduced-motion: reduce){ .hive-switch__track, .hive-switch__thumb{ transition:none } }
`;

if (typeof document !== "undefined" && !document.getElementById("hive-switch-css")) {
  const el = document.createElement("style");
  el.id = "hive-switch-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}

export function Switch({ label, className = "", ...rest }) {
  return (
    <label className={["hive-switch", className].filter(Boolean).join(" ")}>
      <input type="checkbox" role="switch" {...rest} />
      <span className="hive-switch__track"><span className="hive-switch__thumb" /></span>
      {label != null && <span>{label}</span>}
    </label>
  );
}
