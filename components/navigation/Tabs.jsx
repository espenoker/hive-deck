import React from "react";

const CSS = `
.hive-tabs{ display:flex; gap:0; border-bottom:1px solid var(--border); font-family:var(--font-mono); }
.hive-tab{ appearance:none; background:none; border:none; cursor:pointer; font-family:inherit;
  font-size:13px; letter-spacing:var(--tracking-label); text-transform:uppercase; color:var(--text-muted);
  padding:12px 16px; position:relative; border-bottom:2px solid transparent; margin-bottom:-1px;
  transition:color var(--dur-fast) var(--ease-standard); }
.hive-tab:hover{ color:var(--text); }
.hive-tab[aria-selected="true"]{ color:var(--text); border-bottom-color:var(--red); }
.hive-tab:focus-visible{ outline:2px solid var(--focus-ring); outline-offset:-2px; }
.hive-tab__count{ margin-left:8px; color:var(--text-faint); }
`;

if (typeof document !== "undefined" && !document.getElementById("hive-tabs-css")) {
  const el = document.createElement("style");
  el.id = "hive-tabs-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}

export function Tabs({ items = [], value, onChange, className = "", ...rest }) {
  const active = value != null ? value : (items[0] && items[0].id);
  return (
    <div className={["hive-tabs", className].filter(Boolean).join(" ")} role="tablist" {...rest}>
      {items.map((it) => (
        <button
          key={it.id}
          role="tab"
          aria-selected={it.id === active}
          className="hive-tab"
          onClick={() => onChange && onChange(it.id)}
        >
          {it.label}
          {it.count != null && <span className="hive-tab__count">{it.count}</span>}
        </button>
      ))}
    </div>
  );
}
