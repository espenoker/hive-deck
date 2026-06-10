import React from "react";

const CSS = `
.hive-card{ background:var(--surface-raised); color:var(--text); border-radius:var(--radius-none);
  border:1px solid transparent; box-sizing:border-box; }
.hive-card--bordered{ border-color:var(--border); background:var(--surface); }
.hive-card--sunken{ background:var(--surface-sunken); }
.hive-card--inverse{ background:var(--navy); color:var(--white-ice); }
.hive-card--pad{ padding:var(--space-6); }
.hive-card--pad-lg{ padding:var(--space-8); }
.hive-card__head{ display:flex; align-items:center; justify-content:space-between; gap:12px;
  padding:var(--space-4) var(--space-6); border-bottom:1px solid var(--border); }
.hive-card__title{ font-family:var(--font-mono); font-size:13px; letter-spacing:var(--tracking-label);
  text-transform:uppercase; color:var(--text-muted); margin:0; }
.hive-card--inverse .hive-card__head{ border-color:var(--border); }
.hive-card__body{ padding:var(--space-6); }
`;

if (typeof document !== "undefined" && !document.getElementById("hive-card-css")) {
  const el = document.createElement("style");
  el.id = "hive-card-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}

export function Card({
  children,
  surface = "raised",
  bordered = false,
  pad = "none",
  title = null,
  action = null,
  className = "",
  ...rest
}) {
  const cls = [
    "hive-card",
    surface === "sunken" ? "hive-card--sunken" : "",
    surface === "inverse" ? "hive-card--inverse" : "",
    bordered ? "hive-card--bordered" : "",
    !title && pad === "md" ? "hive-card--pad" : "",
    !title && pad === "lg" ? "hive-card--pad-lg" : "",
    className,
  ].filter(Boolean).join(" ");
  return (
    <div className={cls} {...rest}>
      {title != null && (
        <div className="hive-card__head">
          <p className="hive-card__title">{title}</p>
          {action}
        </div>
      )}
      {title != null ? <div className="hive-card__body">{children}</div> : children}
    </div>
  );
}
