import React from "react";

const CSS = `
.hive-tag{ display:inline-flex; align-items:center; font-family:var(--font-mono);
  font-size:12px; line-height:1; letter-spacing:var(--tracking-label); text-transform:uppercase;
  color:var(--text-accent); white-space:nowrap; }
.hive-tag--muted{ color:var(--text-muted); }
.hive-tag--navy{ color:var(--navy); }
.hive-tag__br{ opacity:.5; }
`;

if (typeof document !== "undefined" && !document.getElementById("hive-tag-css")) {
  const el = document.createElement("style");
  el.id = "hive-tag-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}

/** Bracketed taxonomy label — the [INDUSTRIAL MACHINE INTELLIGENCE] motif. */
export function Tag({ children, tone = "accent", brackets = true, className = "", ...rest }) {
  const cls = ["hive-tag", tone !== "accent" ? `hive-tag--${tone}` : "", className]
    .filter(Boolean).join(" ");
  return (
    <span className={cls} {...rest}>
      {brackets && <span className="hive-tag__br">[&nbsp;</span>}
      {children}
      {brackets && <span className="hive-tag__br">&nbsp;]</span>}
    </span>
  );
}
