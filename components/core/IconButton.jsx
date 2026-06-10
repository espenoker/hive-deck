import React from "react";

const CSS = `
.hive-iconbtn{
  --_bg: transparent; --_fg: var(--navy); --_bd: transparent;
  display:inline-flex; align-items:center; justify-content:center;
  background:var(--_bg); color:var(--_fg); border:1px solid var(--_bd);
  border-radius: var(--radius-none); cursor:pointer; box-sizing:border-box; padding:0;
  transition: background var(--dur-fast) var(--ease-standard), border-color var(--dur-fast) var(--ease-standard);
}
.hive-iconbtn--md{ width:44px; height:44px; }
.hive-iconbtn--sm{ width:34px; height:34px; }
.hive-iconbtn--ghost:hover{ --_bg: var(--blue-ice); }
.hive-iconbtn--ghost:active{ --_bg: var(--dark-blue-ice); }
.hive-iconbtn--solid{ --_bg: var(--navy); --_fg: var(--white-ice); }
.hive-iconbtn--solid:hover{ --_bg:#26313a; }
.hive-iconbtn--outline{ --_bd: var(--navy); }
.hive-iconbtn--outline:hover{ --_bg: var(--blue-ice); }
.hive-iconbtn:focus-visible{ outline:2px solid var(--focus-ring); outline-offset:2px; }
.hive-iconbtn[disabled]{ cursor:not-allowed; --_fg: var(--text-faint); }
.hive-iconbtn svg{ width:20px; height:20px; display:block; }
`;

if (typeof document !== "undefined" && !document.getElementById("hive-iconbtn-css")) {
  const el = document.createElement("style");
  el.id = "hive-iconbtn-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}

export function IconButton({
  children,
  variant = "ghost",
  size = "md",
  label,
  className = "",
  ...rest
}) {
  const cls = ["hive-iconbtn", `hive-iconbtn--${variant}`, `hive-iconbtn--${size}`, className]
    .filter(Boolean).join(" ");
  return (
    <button className={cls} aria-label={label} title={label} {...rest}>
      {children}
    </button>
  );
}
