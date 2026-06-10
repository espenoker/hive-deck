import React from "react";

const CSS = `
.hive-select-wrap{ position:relative; display:inline-flex; width:100%; }
.hive-select{ appearance:none; -webkit-appearance:none; font-family:var(--font-body); font-size:15px;
  color:var(--text); background:var(--surface); border:1px solid var(--border); border-radius:var(--radius-none);
  height:44px; padding:0 40px 0 12px; box-sizing:border-box; width:100%; cursor:pointer;
  transition:border-color var(--dur-fast) var(--ease-standard); }
.hive-select:hover{ border-color:var(--text-muted); }
.hive-select:focus{ outline:2px solid var(--focus-ring); outline-offset:-1px; border-color:transparent; }
.hive-select[disabled]{ background:var(--surface-sunken); color:var(--text-faint); cursor:not-allowed; }
.hive-select-wrap__chev{ position:absolute; right:14px; top:50%; transform:translateY(-50%); pointer-events:none;
  width:9px; height:9px; border-right:2px solid var(--text-muted); border-bottom:2px solid var(--text-muted);
  transform:translateY(-65%) rotate(45deg); }
`;

if (typeof document !== "undefined" && !document.getElementById("hive-select-css")) {
  const el = document.createElement("style");
  el.id = "hive-select-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}

export function Select({ options = [], placeholder, className = "", children, ...rest }) {
  return (
    <span className="hive-select-wrap">
      <select className={["hive-select", className].filter(Boolean).join(" ")} {...rest}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => {
          const value = typeof o === "string" ? o : o.value;
          const labelText = typeof o === "string" ? o : o.label;
          return <option key={value} value={value}>{labelText}</option>;
        })}
        {children}
      </select>
      <span className="hive-select-wrap__chev" />
    </span>
  );
}
