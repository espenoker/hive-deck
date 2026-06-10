import React from "react";

/* HIVE Button — primary action control.
   Inject component CSS once. Real :hover / :focus / :active states,
   stepping within the ramp — no color changes on interaction. */
const CSS = `
.hive-btn{
  --_bg: var(--navy);
  --_fg: var(--white-ice);
  --_bd: transparent;
  display:inline-flex; align-items:center; justify-content:center; gap:8px;
  font-family: var(--font-display); font-weight: var(--weight-semibold);
  line-height:1; letter-spacing:0; text-decoration:none; white-space:nowrap;
  border:1px solid var(--_bd); background:var(--_bg); color:var(--_fg);
  border-radius: var(--radius-none); cursor:pointer; box-sizing:border-box;
  transition: background var(--dur-fast) var(--ease-standard),
              border-color var(--dur-fast) var(--ease-standard),
              color var(--dur-fast) var(--ease-standard);
}
.hive-btn--md{ height:44px; padding:0 20px; font-size:15px; }
.hive-btn--sm{ height:34px; padding:0 14px; font-size:13px; }
.hive-btn--lg{ height:54px; padding:0 28px; font-size:17px; }
.hive-btn--block{ width:100%; }

.hive-btn--primary{ --_bg: var(--navy); --_fg: var(--white-ice); }
.hive-btn--primary:hover{ --_bg:#26313a; }
.hive-btn--primary:active{ --_bg:#1c252c; }

.hive-btn--secondary{ --_bg: transparent; --_fg: var(--navy); --_bd: var(--navy); }
.hive-btn--secondary:hover{ --_bg: var(--blue-ice); }
.hive-btn--secondary:active{ --_bg: var(--dark-blue-ice); }

.hive-btn--ghost{ --_bg: transparent; --_fg: var(--navy); --_bd: transparent; }
.hive-btn--ghost:hover{ --_bg: var(--blue-ice); }
.hive-btn--ghost:active{ --_bg: var(--dark-blue-ice); }

.hive-btn--accent{ --_bg: var(--red); --_fg: var(--white-ice); }
.hive-btn--accent:hover{ --_bg:#e62c14; }
.hive-btn--accent:active{ --_bg:#cc270f; }

.hive-btn:focus-visible{ outline:2px solid var(--focus-ring); outline-offset:2px; }
.hive-btn[disabled]{ cursor:not-allowed; --_bg: var(--surface-sunken); --_fg: var(--text-faint); --_bd: transparent; }
.hive-btn--secondary[disabled]{ --_bg: transparent; --_bd: var(--border); }
.hive-btn svg{ width:1.1em; height:1.1em; display:block; }
`;

if (typeof document !== "undefined" && !document.getElementById("hive-btn-css")) {
  const el = document.createElement("style");
  el.id = "hive-btn-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  block = false,
  iconLeft = null,
  iconRight = null,
  as = "button",
  className = "",
  ...rest
}) {
  const Tag = as;
  const cls = [
    "hive-btn",
    `hive-btn--${variant}`,
    `hive-btn--${size}`,
    block ? "hive-btn--block" : "",
    className,
  ].filter(Boolean).join(" ");
  return (
    <Tag className={cls} {...rest}>
      {iconLeft}
      {children ? <span>{children}</span> : null}
      {iconRight}
    </Tag>
  );
}
