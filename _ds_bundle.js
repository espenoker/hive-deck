/* @ds-bundle: {"format":3,"namespace":"HiveDesignSystem_ca8e5e","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"StatusDot","sourcePath":"components/core/StatusDot.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"MetricTile","sourcePath":"components/data/MetricTile.jsx"},{"name":"MonoLabel","sourcePath":"components/data/MonoLabel.jsx"},{"name":"ProgressBar","sourcePath":"components/data/ProgressBar.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"b219cc8d825c","components/core/Button.jsx":"74112c58d818","components/core/Card.jsx":"efec61efaae1","components/core/IconButton.jsx":"7efe0479af3c","components/core/StatusDot.jsx":"50d1cbda525f","components/core/Tag.jsx":"977440695e42","components/data/MetricTile.jsx":"e2d72061fb8b","components/data/MonoLabel.jsx":"a799a5885ce3","components/data/ProgressBar.jsx":"a5909d988e8f","components/feedback/Dialog.jsx":"6971c88efafb","components/feedback/Toast.jsx":"892c4be1ffa8","components/forms/Checkbox.jsx":"3fe89c3c1f5a","components/forms/Input.jsx":"e19033933627","components/forms/Select.jsx":"8164e8df27bb","components/forms/Switch.jsx":"9dc0229d4de6","components/navigation/Tabs.jsx":"eefce835874e","slides/deck-stage.js":"9436a2deeb46","ui_kits/control_room/AppShell.jsx":"792417791f14","ui_kits/control_room/FleetOverview.jsx":"1d73cafee16f","ui_kits/control_room/LoginScreen.jsx":"e15fa5733329","ui_kits/control_room/MachineDetail.jsx":"42140d810948","ui_kits/control_room/data.jsx":"092699e470a6","ui_kits/marketing/Header.jsx":"f698393af78e","ui_kits/marketing/Sections.jsx":"1a26a5a4e9a1","ui_kits/marketing/data.jsx":"3f8e1ba03d66"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.HiveDesignSystem_ca8e5e = window.HiveDesignSystem_ca8e5e || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.hive-badge{ display:inline-flex; align-items:center; gap:6px; font-family:var(--font-mono);
  font-size:12px; line-height:1; letter-spacing:var(--tracking-label); text-transform:uppercase;
  padding:5px 8px; border-radius:var(--radius-none); border:1px solid transparent; box-sizing:border-box; }
.hive-badge--neutral{ background:var(--surface-sunken); color:var(--text-muted); }
.hive-badge--solid{ background:var(--navy); color:var(--white-ice); }
.hive-badge--outline{ background:transparent; color:var(--navy); border-color:var(--navy); }
.hive-badge--ok{ background:var(--status-ok-bg); color:var(--status-ok); }
.hive-badge--warn{ background:var(--status-warn-bg); color:oklch(0.50 0.12 75); }
.hive-badge--critical{ background:var(--status-critical-bg); color:var(--status-critical); }
`;
if (typeof document !== "undefined" && !document.getElementById("hive-badge-css")) {
  const el = document.createElement("style");
  el.id = "hive-badge-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}
function Badge({
  children,
  variant = "neutral",
  className = "",
  ...rest
}) {
  const cls = ["hive-badge", `hive-badge--${variant}`, className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Button({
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
  const cls = ["hive-btn", `hive-btn--${variant}`, `hive-btn--${size}`, block ? "hive-btn--block" : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls
  }, rest), iconLeft, children ? /*#__PURE__*/React.createElement("span", null, children) : null, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Card({
  children,
  surface = "raised",
  bordered = false,
  pad = "none",
  title = null,
  action = null,
  className = "",
  ...rest
}) {
  const cls = ["hive-card", surface === "sunken" ? "hive-card--sunken" : "", surface === "inverse" ? "hive-card--inverse" : "", bordered ? "hive-card--bordered" : "", !title && pad === "md" ? "hive-card--pad" : "", !title && pad === "lg" ? "hive-card--pad-lg" : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls
  }, rest), title != null && /*#__PURE__*/React.createElement("div", {
    className: "hive-card__head"
  }, /*#__PURE__*/React.createElement("p", {
    className: "hive-card__title"
  }, title), action), title != null ? /*#__PURE__*/React.createElement("div", {
    className: "hive-card__body"
  }, children) : children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function IconButton({
  children,
  variant = "ghost",
  size = "md",
  label,
  className = "",
  ...rest
}) {
  const cls = ["hive-iconbtn", `hive-iconbtn--${variant}`, `hive-iconbtn--${size}`, className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("button", _extends({
    className: cls,
    "aria-label": label,
    title: label
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/StatusDot.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.hive-statusdot{ display:inline-flex; align-items:center; gap:8px; font-family:var(--font-mono);
  font-size:13px; letter-spacing:var(--tracking-label); text-transform:uppercase; color:var(--text); }
.hive-statusdot__mark{ width:10px; height:10px; flex:none; border-radius:var(--radius-none); background:var(--status-idle); }
.hive-statusdot--ok .hive-statusdot__mark{ background:var(--status-ok); }
.hive-statusdot--warn .hive-statusdot__mark{ background:var(--status-warn); }
.hive-statusdot--critical .hive-statusdot__mark{ background:var(--status-critical); }
.hive-statusdot--idle .hive-statusdot__mark{ background:var(--status-idle); }
.hive-statusdot--pulse .hive-statusdot__mark{ animation:hive-pulse 1.6s var(--ease-standard) infinite; }
@keyframes hive-pulse{ 0%,100%{ opacity:1 } 50%{ opacity:.3 } }
@media (prefers-reduced-motion: reduce){ .hive-statusdot--pulse .hive-statusdot__mark{ animation:none } }
`;
if (typeof document !== "undefined" && !document.getElementById("hive-statusdot-css")) {
  const el = document.createElement("style");
  el.id = "hive-statusdot-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}
function StatusDot({
  status = "idle",
  pulse = false,
  children,
  className = "",
  ...rest
}) {
  const cls = ["hive-statusdot", `hive-statusdot--${status}`, pulse ? "hive-statusdot--pulse" : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: "hive-statusdot__mark"
  }), children != null ? /*#__PURE__*/React.createElement("span", null, children) : null);
}
Object.assign(__ds_scope, { StatusDot });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/StatusDot.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Tag({
  children,
  tone = "accent",
  brackets = true,
  className = "",
  ...rest
}) {
  const cls = ["hive-tag", tone !== "accent" ? `hive-tag--${tone}` : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), brackets && /*#__PURE__*/React.createElement("span", {
    className: "hive-tag__br"
  }, "[\xA0"), children, brackets && /*#__PURE__*/React.createElement("span", {
    className: "hive-tag__br"
  }, "\xA0]"));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/data/MetricTile.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.hive-metric{ display:flex; flex-direction:column; gap:6px; padding:var(--space-5) var(--space-6);
  background:var(--surface); border:1px solid var(--border); border-radius:var(--radius-none); box-sizing:border-box; }
.hive-metric__label{ font-family:var(--font-mono); font-size:11px; letter-spacing:var(--tracking-label);
  text-transform:uppercase; color:var(--text-muted); }
.hive-metric__value{ font-family:var(--font-display); font-weight:var(--weight-semibold); font-size:40px;
  line-height:1; color:var(--text); letter-spacing:var(--tracking-display); display:flex; align-items:baseline; gap:6px; }
.hive-metric__unit{ font-size:16px; font-weight:var(--weight-regular); color:var(--text-muted); letter-spacing:0; }
.hive-metric__delta{ font-family:var(--font-mono); font-size:12px; display:inline-flex; align-items:center; gap:4px; }
.hive-metric__delta--up{ color:var(--status-ok); }
.hive-metric__delta--down{ color:var(--red); }
.hive-metric__delta--flat{ color:var(--text-faint); }
.hive-metric--inverse{ background:var(--surface-raised); border-color:var(--border); }
`;
if (typeof document !== "undefined" && !document.getElementById("hive-metric-css")) {
  const el = document.createElement("style");
  el.id = "hive-metric-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}
function MetricTile({
  label,
  value,
  unit,
  delta,
  deltaDir = "flat",
  className = "",
  ...rest
}) {
  const cls = ["hive-metric", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls
  }, rest), label && /*#__PURE__*/React.createElement("span", {
    className: "hive-metric__label"
  }, label), /*#__PURE__*/React.createElement("span", {
    className: "hive-metric__value"
  }, value, unit && /*#__PURE__*/React.createElement("span", {
    className: "hive-metric__unit"
  }, unit)), delta != null && /*#__PURE__*/React.createElement("span", {
    className: `hive-metric__delta hive-metric__delta--${deltaDir}`
  }, deltaDir === "up" ? "▲" : deltaDir === "down" ? "▼" : "■", " ", delta));
}
Object.assign(__ds_scope, { MetricTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/MetricTile.jsx", error: String((e && e.message) || e) }); }

// components/data/MonoLabel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.hive-monolabel{ font-family:var(--font-mono); font-size:12px; letter-spacing:var(--tracking-label);
  text-transform:uppercase; color:var(--text-muted); display:inline-flex; align-items:center; gap:8px; }
.hive-monolabel--accent{ color:var(--text-accent); }
.hive-monolabel--strong{ color:var(--text); }
.hive-monolabel__tick{ width:14px; height:4px; background:var(--red); flex:none; }
`;
if (typeof document !== "undefined" && !document.getElementById("hive-monolabel-css")) {
  const el = document.createElement("style");
  el.id = "hive-monolabel-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}

/** Uppercase mono micro-label, optionally led by a red tick marker. */
function MonoLabel({
  children,
  tone = "muted",
  tick = false,
  className = "",
  ...rest
}) {
  const cls = ["hive-monolabel", tone !== "muted" ? `hive-monolabel--${tone}` : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), tick && /*#__PURE__*/React.createElement("span", {
    className: "hive-monolabel__tick"
  }), children);
}
Object.assign(__ds_scope, { MonoLabel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/MonoLabel.jsx", error: String((e && e.message) || e) }); }

// components/data/ProgressBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.hive-progress{ display:flex; flex-direction:column; gap:6px; font-family:var(--font-mono); }
.hive-progress__top{ display:flex; justify-content:space-between; align-items:baseline; }
.hive-progress__label{ font-size:11px; letter-spacing:var(--tracking-label); text-transform:uppercase; color:var(--text-muted); }
.hive-progress__val{ font-size:12px; color:var(--text); }
.hive-progress__track{ height:6px; background:var(--surface-sunken); border-radius:var(--radius-none); overflow:hidden; }
.hive-progress__fill{ height:100%; background:var(--navy); transition:width var(--dur-slow) var(--ease-out); }
.hive-progress--ok .hive-progress__fill{ background:var(--status-ok); }
.hive-progress--warn .hive-progress__fill{ background:var(--status-warn); }
.hive-progress--critical .hive-progress__fill{ background:var(--status-critical); }
@media (prefers-reduced-motion: reduce){ .hive-progress__fill{ transition:none } }
`;
if (typeof document !== "undefined" && !document.getElementById("hive-progress-css")) {
  const el = document.createElement("style");
  el.id = "hive-progress-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}
function ProgressBar({
  value = 0,
  max = 100,
  label,
  showValue = true,
  tone = "default",
  className = "",
  ...rest
}) {
  const pct = Math.max(0, Math.min(100, value / max * 100));
  const cls = ["hive-progress", tone !== "default" ? `hive-progress--${tone}` : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls
  }, rest), (label || showValue) && /*#__PURE__*/React.createElement("div", {
    className: "hive-progress__top"
  }, label && /*#__PURE__*/React.createElement("span", {
    className: "hive-progress__label"
  }, label), showValue && /*#__PURE__*/React.createElement("span", {
    className: "hive-progress__val"
  }, Math.round(pct), "%")), /*#__PURE__*/React.createElement("div", {
    className: "hive-progress__track",
    role: "progressbar",
    "aria-valuenow": value,
    "aria-valuemax": max
  }, /*#__PURE__*/React.createElement("div", {
    className: "hive-progress__fill",
    style: {
      width: pct + "%"
    }
  })));
}
Object.assign(__ds_scope, { ProgressBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/ProgressBar.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Dialog({
  open = true,
  onClose,
  title,
  accent = false,
  children,
  footer,
  className = "",
  ...rest
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "hive-dialog__scrim",
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", _extends({
    className: ["hive-dialog", accent ? "hive-dialog--accent" : "", className].filter(Boolean).join(" "),
    role: "dialog",
    "aria-modal": "true",
    onClick: e => e.stopPropagation()
  }, rest), title != null && /*#__PURE__*/React.createElement("div", {
    className: "hive-dialog__head"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "hive-dialog__title"
  }, title), onClose && /*#__PURE__*/React.createElement("button", {
    className: "hive-dialog__close",
    "aria-label": "Close",
    onClick: onClose
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "hive-dialog__body"
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    className: "hive-dialog__foot"
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS = `
.hive-toast{ display:flex; align-items:flex-start; gap:12px; background:var(--navy); color:var(--white-ice);
  border-radius:var(--radius-none); padding:14px 16px; min-width:300px; max-width:420px; box-sizing:border-box;
  border-left:3px solid var(--white-ice); font-family:var(--font-body);
  animation:hive-toast-in var(--dur-base) var(--ease-out); }
.hive-toast--ok{ border-left-color:var(--status-ok); }
.hive-toast--warn{ border-left-color:var(--status-warn); }
.hive-toast--critical{ border-left-color:var(--red); }
.hive-toast__body{ display:flex; flex-direction:column; gap:2px; flex:1; }
.hive-toast__title{ font-family:var(--font-mono); font-size:11px; letter-spacing:var(--tracking-label);
  text-transform:uppercase; color:var(--text-faint); }
.hive-toast__msg{ font-size:14px; line-height:1.3; }
.hive-toast__close{ appearance:none; background:none; border:none; color:var(--text-faint); cursor:pointer;
  font-family:var(--font-mono); font-size:14px; line-height:1; padding:2px; }
.hive-toast__close:hover{ color:var(--white-ice); }
@keyframes hive-toast-in{ from{ opacity:0; transform:translateY(8px) } to{ opacity:1; transform:none } }
@media (prefers-reduced-motion: reduce){ .hive-toast{ animation:none } }
`;
if (typeof document !== "undefined" && !document.getElementById("hive-toast-css")) {
  const el = document.createElement("style");
  el.id = "hive-toast-css";
  el.textContent = CSS;
  document.head.appendChild(el);
}
function Toast({
  status = "default",
  title,
  children,
  onClose,
  className = "",
  ...rest
}) {
  const cls = ["hive-toast", status !== "default" ? `hive-toast--${status}` : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls,
    role: "status"
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "hive-toast__body"
  }, title && /*#__PURE__*/React.createElement("span", {
    className: "hive-toast__title"
  }, title), /*#__PURE__*/React.createElement("span", {
    className: "hive-toast__msg"
  }, children)), onClose && /*#__PURE__*/React.createElement("button", {
    className: "hive-toast__close",
    "aria-label": "Dismiss",
    onClick: onClose
  }, "\u2715"));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Checkbox({
  label,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: ["hive-check", className].filter(Boolean).join(" ")
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox"
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "hive-check__box"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 8.5l3.5 3.5L13 4"
  }))), label != null && /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Input({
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
  const cls = ["hive-input", mono ? "hive-input--mono" : "", error ? "hive-input--invalid" : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", {
    className: "hive-field"
  }, label && /*#__PURE__*/React.createElement("label", {
    className: "hive-field__label",
    htmlFor: fid
  }, label, required && /*#__PURE__*/React.createElement("span", {
    className: "hive-field__req"
  }, "\xA0*")), /*#__PURE__*/React.createElement("input", _extends({
    id: fid,
    className: cls,
    "aria-invalid": !!error
  }, rest)), (error || hint) && /*#__PURE__*/React.createElement("span", {
    className: "hive-field__hint" + (error ? " hive-field__hint--error" : "")
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Select({
  options = [],
  placeholder,
  className = "",
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: "hive-select-wrap"
  }, /*#__PURE__*/React.createElement("select", _extends({
    className: ["hive-select", className].filter(Boolean).join(" ")
  }, rest), placeholder && /*#__PURE__*/React.createElement("option", {
    value: ""
  }, placeholder), options.map(o => {
    const value = typeof o === "string" ? o : o.value;
    const labelText = typeof o === "string" ? o : o.label;
    return /*#__PURE__*/React.createElement("option", {
      key: value,
      value: value
    }, labelText);
  }), children), /*#__PURE__*/React.createElement("span", {
    className: "hive-select-wrap__chev"
  }));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Switch({
  label,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: ["hive-switch", className].filter(Boolean).join(" ")
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    role: "switch"
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "hive-switch__track"
  }, /*#__PURE__*/React.createElement("span", {
    className: "hive-switch__thumb"
  })), label != null && /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Tabs({
  items = [],
  value,
  onChange,
  className = "",
  ...rest
}) {
  const active = value != null ? value : items[0] && items[0].id;
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ["hive-tabs", className].filter(Boolean).join(" "),
    role: "tablist"
  }, rest), items.map(it => /*#__PURE__*/React.createElement("button", {
    key: it.id,
    role: "tab",
    "aria-selected": it.id === active,
    className: "hive-tab",
    onClick: () => onChange && onChange(it.id)
  }, it.label, it.count != null && /*#__PURE__*/React.createElement("span", {
    className: "hive-tab__count"
  }, it.count))));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// slides/deck-stage.js
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)
/* BEGIN USAGE */
/**
 * <deck-stage> — reusable web component for HTML decks.
 *
 * Handles:
 *  (a) speaker notes — reads <script type="application/json" id="speaker-notes">
 *      and posts {slideIndexChanged: N} to the parent window on nav.
 *  (b) keyboard navigation — ←/→, PgUp/PgDn, Space, Home/End, number keys.
 *      On touch devices, tapping the left/right half of the stage goes
 *      prev/next — taps on links, buttons and other interactive slide
 *      content are left alone.
 *  (c) press R to reset to slide 0 (with a tasteful keyboard hint).
 *  (d) bottom-center overlay showing slide count + hints, fades out on idle.
 *  (e) auto-scaling — inner canvas is a fixed design size (default 1920×1080)
 *      scaled with `transform: scale()` to fit the viewport, letterboxed.
 *      Set the `noscale` attribute to render at authored size (1:1) — the
 *      PPTX exporter sets this so its DOM capture sees unscaled geometry.
 *  (f) print — `@media print` lays every slide out as its own page at the
 *      design size, so the browser's Print → Save as PDF produces a clean
 *      one-page-per-slide PDF with no extra setup.
 *  (g) thumbnail rail — resizable left-hand column of per-slide thumbnails
 *      (static clones). Click to navigate; ↑/↓ with a thumbnail focused to
 *      step between slides; drag to reorder; right-click for
 *      Skip / Move up / Move down / Duplicate / Delete (Delete opens a
 *      Cancel/Delete confirm dialog). Drag the rail's right edge to resize;
 *      width persists to
 *      localStorage. Skipped slides carry `data-deck-skip`, are dimmed in
 *      the rail, omitted from prev/next navigation, and hidden at print.
 *      The rail is suppressed in presenting mode, in the host's Preview
 *      mode (ViewerMode='none'), on `noscale`, on narrow viewports
 *      (≤640px), and via the `no-rail` attribute. Rail mutations dispatch
 *      a `deckchange`
 *      CustomEvent on the element: detail = {action, from, to, slide}.
 *
 * Slides are HIDDEN, not unmounted. Non-active slides stay in the DOM with
 * `visibility: hidden` + `opacity: 0`, so their state (videos, iframes,
 * form inputs, React trees) is preserved across navigation.
 *
 * Lifecycle event — the component dispatches a `slidechange` CustomEvent on
 * itself whenever the active slide changes (including the initial mount).
 * The event bubbles and composes out of shadow DOM, so you can listen on
 * the <deck-stage> element or on document:
 *
 *   document.querySelector('deck-stage').addEventListener('slidechange', (e) => {
 *     e.detail.index         // new 0-based index
 *     e.detail.previousIndex // previous index, or -1 on init
 *     e.detail.total         // total slide count
 *     e.detail.slide         // the new active slide element
 *     e.detail.previousSlide // the prior slide element, or null on init
 *     e.detail.reason        // 'init' | 'keyboard' | 'click' | 'tap' | 'api'
 *   });
 *
 * Persistence: none at the deck level. The host app keeps the current slide
 * in its own URL (?slide=) and re-delivers it via location.hash on load, so a
 * bare load with no hash always starts at slide 1.
 *
 * Usage:
 *   <style>deck-stage:not(:defined){visibility:hidden}</style>
 *   <deck-stage width="1920" height="1080">
 *     <section data-label="Title">...</section>
 *     <section data-label="Agenda">...</section>
 *   </deck-stage>
 *   <script src="deck-stage.js"></script>
 *
 * The :not(:defined) rule prevents a flash of the first slide at its
 * authored styles before this script runs and attaches the shadow root.
 *
 * Slides are the direct element children of <deck-stage>. Each slide is
 * automatically tagged with:
 *   - data-screen-label="NN Label"   (1-indexed, for comment flow)
 *   - data-om-validate="no_overflowing_text,no_overlapping_text,slide_sized_text"
 *
 * Speaker notes stay in sync because the component posts {slideIndexChanged: N}
 * to the parent — just include the #speaker-notes script tag if asked for notes.
 *
 * Authoring guidance:
 *   - Write slide bodies as static HTML inside <deck-stage>, with sizing via
 *     CSS custom properties in a <style> block rather than JS constants.
 *     Static slide markup is what lets the user click a heading in edit mode
 *     and retype it directly; a slide rendered through <script type="text/babel">,
 *     React, or a loop over a JS array has to round-trip every tweak through a
 *     chat message instead. Reach for script-generated slides only when the
 *     content genuinely needs interactive behaviour static HTML can't express.
 *   - Do NOT set position/inset/width/height on the slide <section> elements —
 *     the component absolutely positions every slotted child for you.
 *   - Entrance animations: make the visible end-state the base style and
 *     animate *from* hidden, so print and reduced-motion show content.
 *     Gate the animation on [data-deck-active] and the motion query, e.g.
 *     `@media (prefers-reduced-motion:no-preference){ [data-deck-active] .x{animation:fade-in .5s both} }`.
 *     Avoid infinite decorative loops on slide content.
 */
/* END USAGE */

(() => {
  const DESIGN_W_DEFAULT = 1920;
  const DESIGN_H_DEFAULT = 1080;
  const OVERLAY_HIDE_MS = 1800;
  const VALIDATE_ATTR = 'no_overflowing_text,no_overlapping_text,slide_sized_text';
  const FINE_POINTER_MQ = matchMedia('(hover: hover) and (pointer: fine)');
  const NARROW_MQ = matchMedia('(max-width: 640px)');
  // Slide-authored controls that should keep a tap instead of it navigating.
  const INTERACTIVE_SEL = 'a[href], button, input, select, textarea, summary, label, video[controls], audio[controls], [role="button"], [onclick], [tabindex]:not([tabindex^="-"]), [contenteditable]:not([contenteditable="false" i])';
  const pad2 = n => String(n).padStart(2, '0');

  // Label precedence: data-label → data-screen-label (number stripped) → first heading → "Slide".
  const getSlideLabel = el => {
    const explicit = el.getAttribute('data-label');
    if (explicit) return explicit;
    const existing = el.getAttribute('data-screen-label');
    if (existing) return existing.replace(/^\s*\d+\s*/, '').trim() || existing;
    const h = el.querySelector('h1, h2, h3, [data-title]');
    const t = h && (h.textContent || '').trim().slice(0, 40);
    if (t) return t;
    return 'Slide';
  };
  const stylesheet = `
    :host {
      position: fixed;
      inset: 0;
      display: block;
      background: #000;
      color: #fff;
      font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Helvetica, Arial, sans-serif;
      overflow: hidden;
      -webkit-tap-highlight-color: transparent;
    }
    /* connectedCallback holds this until document.fonts.ready (capped 2s) so
     * the first visible paint has the deck's real typography + final rail
     * layout. opacity (not visibility) so the active slide can't un-hide
     * itself via the ::slotted([data-deck-active]) visibility:visible rule.
     * Only the stage/rail hide — the black :host background stays, so the
     * iframe doesn't flash the page's default white. */
    :host([data-fonts-pending]) .stage,
    :host([data-fonts-pending]) .rail { opacity: 0; pointer-events: none; }

    .stage {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .canvas {
      position: relative;
      transform-origin: center center;
      flex-shrink: 0;
      background: #fff;
      will-change: transform;
    }

    /* Slides live in light DOM (via <slot>) so authored CSS still applies.
       We absolutely position each slotted child to stack them. */
    ::slotted(*) {
      position: absolute !important;
      inset: 0 !important;
      width: 100% !important;
      height: 100% !important;
      box-sizing: border-box !important;
      overflow: hidden;
      opacity: 0;
      pointer-events: none;
      visibility: hidden;
    }
    ::slotted([data-deck-active]) {
      opacity: 1;
      pointer-events: auto;
      visibility: visible;
    }

    .overlay {
      position: fixed;
      left: 50%;
      bottom: 22px;
      transform: translate(-50%, 6px) scale(0.92);
      filter: blur(6px);
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 4px;
      background: #000;
      color: #fff;
      border-radius: 999px;
      font-size: 12px;
      font-feature-settings: "tnum" 1;
      letter-spacing: 0.01em;
      opacity: 0;
      pointer-events: none;
      transition: opacity 260ms ease, transform 260ms cubic-bezier(.2,.8,.2,1), filter 260ms ease;
      transform-origin: center bottom;
      z-index: 2147483000;
      user-select: none;
    }
    .overlay[data-visible] {
      opacity: 1;
      pointer-events: auto;
      transform: translate(-50%, 0) scale(1);
      filter: blur(0);
    }

    .btn {
      appearance: none;
      -webkit-appearance: none;
      background: transparent;
      border: 0;
      margin: 0;
      padding: 0;
      color: inherit;
      font: inherit;
      cursor: default;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 28px;
      min-width: 28px;
      border-radius: 999px;
      color: rgba(255,255,255,0.72);
      transition: background 140ms ease, color 140ms ease;
      -webkit-tap-highlight-color: transparent;
    }
    .btn:hover { background: rgba(255,255,255,0.12); color: #fff; }
    .btn:active { background: rgba(255,255,255,0.18); }
    .btn:focus { outline: none; }
    .btn:focus-visible { outline: none; }
    .btn::-moz-focus-inner { border: 0; }
    .btn svg { width: 14px; height: 14px; display: block; }
    .btn.reset {
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 0.02em;
      padding: 0 10px 0 12px;
      gap: 6px;
      color: rgba(255,255,255,0.72);
    }
    .btn.reset .kbd {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 16px;
      height: 16px;
      padding: 0 4px;
      font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
      font-size: 10px;
      line-height: 1;
      color: rgba(255,255,255,0.88);
      background: rgba(255,255,255,0.12);
      border-radius: 4px;
    }

    .count {
      font-variant-numeric: tabular-nums;
      color: #fff;
      font-weight: 500;
      padding: 0 8px;
      min-width: 42px;
      text-align: center;
      font-size: 12px;
    }
    .count .sep { color: rgba(255,255,255,0.45); margin: 0 3px; font-weight: 400; }
    .count .total { color: rgba(255,255,255,0.55); }

    .divider {
      width: 1px;
      height: 14px;
      background: rgba(255,255,255,0.18);
      margin: 0 2px;
    }

    /* ── Thumbnail rail ──────────────────────────────────────────────────
       Fixed column on the left; each thumbnail is a static deep-clone of
       the light-DOM slide scaled into a 16:9 (or design-aspect) frame. The
       stage re-fits around it (see _fit); hidden during present / noscale
       / print so capture geometry and fullscreen output are unchanged. */
    .rail {
      position: fixed;
      left: 0;
      top: 0;
      bottom: 0;
      width: var(--deck-rail-w, 188px);
      background: #141414;
      border-right: 1px solid rgba(255,255,255,0.08);
      overflow-y: auto;
      overflow-x: hidden;
      padding: 12px 10px;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: 12px;
      z-index: 2147482500;
      scrollbar-width: thin;
      scrollbar-color: rgba(255,255,255,0.18) transparent;
    }
    .rail::-webkit-scrollbar { width: 8px; }
    .rail::-webkit-scrollbar-track { background: transparent; margin: 2px; }
    .rail::-webkit-scrollbar-thumb {
      background: rgba(255,255,255,0.18);
      border-radius: 4px;
      border: 2px solid transparent;
      background-clip: content-box;
    }
    .rail::-webkit-scrollbar-thumb:hover {
      background: rgba(255,255,255,0.28);
      border: 2px solid transparent;
      background-clip: content-box;
    }
    :host([no-rail]) .rail,
    :host([noscale]) .rail { display: none; }
    .rail[data-presenting] { display: none; }
    @media (max-width: 640px) {
      .rail, .rail-resize { display: none; }
    }
    /* User-driven show/hide (the TweaksPanel toggle) slides instead of
       popping. Transitions are gated on :host([data-rail-anim]) — set only
       for the 200ms around the toggle — so window-resize and rail-width
       drag (which also call _fit) don't lag behind the cursor. */
    .rail[data-user-hidden] { transform: translateX(-100%); }
    :host([data-rail-anim]) .rail { transition: transform 200ms cubic-bezier(.3,.7,.4,1); }
    :host([data-rail-anim]) .stage { transition: left 200ms cubic-bezier(.3,.7,.4,1); }
    :host([data-rail-anim]) .canvas { transition: transform 200ms cubic-bezier(.3,.7,.4,1); }
    /* transition shorthand replaces rather than merges — repeat the base
       .overlay opacity/transform/filter transitions so visibility changes
       during the 200ms toggle window still fade instead of popping. */
    :host([data-rail-anim]) .overlay {
      transition: margin-left 200ms cubic-bezier(.3,.7,.4,1),
                  opacity 260ms ease,
                  transform 260ms cubic-bezier(.2,.8,.2,1),
                  filter 260ms ease;
    }

    .thumb {
      position: relative;
      display: flex;
      align-items: flex-start;
      gap: 8px;
      cursor: pointer;
      user-select: none;
    }
    .thumb .num {
      width: 16px;
      flex-shrink: 0;
      font-size: 11px;
      font-weight: 500;
      text-align: right;
      color: rgba(255,255,255,0.55);
      padding-top: 2px;
      font-variant-numeric: tabular-nums;
    }
    .thumb .frame {
      position: relative;
      flex: 1;
      min-width: 0;
      aspect-ratio: var(--deck-aspect);
      background: #fff;
      border-radius: 4px;
      outline: 2px solid transparent;
      outline-offset: 0;
      overflow: hidden;
      transition: outline-color 120ms ease;
    }
    .thumb:hover .frame { outline-color: rgba(255,255,255,0.25); }
    .thumb { outline: none; }
    .thumb:focus-visible .frame { outline-color: rgba(255,255,255,0.5); }
    .thumb[data-current] .num { color: #fff; }
    .thumb[data-current] .frame { outline-color: #D97757; }
    .thumb[data-dragging] { opacity: 0.35; }
    .thumb::before {
      content: '';
      position: absolute;
      left: 24px;
      right: 0;
      height: 3px;
      border-radius: 2px;
      background: #D97757;
      opacity: 0;
      pointer-events: none;
    }
    .thumb[data-drop="before"]::before { top: -8px; opacity: 1; }
    .thumb[data-drop="after"]::before { bottom: -8px; opacity: 1; }
    .thumb[data-skip] .frame { opacity: 0.35; }
    .thumb[data-skip] .frame::after {
      content: 'Skipped';
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(0,0,0,0.45);
      color: #fff;
      font-size: 10px;
      font-weight: 500;
      letter-spacing: 0.04em;
    }

    .ctxmenu {
      position: fixed;
      min-width: 150px;
      padding: 4px;
      background: #242424;
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 7px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.45);
      z-index: 2147483100;
      display: none;
      font-size: 12px;
    }
    .ctxmenu[data-open] { display: block; }
    .ctxmenu button {
      display: block;
      width: 100%;
      appearance: none;
      border: 0;
      background: transparent;
      color: #e8e8e8;
      font: inherit;
      text-align: left;
      padding: 6px 10px;
      border-radius: 4px;
      cursor: pointer;
    }
    .ctxmenu button:hover:not(:disabled) { background: rgba(255,255,255,0.08); }
    .ctxmenu button:disabled { opacity: 0.35; cursor: default; }
    .ctxmenu hr {
      border: 0;
      border-top: 1px solid rgba(255,255,255,0.1);
      margin: 4px 2px;
    }

    .rail-resize {
      position: fixed;
      left: calc(var(--deck-rail-w, 188px) - 3px);
      top: 0;
      bottom: 0;
      width: 6px;
      cursor: col-resize;
      z-index: 2147482600;
      touch-action: none;
    }
    .rail-resize:hover,
    .rail-resize[data-dragging] { background: rgba(255,255,255,0.12); }
    :host([no-rail]) .rail-resize,
    :host([noscale]) .rail-resize,
    .rail[data-presenting] + .rail-resize,
    .rail[data-user-hidden] + .rail-resize { display: none; }

    /* Delete-confirm popup — matches the SPA's ConfirmDialog layout
       (title + message body, depressed footer with Cancel / Delete). */
    .confirm-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.45);
      z-index: 2147483200;
      display: none;
      align-items: center;
      justify-content: center;
    }
    .confirm-backdrop[data-open] { display: flex; }
    .confirm {
      width: 320px;
      max-width: calc(100vw - 32px);
      background: #2a2a2a;
      color: #e8e8e8;
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 12px;
      box-shadow: 0 12px 32px rgba(0,0,0,0.5);
      overflow: hidden;
      font-family: inherit;
      animation: deck-confirm-in 0.18s ease;
    }
    @keyframes deck-confirm-in {
      from { opacity: 0; transform: scale(0.96); }
      to { opacity: 1; transform: scale(1); }
    }
    .confirm .body { padding: 20px 20px 16px; }
    .confirm .title { font-size: 14px; font-weight: 600; margin-bottom: 4px; }
    .confirm .msg { font-size: 13px; line-height: 1.5; color: rgba(255,255,255,0.65); }
    .confirm .footer {
      padding: 14px 20px;
      background: #1f1f1f;
      border-top: 1px solid rgba(255,255,255,0.08);
      display: flex;
      justify-content: flex-end;
      gap: 8px;
    }
    .confirm button {
      appearance: none;
      font: inherit;
      font-size: 13px;
      font-weight: 500;
      padding: 8px 16px;
      border-radius: 8px;
      cursor: pointer;
    }
    .confirm .cancel {
      background: transparent;
      border: 0;
      color: rgba(255,255,255,0.8);
    }
    .confirm .cancel:hover { background: rgba(255,255,255,0.08); }
    .confirm .danger {
      background: #c96442;
      border: 1px solid rgba(0,0,0,0.15);
      color: #fff;
      box-shadow: 0 1px 3px rgba(166,50,68,0.3), 0 2px 6px rgba(166,50,68,0.18);
    }
    .confirm .danger:hover { background: #b5563a; }

    /* ── Print: one page per slide, no chrome ────────────────────────────
       The screen layout stacks every slide at inset:0 inside a scaled
       canvas; for print we want them in document flow at the authored
       design size so the browser paginates one slide per sheet. The
       @page size is set from the width/height attributes via the inline
       <style id="deck-stage-print-page"> that connectedCallback injects
       into <head> (the @page at-rule has no effect inside shadow DOM). */
    @media print {
      :host {
        position: static;
        inset: auto;
        background: none;
        overflow: visible;
        color: inherit;
      }
      .stage { position: static; display: block; }
      .canvas {
        transform: none !important;
        width: auto !important;
        height: auto !important;
        background: none;
        will-change: auto;
      }
      ::slotted(*) {
        position: relative !important;
        inset: auto !important;
        width: var(--deck-design-w) !important;
        height: var(--deck-design-h) !important;
        box-sizing: border-box !important;
        opacity: 1 !important;
        visibility: visible !important;
        pointer-events: auto;
        break-after: page;
        page-break-after: always;
        break-inside: avoid;
        overflow: hidden;
      }
      /* :last-child alone isn't enough once data-deck-skip hides the
         trailing slide(s) — the last *visible* slide still carries
         break-after:page and prints a blank sheet. _markLastVisible()
         maintains data-deck-last-visible on the last non-skipped slide. */
      ::slotted(*:last-child),
      ::slotted([data-deck-last-visible]) {
        break-after: auto;
        page-break-after: auto;
      }
      ::slotted([data-deck-skip]) { display: none !important; }
      .overlay, .rail, .rail-resize, .ctxmenu, .confirm-backdrop { display: none !important; }
    }
  `;
  class DeckStage extends HTMLElement {
    static get observedAttributes() {
      return ['width', 'height', 'noscale', 'no-rail'];
    }
    constructor() {
      super();
      this._root = this.attachShadow({
        mode: 'open'
      });
      this._index = 0;
      this._slides = [];
      this._notes = [];
      this._hideTimer = null;
      this._mouseIdleTimer = null;
      this._menuIndex = -1;
      this._onKey = this._onKey.bind(this);
      this._onResize = this._onResize.bind(this);
      this._onSlotChange = this._onSlotChange.bind(this);
      this._onMouseMove = this._onMouseMove.bind(this);
      this._onTap = this._onTap.bind(this);
      this._onMessage = this._onMessage.bind(this);
      // Capture-phase close so a click anywhere dismisses the menu, but
      // ignore clicks that land inside the menu itself — otherwise the
      // capture handler runs before the menu's own (bubble) handler and
      // clears _menuIndex out from under it.
      this._onDocClick = e => {
        if (this._menu && e.composedPath && e.composedPath().includes(this._menu)) return;
        this._closeMenu();
      };
    }
    get designWidth() {
      return parseInt(this.getAttribute('width'), 10) || DESIGN_W_DEFAULT;
    }
    get designHeight() {
      return parseInt(this.getAttribute('height'), 10) || DESIGN_H_DEFAULT;
    }
    connectedCallback() {
      // Presenter-view popup loads deckUrl?_snthumb=...#N for its prev/cur/
      // next thumbnails — the rail has no business rendering inside those
      // (wrong scale, and it offsets the stage so the thumb shows a gutter).
      if (/[?&]_snthumb=/.test(location.search)) this.setAttribute('no-rail', '');
      this._render();
      this._loadNotes();
      this._syncPrintPageRule();
      window.addEventListener('keydown', this._onKey);
      window.addEventListener('resize', this._onResize);
      window.addEventListener('mousemove', this._onMouseMove, {
        passive: true
      });
      window.addEventListener('message', this._onMessage);
      window.addEventListener('click', this._onDocClick, true);
      this.addEventListener('click', this._onTap);
      // Print lays every slide out as its own page, so [data-deck-active]-
      // gated entrance styles need the attribute on every slide (not just
      // the current one) or their content prints at the hidden base style.
      // The transient freeze style lands BEFORE the attributes so any
      // attribute-keyed transition fires at 0s (changing transition-
      // duration after a transition has started doesn't affect it).
      this._onBeforePrint = () => {
        if (this._freezeStyle) this._freezeStyle.remove();
        this._freezeStyle = document.createElement('style');
        this._freezeStyle.textContent = '*,*::before,*::after{transition-duration:0s !important}';
        document.head.appendChild(this._freezeStyle);
        this._slides.forEach(s => s.setAttribute('data-deck-active', ''));
      };
      this._onAfterPrint = () => {
        this._applyIndex({
          showOverlay: false,
          broadcast: false
        });
        if (this._freezeStyle) {
          this._freezeStyle.remove();
          this._freezeStyle = null;
        }
      };
      window.addEventListener('beforeprint', this._onBeforePrint);
      window.addEventListener('afterprint', this._onAfterPrint);
      // Initial collection + layout happens via slotchange, which fires on mount.
      this._enableRail();
      // Hold the stage hidden until webfonts are ready so the first visible
      // paint has the deck's real typography — the :not(:defined) guard in
      // the page HTML only covers custom-element upgrade, not font load.
      // Capped so a 404'd font URL can't blank the deck indefinitely.
      this.setAttribute('data-fonts-pending', '');
      const reveal = () => this.removeAttribute('data-fonts-pending');
      // rAF first: fonts.ready is a pre-resolved promise until layout has
      // resolved the slotted text's font-family and pushed a FontFace into
      // 'loading'. Reading it here in connectedCallback (parse-time) would
      // settle the race in a microtask before any font fetch starts.
      requestAnimationFrame(() => {
        Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(r => setTimeout(r, 2000))]).then(reveal, reveal);
      });
    }
    _enableRail() {
      // Idempotent — older host builds still post __omelette_rail_enabled.
      // no-rail guard keeps the observers/stylesheet walk off the cheap path
      // for presenter-popup thumbnail iframes (up to 9 per view).
      if (this._railEnabled || this.hasAttribute('no-rail')) return;
      this._railEnabled = true;
      // Per-viewer preference — restored alongside rail width. Default on;
      // only a stored '0' (from the TweaksPanel toggle) hides it.
      this._railVisible = true;
      try {
        if (localStorage.getItem('deck-stage.railVisible') === '0') this._railVisible = false;
      } catch (e) {}
      // Live thumbnail updates: watch the light-DOM slides for content
      // edits and re-clone just the affected thumb(s), debounced. Ignore
      // the data-deck-* / data-screen-label / data-om-validate attributes
      // this component itself writes so nav and skip don't trigger
      // spurious refreshes.
      const OWN_ATTRS = /^data-(deck-|screen-label$|om-validate$)/;
      this._liveDirty = new Set();
      this._liveObserver = new MutationObserver(records => {
        for (const r of records) {
          if (r.type === 'attributes' && OWN_ATTRS.test(r.attributeName || '')) continue;
          let n = r.target;
          while (n && n.parentElement !== this) n = n.parentElement;
          if (n && this._slideSet && this._slideSet.has(n)) this._liveDirty.add(n);
        }
        if (this._liveDirty.size && !this._liveTimer) {
          this._liveTimer = setTimeout(() => {
            this._liveTimer = null;
            this._liveDirty.forEach(s => this._refreshThumb(s));
            this._liveDirty.clear();
          }, 200);
        }
      });
      this._liveObserver.observe(this, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true
      });
      // Lazy thumbnail materialization — clone the slide only when its
      // frame scrolls into (or near) the rail viewport. rootMargin gives
      // ~4 thumbs of pre-load so fast scrolling doesn't flash blanks.
      this._railObserver = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting && e.target.__deckThumb) {
            this._materialize(e.target.__deckThumb);
          }
        });
      }, {
        root: this._rail,
        rootMargin: '400px 0px'
      });
      // Tweaks typically change CSS vars / attrs OUTSIDE <deck-stage>
      // (on <html>, <body>, a wrapper div, or a <style> tag), which
      // _liveObserver can't see. Re-snapshot author CSS (constructable
      // sheet is shared by reference, so one replaceSync updates every
      // thumb shadow root) and re-sync each thumb host's attrs + custom
      // properties. In-slide DOM mutations are _liveObserver's job.
      // Debounced so slider drags don't thrash.
      this._onTweakChange = () => {
        clearTimeout(this._tweakTimer);
        this._tweakTimer = setTimeout(() => {
          this._snapshotAuthorCss();
          // One getComputedStyle for the whole batch — each
          // getPropertyValue read below reuses the same computed style
          // as long as nothing invalidates layout between thumbs.
          const cs = getComputedStyle(this);
          (this._thumbs || []).forEach(t => {
            if (t.host) this._syncThumbHostAttrs(t.host, cs);
          });
        }, 120);
      };
      window.addEventListener('tweakchange', this._onTweakChange);
      this._snapshotAuthorCss();
      // Build the rail now that it's enabled — slotchange already fired,
      // so _renderRail's early-return skipped the initial build.
      this._syncRailHidden();
      this._renderRail();
      this._fit();
    }

    /** Snapshot document stylesheets into a constructable sheet that each
     *  thumbnail's nested shadow root adopts — so author CSS styles the
     *  cloned slide content without touching this component's chrome.
     *  Cross-origin sheets throw on .cssRules — skip them. Re-callable:
     *  the existing constructable sheet is reused via replaceSync so every
     *  already-adopted shadow root picks up the fresh CSS without re-adopt. */
    _snapshotAuthorCss() {
      // :root in an adopted sheet inside a shadow root matches nothing
      // (only the document root qualifies), so author rules like
      // `:root[data-voice="modern"] .serif` never reach the clones.
      // Rewrite :root → :host and mirror <html>'s data-*/class/lang onto
      // each thumb host (see _syncThumbHostAttrs) so the same selectors
      // match inside the thumbnail's shadow tree.
      const authorCss = Array.from(document.styleSheets).map(sh => {
        try {
          return Array.from(sh.cssRules).map(r => r.cssText).join('\n');
        } catch (e) {
          return '';
        }
      }).join('\n')
      // The shadow host is featureless outside the functional :host(...)
      // form, so any compound on :root — [attr], .class, #id, :pseudo —
      // must become :host(<compound>) not :host<compound>. Same for the
      // html type selector (Tailwind class-strategy dark mode emits
      // html.dark; Pico uses html[data-theme]), which has nothing to
      // match inside the thumb's shadow tree.
      .replace(/:root((?:\[[^\]]*\]|[.#][-\w]+|:[-\w]+(?:\([^)]*\))?)+)/g, ':host($1)').replace(/:root\b/g, ':host').replace(/(^|[\s,>~+(}])html((?:\[[^\]]*\]|[.#][-\w]+|:[-\w]+(?:\([^)]*\))?)+)(?![-\w])/g, '$1:host($2)').replace(/(^|[\s,>~+(}])html(?![-\w])/g, '$1:host');
      // Every custom property the author references. _syncThumbHostAttrs
      // mirrors each one's *computed* value at <deck-stage> onto the
      // thumb host so the live value wins over the :host default above
      // regardless of which ancestor the tweak wrote to (<html>, <body>,
      // a wrapper div, or the deck-stage element itself all inherit
      // down to getComputedStyle(this)).
      this._authorVars = new Set(authorCss.match(/--[\w-]+/g) || []);
      try {
        if (!this._adoptedSheet) this._adoptedSheet = new CSSStyleSheet();
        this._adoptedSheet.replaceSync(authorCss);
      } catch (e) {
        this._adoptedSheet = null;
        this._authorCss = authorCss;
      }
    }
    _syncThumbHostAttrs(host, cs) {
      const de = document.documentElement;
      // setAttribute overwrites but can't delete — an attr removed from
      // <html> (toggleAttribute off, classList emptied) would linger on
      // the host and :host([data-*]) / :host(.foo) rules would keep
      // matching. Remove stale mirrored attrs first; iterate backward
      // because removeAttribute mutates the live NamedNodeMap.
      for (let i = host.attributes.length - 1; i >= 0; i--) {
        const n = host.attributes[i].name;
        if ((n.startsWith('data-') || n === 'class' || n === 'lang') && !de.hasAttribute(n)) {
          host.removeAttribute(n);
        }
      }
      for (const a of de.attributes) {
        if (a.name.startsWith('data-') || a.name === 'class' || a.name === 'lang') {
          host.setAttribute(a.name, a.value);
        }
      }
      // The :root→:host rewrite in _snapshotAuthorCss pins each custom
      // property to its stylesheet default on the thumb host, shadowing
      // the live value that would otherwise inherit. Tweaks can write the
      // live value on any ancestor — <html>, <body>, a wrapper div, the
      // deck-stage element — so read it as the *computed* value at
      // <deck-stage> (which sees the whole inheritance chain) rather than
      // trying to guess which element the author wrote to. Inline on the
      // host beats the :host{} rule. remove-stale covers vars dropped
      // from the stylesheet between snapshots.
      const vars = this._authorVars || new Set();
      for (let i = host.style.length - 1; i >= 0; i--) {
        const p = host.style[i];
        if (p.startsWith('--') && !vars.has(p)) host.style.removeProperty(p);
      }
      const live = cs || getComputedStyle(this);
      vars.forEach(p => {
        const v = live.getPropertyValue(p);
        if (v) host.style.setProperty(p, v.trim());else host.style.removeProperty(p);
      });
    }
    disconnectedCallback() {
      window.removeEventListener('keydown', this._onKey);
      window.removeEventListener('resize', this._onResize);
      window.removeEventListener('mousemove', this._onMouseMove);
      window.removeEventListener('message', this._onMessage);
      window.removeEventListener('click', this._onDocClick, true);
      window.removeEventListener('beforeprint', this._onBeforePrint);
      window.removeEventListener('afterprint', this._onAfterPrint);
      if (this._freezeStyle) {
        this._freezeStyle.remove();
        this._freezeStyle = null;
      }
      this.removeEventListener('click', this._onTap);
      if (this._hideTimer) clearTimeout(this._hideTimer);
      if (this._mouseIdleTimer) clearTimeout(this._mouseIdleTimer);
      if (this._liveTimer) clearTimeout(this._liveTimer);
      if (this._tweakTimer) clearTimeout(this._tweakTimer);
      if (this._railAnimTimer) clearTimeout(this._railAnimTimer);
      if (this._scaleRaf) cancelAnimationFrame(this._scaleRaf);
      if (this._liveObserver) this._liveObserver.disconnect();
      if (this._railObserver) this._railObserver.disconnect();
      if (this._onTweakChange) window.removeEventListener('tweakchange', this._onTweakChange);
    }
    attributeChangedCallback() {
      if (this._canvas) {
        this._canvas.style.width = this.designWidth + 'px';
        this._canvas.style.height = this.designHeight + 'px';
        this._canvas.style.setProperty('--deck-design-w', this.designWidth + 'px');
        this._canvas.style.setProperty('--deck-design-h', this.designHeight + 'px');
        if (this._rail) {
          this._rail.style.setProperty('--deck-aspect', this.designWidth + '/' + this.designHeight);
        }
        this._fit();
        this._scaleThumbs();
        this._syncPrintPageRule();
      }
    }
    _render() {
      const style = document.createElement('style');
      style.textContent = stylesheet;
      const stage = document.createElement('div');
      stage.className = 'stage';
      const canvas = document.createElement('div');
      canvas.className = 'canvas';
      canvas.style.width = this.designWidth + 'px';
      canvas.style.height = this.designHeight + 'px';
      canvas.style.setProperty('--deck-design-w', this.designWidth + 'px');
      canvas.style.setProperty('--deck-design-h', this.designHeight + 'px');
      const slot = document.createElement('slot');
      slot.addEventListener('slotchange', this._onSlotChange);
      canvas.appendChild(slot);
      stage.appendChild(canvas);

      // Overlay: compact, solid black, with clickable controls.
      const overlay = document.createElement('div');
      overlay.className = 'overlay export-hidden';
      overlay.setAttribute('role', 'toolbar');
      overlay.setAttribute('aria-label', 'Deck controls');
      overlay.setAttribute('data-omelette-chrome', '');
      overlay.innerHTML = `
        <button class="btn prev" type="button" aria-label="Previous slide" title="Previous (←)">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3L5 8l5 5"/></svg>
        </button>
        <span class="count" aria-live="polite"><span class="current">1</span><span class="sep">/</span><span class="total">1</span></span>
        <button class="btn next" type="button" aria-label="Next slide" title="Next (→)">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg>
        </button>
        <span class="divider"></span>
        <button class="btn reset" type="button" aria-label="Reset to first slide" title="Reset (R)">Reset<span class="kbd">R</span></button>
      `;
      overlay.querySelector('.prev').addEventListener('click', () => this._advance(-1, 'click'));
      overlay.querySelector('.next').addEventListener('click', () => this._advance(1, 'click'));
      overlay.querySelector('.reset').addEventListener('click', () => this._go(0, 'click'));

      // Thumbnail rail + context menu. Thumbnails are populated in
      // _renderRail() after _collectSlides().
      const rail = document.createElement('div');
      rail.className = 'rail export-hidden';
      rail.setAttribute('data-omelette-chrome', '');
      rail.style.setProperty('--deck-aspect', this.designWidth + '/' + this.designHeight);
      // Edge auto-scroll while dragging a thumb near the rail's top/bottom
      // so off-screen drop targets are reachable. Native dragover fires
      // continuously while the pointer is stationary, so a per-event nudge
      // (ramped by edge proximity) is enough — no rAF loop needed.
      rail.addEventListener('dragover', e => {
        if (this._dragFrom == null) return;
        const r = rail.getBoundingClientRect();
        const EDGE = 40;
        const dt = e.clientY - r.top;
        const db = r.bottom - e.clientY;
        if (dt < EDGE) rail.scrollTop -= Math.ceil((EDGE - dt) / 3);else if (db < EDGE) rail.scrollTop += Math.ceil((EDGE - db) / 3);
      });
      const menu = document.createElement('div');
      menu.className = 'ctxmenu export-hidden';
      menu.setAttribute('data-omelette-chrome', '');
      menu.innerHTML = `
        <button type="button" data-act="skip">Skip slide</button>
        <button type="button" data-act="up">Move up</button>
        <button type="button" data-act="down">Move down</button>
        <button type="button" data-act="duplicate">Duplicate slide</button>
        <hr>
        <button type="button" data-act="delete">Delete slide</button>
      `;
      menu.addEventListener('click', e => {
        const act = e.target && e.target.getAttribute && e.target.getAttribute('data-act');
        if (!act) return;
        const i = this._menuIndex;
        this._closeMenu();
        if (act === 'skip') this._toggleSkip(i);else if (act === 'up') this._moveSlide(i, i - 1);else if (act === 'down') this._moveSlide(i, i + 1);else if (act === 'duplicate') this._duplicateSlide(i);else if (act === 'delete') this._openConfirm(i);
      });
      menu.addEventListener('contextmenu', e => e.preventDefault());

      // Rail resize handle — drag to set --deck-rail-w, persisted to
      // localStorage so the width survives reloads.
      const resize = document.createElement('div');
      resize.className = 'rail-resize export-hidden';
      resize.setAttribute('data-omelette-chrome', '');
      resize.addEventListener('pointerdown', e => {
        e.preventDefault();
        resize.setPointerCapture(e.pointerId);
        resize.setAttribute('data-dragging', '');
        const move = ev => this._setRailWidth(ev.clientX);
        const up = () => {
          resize.removeEventListener('pointermove', move);
          resize.removeEventListener('pointerup', up);
          resize.removeEventListener('pointercancel', up);
          resize.removeAttribute('data-dragging');
          try {
            localStorage.setItem('deck-stage.railWidth', String(this._railPx));
          } catch (err) {}
        };
        resize.addEventListener('pointermove', move);
        resize.addEventListener('pointerup', up);
        resize.addEventListener('pointercancel', up);
      });

      // Delete-confirm dialog — mirrors the SPA's ConfirmDialog layout.
      const confirm = document.createElement('div');
      confirm.className = 'confirm-backdrop export-hidden';
      confirm.setAttribute('data-omelette-chrome', '');
      confirm.innerHTML = `
        <div class="confirm" role="dialog" aria-modal="true">
          <div class="body">
            <div class="title">Delete slide?</div>
            <div class="msg">This slide will be removed from the deck.</div>
          </div>
          <div class="footer">
            <button type="button" class="cancel">Cancel</button>
            <button type="button" class="danger">Delete</button>
          </div>
        </div>
      `;
      confirm.addEventListener('click', e => {
        if (e.target === confirm) this._closeConfirm();
      });
      confirm.querySelector('.cancel').addEventListener('click', () => this._closeConfirm());
      confirm.querySelector('.danger').addEventListener('click', () => {
        const i = this._confirmIndex;
        this._closeConfirm();
        this._deleteSlide(i);
      });
      this._root.append(style, rail, resize, stage, overlay, menu, confirm);
      this._canvas = canvas;
      this._stage = stage;
      this._slot = slot;
      this._overlay = overlay;
      this._rail = rail;
      this._resize = resize;
      this._menu = menu;
      this._confirm = confirm;
      this._countEl = overlay.querySelector('.current');
      this._totalEl = overlay.querySelector('.total');

      // Restore persisted rail width.
      let rw = 188;
      try {
        const s = localStorage.getItem('deck-stage.railWidth');
        if (s) rw = parseInt(s, 10) || rw;
      } catch (err) {}
      this._setRailWidth(rw);
      this._syncRailHidden();
    }
    _setRailWidth(px) {
      const w = Math.max(120, Math.min(360, Math.round(px)));
      this._railPx = w;
      this.style.setProperty('--deck-rail-w', w + 'px');
      this._fit();
      // _scaleThumbs forces a sync layout (frame.offsetWidth) then writes
      // N transforms. During a resize drag this runs per-pointermove;
      // coalesce to one per frame.
      if (!this._scaleRaf) {
        this._scaleRaf = requestAnimationFrame(() => {
          this._scaleRaf = null;
          this._scaleThumbs();
        });
      }
    }

    /** @page must live in the document stylesheet — it's a no-op inside
     *  shadow DOM. Inject/update a single <head> style tag so the print
     *  sheet matches the design size and Save-as-PDF yields one slide per
     *  page with no margins. */
    _syncPrintPageRule() {
      const id = 'deck-stage-print-page';
      let tag = document.getElementById(id);
      if (!tag) {
        tag = document.createElement('style');
        tag.id = id;
        document.head.appendChild(tag);
      }
      tag.textContent = '@page { size: ' + this.designWidth + 'px ' + this.designHeight + 'px; margin: 0; } ' + '@media print { html, body { margin: 0 !important; padding: 0 !important; background: none !important; overflow: visible !important; height: auto !important; } ' + '* { -webkit-print-color-adjust: exact; print-color-adjust: exact; } ' +
      // Jump authored animations/transitions to their end state so print
      // never captures mid-entrance — pairs with the beforeprint handler
      // in connectedCallback that sets data-deck-active on every slide.
      '*, *::before, *::after { animation-delay: -99s !important; animation-duration: .001s !important; ' + 'animation-iteration-count: 1 !important; animation-fill-mode: both !important; ' + 'animation-play-state: running !important; transition-duration: 0s !important; } }';
    }
    _onSlotChange() {
      // Rail mutations (delete/move/duplicate) already reconcile synchronously and
      // emit slidechange with reason 'api'; skip the async slotchange that
      // would otherwise re-broadcast with reason 'init'.
      if (this._squelchSlotChange) {
        this._squelchSlotChange = false;
        return;
      }
      this._collectSlides();
      this._restoreIndex();
      this._applyIndex({
        showOverlay: false,
        broadcast: true,
        reason: 'init'
      });
      this._fit();
    }
    _collectSlides() {
      const assigned = this._slot.assignedElements({
        flatten: true
      });
      this._slides = assigned.filter(el => {
        // Skip template/style/script nodes even if someone slots them.
        const tag = el.tagName;
        return tag !== 'TEMPLATE' && tag !== 'SCRIPT' && tag !== 'STYLE';
      });
      this._slideSet = new Set(this._slides);
      this._slides.forEach((slide, i) => {
        const n = i + 1;
        slide.setAttribute('data-screen-label', `${pad2(n)} ${getSlideLabel(slide)}`);

        // Validation attribute for comment flow / auto-checks.
        if (!slide.hasAttribute('data-om-validate')) {
          slide.setAttribute('data-om-validate', VALIDATE_ATTR);
        }
        slide.setAttribute('data-deck-slide', String(i));
      });
      if (this._totalEl) this._totalEl.textContent = String(this._slides.length || 1);
      if (this._index >= this._slides.length) this._index = Math.max(0, this._slides.length - 1);
      this._markLastVisible();
      this._renderRail();
    }

    /** Tag the last non-skipped slide so print CSS can drop its
     *  break-after (see the @media print comment above — :last-child
     *  alone matches a hidden skipped slide). */
    _markLastVisible() {
      let last = null;
      this._slides.forEach(s => {
        s.removeAttribute('data-deck-last-visible');
        if (!s.hasAttribute('data-deck-skip')) last = s;
      });
      if (last) last.setAttribute('data-deck-last-visible', '');
    }
    _loadNotes() {
      const tag = document.getElementById('speaker-notes');
      if (!tag) {
        this._notes = [];
        return;
      }
      try {
        const parsed = JSON.parse(tag.textContent || '[]');
        if (Array.isArray(parsed)) this._notes = parsed;
      } catch (e) {
        console.warn('[deck-stage] Failed to parse #speaker-notes JSON:', e);
        this._notes = [];
      }
    }
    _restoreIndex() {
      // The host's ?slide= param is delivered as a #<int> hash (1-indexed) on
      // the iframe src. No hash → slide 1; the deck itself keeps no position
      // state across loads.
      const h = (location.hash || '').match(/^#(\d+)$/);
      if (h) {
        const n = parseInt(h[1], 10) - 1;
        if (n >= 0 && n < this._slides.length) this._index = n;
      }
    }
    _applyIndex({
      showOverlay = true,
      broadcast = true,
      reason = 'init'
    } = {}) {
      if (!this._slides.length) return;
      const prev = this._prevIndex == null ? -1 : this._prevIndex;
      const curr = this._index;
      // Keep the iframe's own hash in sync so an in-iframe location.reload()
      // (reload banner path in viewer-handle.ts) lands on the current slide,
      // not the stale deep-link hash from initial load.
      try {
        history.replaceState(null, '', '#' + (curr + 1));
      } catch (e) {}
      this._slides.forEach((s, i) => {
        if (i === curr) s.setAttribute('data-deck-active', '');else s.removeAttribute('data-deck-active');
      });
      if (this._countEl) this._countEl.textContent = String(curr + 1);
      // Follow-scroll on every navigation (init deep-link, keyboard, click,
      // tap, external goTo) — the only time we *don't* want the rail to
      // track current is after a rail-internal mutation, where _renderRail
      // has already restored the user's scroll position and yanking back to
      // current would undo it.
      this._syncRail(reason !== 'mutation');
      if (broadcast) {
        // (1) Legacy: host-window postMessage for speaker-notes renderers.
        try {
          window.postMessage({
            slideIndexChanged: curr,
            deckTotal: this._slides.length,
            deckSkipped: this._skippedIndices()
          }, '*');
        } catch (e) {}

        // (2) In-page CustomEvent on the <deck-stage> element itself.
        //     Bubbles and composes out of shadow DOM so slide code can listen:
        //       document.querySelector('deck-stage').addEventListener('slidechange', e => {
        //         e.detail.index, e.detail.previousIndex, e.detail.total, e.detail.slide, e.detail.reason
        //       });
        const detail = {
          index: curr,
          previousIndex: prev,
          total: this._slides.length,
          slide: this._slides[curr] || null,
          previousSlide: prev >= 0 ? this._slides[prev] || null : null,
          reason: reason // 'init' | 'keyboard' | 'click' | 'tap' | 'api'
        };
        this.dispatchEvent(new CustomEvent('slidechange', {
          detail,
          bubbles: true,
          composed: true
        }));
      }
      this._prevIndex = curr;
      if (showOverlay) this._flashOverlay();
    }
    _flashOverlay() {
      // Host posts __omelette_presenting while in fullscreen/tab presentation
      // mode — suppress the nav footer entirely (both hover and slide-change
      // flash) so the audience sees clean slides.
      if (!this._overlay || this._presenting) return;
      this._overlay.setAttribute('data-visible', '');
      if (this._hideTimer) clearTimeout(this._hideTimer);
      this._hideTimer = setTimeout(() => {
        this._overlay.removeAttribute('data-visible');
      }, OVERLAY_HIDE_MS);
    }
    _railWidth() {
      // State-based, no offsetWidth: the first _fit() can run before the
      // rail has had layout on some load paths, and a 0 there paints the
      // slide full-width for one frame before the post-slotchange _fit()
      // corrects it.
      if (!this._railEnabled || !this._railVisible || this.hasAttribute('no-rail') || this.hasAttribute('noscale') || this._presenting || this._previewMode || NARROW_MQ.matches) return 0;
      return this._railPx || 0;
    }
    _fit() {
      if (!this._canvas) return;
      const stage = this._canvas.parentElement;
      // PPTX export sets noscale so the DOM capture sees authored-size
      // geometry — the scaled canvas is in shadow DOM, so the exporter's
      // resetTransformSelector can't reach .canvas.style.transform directly.
      if (this.hasAttribute('noscale')) {
        this._canvas.style.transform = 'none';
        if (stage) stage.style.left = '0';
        if (this._overlay) this._overlay.style.marginLeft = '0';
        return;
      }
      const rw = this._railWidth();
      if (stage) stage.style.left = rw + 'px';
      // Overlay is centred on the viewport via left:50% + translate(-50%);
      // marginLeft shifts the centre by rw/2 so it lands in the middle of
      // the [rw, innerWidth] stage region.
      if (this._overlay) this._overlay.style.marginLeft = rw / 2 + 'px';
      const vw = window.innerWidth - rw;
      const vh = window.innerHeight;
      const s = Math.min(vw / this.designWidth, vh / this.designHeight);
      this._canvas.style.transform = `scale(${s})`;
    }
    _onResize() {
      this._fit();
      // Crossing the narrow-viewport breakpoint reveals the rail — rerun the
      // thumbnail scale the same way _setRailWidth does.
      if (!this._scaleRaf) {
        this._scaleRaf = requestAnimationFrame(() => {
          this._scaleRaf = null;
          this._scaleThumbs();
        });
      }
    }
    _onMouseMove() {
      // Keep overlay visible while mouse moves; hide after idle.
      this._flashOverlay();
    }
    _onMessage(e) {
      const d = e.data;
      if (d && typeof d.__omelette_presenting === 'boolean') {
        this._presenting = d.__omelette_presenting;
        if (this._presenting && this._overlay) {
          this._overlay.removeAttribute('data-visible');
          if (this._hideTimer) clearTimeout(this._hideTimer);
        }
        this._syncRailHidden();
        this._closeMenu();
        this._closeConfirm();
        this._fit();
        this._scaleThumbs();
      }
      // Host's Preview segment (ViewerMode='none'): the rail's drag-reorder /
      // right-click skip-delete affordances are editing chrome, so hide it
      // while the user is just looking at the deck. Same hard-hide path as
      // presenting; independent of the user's _railVisible preference so
      // returning to Edit restores whatever they had.
      if (d && typeof d.__omelette_preview_mode === 'boolean') {
        if (d.__omelette_preview_mode === this._previewMode) return;
        this._previewMode = d.__omelette_preview_mode;
        this._syncRailHidden();
        this._closeMenu();
        this._closeConfirm();
        this._fit();
        this._scaleThumbs();
      }
      // Per-viewer show/hide, driven by the TweaksPanel's auto-injected
      // "Thumbnail rail" toggle (or any author script). Independent of
      // whether the Tweaks panel itself is open — closing the panel
      // doesn't change rail visibility. Persists alongside rail width.
      if (d && d.type === '__deck_rail_visible' && typeof d.on === 'boolean') {
        if (d.on === this._railVisible) return;
        this._railVisible = d.on;
        try {
          localStorage.setItem('deck-stage.railVisible', d.on ? '1' : '0');
        } catch (e) {}
        // Arm the transition, commit it, then flip state — otherwise the
        // browser coalesces both writes and nothing animates on show.
        this.setAttribute('data-rail-anim', '');
        void (this._rail && this._rail.offsetHeight);
        this._syncRailHidden();
        this._fit();
        this._scaleThumbs();
        clearTimeout(this._railAnimTimer);
        this._railAnimTimer = setTimeout(() => this.removeAttribute('data-rail-anim'), 220);
      }
      if (d && d.type === '__omelette_rail_enabled') this._enableRail();
    }
    _syncRailHidden() {
      if (!this._rail) return;
      // data-presenting is the hard hide (display:none) for flag-off,
      // presentation mode, and the host's Preview segment — instant, no
      // transition. data-user-hidden is the soft hide (translateX(-100%))
      // for the viewer's rail toggle, so show/hide slides under
      // :host([data-rail-anim]).
      const hard = !this._railEnabled || this._presenting || this._previewMode;
      if (hard) this._rail.setAttribute('data-presenting', '');else this._rail.removeAttribute('data-presenting');
      if (!this._railVisible) this._rail.setAttribute('data-user-hidden', '');else this._rail.removeAttribute('data-user-hidden');
      // translateX hide leaves thumbs (tabIndex=0) in the tab order —
      // inert keeps them unfocusable while the rail is off-screen.
      this._rail.inert = hard || !this._railVisible;
    }
    _onTap(e) {
      // Touch-only — keyboard + the overlay toolbar cover nav on desktop.
      if (FINE_POINTER_MQ.matches) return;
      // Only taps that land on the stage (slide content or letterbox); the
      // overlay / rail / menus are siblings with their own click handlers.
      const path = e.composedPath();
      if (!this._stage || !path.includes(this._stage)) return;
      // Let interactive slide content keep the tap. composedPath (not
      // e.target.closest) so we see through open shadow roots — a <button>
      // inside a slide-authored custom element retargets e.target to the
      // host but still appears in the composed path.
      if (e.defaultPrevented) return;
      for (const n of path) {
        if (n === this._stage) break;
        if (n.matches && n.matches(INTERACTIVE_SEL)) return;
      }
      e.preventDefault();
      const rw = this._railWidth();
      const mid = rw + (window.innerWidth - rw) / 2;
      this._advance(e.clientX < mid ? -1 : 1, 'tap');
    }
    _onKey(e) {
      // Ignore when the user is typing.
      const t = e.target;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      // Confirm dialog swallows nav keys while open; Escape cancels. Enter
      // is left to the focused button's native activation so Tab→Cancel
      // →Enter activates Cancel, not the window-level confirm path.
      if (this._confirm && this._confirm.hasAttribute('data-open')) {
        if (e.key === 'Escape') {
          this._closeConfirm();
          e.preventDefault();
        }
        return;
      }
      if (e.key === 'Escape' && this._menu && this._menu.hasAttribute('data-open')) {
        this._closeMenu();
        e.preventDefault();
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key;
      let handled = true;
      if (key === 'ArrowRight' || key === 'PageDown' || key === ' ' || key === 'Spacebar') {
        this._advance(1, 'keyboard');
      } else if (key === 'ArrowLeft' || key === 'PageUp') {
        this._advance(-1, 'keyboard');
      } else if (key === 'Home') {
        this._go(0, 'keyboard');
      } else if (key === 'End') {
        this._go(this._slides.length - 1, 'keyboard');
      } else if (key === 'r' || key === 'R') {
        this._go(0, 'keyboard');
      } else if (/^[0-9]$/.test(key)) {
        // 1..9 jump to that slide; 0 jumps to 10.
        const n = key === '0' ? 9 : parseInt(key, 10) - 1;
        if (n < this._slides.length) this._go(n, 'keyboard');
      } else {
        handled = false;
      }
      if (handled) {
        e.preventDefault();
        this._flashOverlay();
      }
    }
    _go(i, reason = 'api') {
      if (!this._slides.length) return;
      const clamped = Math.max(0, Math.min(this._slides.length - 1, i));
      if (clamped === this._index) {
        this._flashOverlay();
        return;
      }
      this._index = clamped;
      this._applyIndex({
        showOverlay: true,
        broadcast: true,
        reason
      });
    }

    /** Step forward/back skipping any slide marked data-deck-skip. Falls
     *  back to _go's clamp-at-ends behaviour (flash overlay) when there's
     *  nothing further in that direction. */
    _advance(dir, reason) {
      if (!this._slides.length) return;
      let i = this._index + dir;
      while (i >= 0 && i < this._slides.length && this._slides[i].hasAttribute('data-deck-skip')) {
        i += dir;
      }
      if (i < 0 || i >= this._slides.length) {
        this._flashOverlay();
        return;
      }
      this._go(i, reason);
    }

    // ── Thumbnail rail ────────────────────────────────────────────────────
    //
    // Thumbs are keyed by slide element and reused across _renderRail()
    // calls, so a reorder/delete is an O(changed) DOM shuffle instead of an
    // O(N) teardown-and-re-clone. Each thumb starts as a lightweight shell
    // (num + empty frame); the clone is materialized lazily by an
    // IntersectionObserver when the frame scrolls into (or near) view, so
    // only visible-ish slides pay the clone + image-decode cost.

    _renderRail() {
      if (!this._rail || !this._railEnabled) {
        this._thumbs = [];
        return;
      }
      // FLIP: record each *materialized* thumb's top before the reconcile.
      // Off-screen (non-materialized) thumbs don't need the animation and
      // skipping their getBoundingClientRect saves a forced layout per
      // off-screen thumb on large decks.
      const prevTops = new Map();
      (this._thumbs || []).forEach(({
        thumb,
        slide,
        host
      }) => {
        if (host) prevTops.set(slide, thumb.getBoundingClientRect().top);
      });
      const st = this._rail.scrollTop;

      // Reconcile: reuse thumbs that already exist for a slide, create
      // shells for new slides, drop thumbs for removed slides.
      const bySlide = new Map();
      (this._thumbs || []).forEach(t => bySlide.set(t.slide, t));
      const next = [];
      this._slides.forEach(slide => {
        let t = bySlide.get(slide);
        if (t) bySlide.delete(slide);else t = this._makeThumb(slide);
        next.push(t);
      });
      // Orphans — slides removed since last render.
      bySlide.forEach(t => {
        if (this._railObserver) this._railObserver.unobserve(t.frame);
        t.thumb.remove();
      });
      // Put thumbs into document order to match _slides. insertBefore on
      // an already-correctly-placed node is a no-op, so this is cheap
      // when nothing moved.
      next.forEach((t, i) => {
        const want = t.thumb;
        const at = this._rail.children[i];
        if (at !== want) this._rail.insertBefore(want, at || null);
        t.i = i;
        t.num.textContent = String(i + 1);
        if (t.slide.hasAttribute('data-deck-skip')) t.thumb.setAttribute('data-skip', '');else t.thumb.removeAttribute('data-skip');
      });
      this._thumbs = next;
      this._rail.scrollTop = st;
      if (prevTops.size) {
        const moved = [];
        this._thumbs.forEach(({
          thumb,
          slide
        }) => {
          const old = prevTops.get(slide);
          if (old == null) return;
          const dy = old - thumb.getBoundingClientRect().top;
          if (Math.abs(dy) < 1) return;
          thumb.style.transition = 'none';
          thumb.style.transform = `translateY(${dy}px)`;
          moved.push(thumb);
        });
        if (moved.length) {
          // Commit the inverted positions before flipping the transition
          // on — otherwise the browser coalesces both style writes and
          // nothing animates.
          void this._rail.offsetHeight;
          moved.forEach(t => {
            t.style.transition = 'transform 180ms cubic-bezier(.2,.7,.3,1)';
            t.style.transform = '';
          });
          setTimeout(() => moved.forEach(t => {
            t.style.transition = '';
          }), 220);
        }
      }
      requestAnimationFrame(() => this._scaleThumbs());
      this._syncRail(false);
    }

    /** Create a lightweight thumb shell for one slide. The clone is
     *  materialized later by the IntersectionObserver. Event handlers
     *  look up the thumb's *current* index (via _thumbs.indexOf) so the
     *  same element can be reused across reorders. */
    _makeThumb(slide) {
      const thumb = document.createElement('div');
      thumb.className = 'thumb';
      thumb.tabIndex = 0;
      const num = document.createElement('div');
      num.className = 'num';
      const frame = document.createElement('div');
      frame.className = 'frame';
      thumb.append(num, frame);
      const entry = {
        thumb,
        num,
        frame,
        slide,
        clone: null,
        host: null,
        i: -1
      };
      // entry.i is refreshed on every _renderRail reconcile pass, so
      // handlers read the thumb's current position without an O(N) scan.
      const idx = () => entry.i;
      thumb.addEventListener('click', () => this._go(idx(), 'click'));
      // ↑/↓ step through the rail when a thumb has focus. _go clamps at the
      // ends and _applyIndex→_syncRail scrolls the new current thumb into
      // view; we move focus to it (preventScroll — _syncRail already
      // scrolled) so a held key walks the whole list. stopPropagation keeps
      // this out of the window-level _onKey nav handler.
      thumb.addEventListener('keydown', e => {
        if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        e.preventDefault();
        e.stopPropagation();
        this._go(idx() + (e.key === 'ArrowDown' ? 1 : -1), 'keyboard');
        const cur = this._thumbs && this._thumbs[this._index];
        if (cur) cur.thumb.focus({
          preventScroll: true
        });
      });
      thumb.addEventListener('contextmenu', e => {
        e.preventDefault();
        this._openMenu(idx(), e.clientX, e.clientY);
      });
      thumb.draggable = true;
      thumb.addEventListener('dragstart', e => {
        this._dragFrom = idx();
        thumb.setAttribute('data-dragging', '');
        e.dataTransfer.effectAllowed = 'move';
        try {
          e.dataTransfer.setData('text/plain', String(this._dragFrom));
        } catch (err) {}
      });
      thumb.addEventListener('dragend', () => {
        thumb.removeAttribute('data-dragging');
        this._clearDrop();
        this._dragFrom = null;
      });
      thumb.addEventListener('dragover', e => {
        if (this._dragFrom == null) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        const r = thumb.getBoundingClientRect();
        this._setDrop(idx(), e.clientY < r.top + r.height / 2 ? 'before' : 'after');
      });
      thumb.addEventListener('drop', e => {
        if (this._dragFrom == null) return;
        e.preventDefault();
        const i = idx();
        const r = thumb.getBoundingClientRect();
        let to = e.clientY >= r.top + r.height / 2 ? i + 1 : i;
        if (this._dragFrom < to) to--;
        const from = this._dragFrom;
        this._clearDrop();
        this._dragFrom = null;
        if (to !== from) this._moveSlide(from, to);
      });
      if (this._railObserver) this._railObserver.observe(frame);
      frame.__deckThumb = entry;
      return entry;
    }

    /** Lazily build the clone for a thumb that has scrolled into view. */
    _materialize(entry) {
      if (entry.host) return;
      const dw = this.designWidth,
        dh = this.designHeight;
      let clone = entry.slide.cloneNode(true);
      clone.removeAttribute('id');
      clone.removeAttribute('data-deck-active');
      clone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
      // Neuter heavy media; replace <video> with its poster so the box
      // keeps a visual. <iframe>/<audio> become empty placeholders.
      clone.querySelectorAll('iframe, audio, object, embed').forEach(el => {
        el.removeAttribute('src');
        el.removeAttribute('srcdoc');
        el.removeAttribute('data');
        el.innerHTML = '';
      });
      clone.querySelectorAll('video').forEach(el => {
        if (!el.poster) {
          el.removeAttribute('src');
          el.innerHTML = '';
          return;
        }
        const img = document.createElement('img');
        img.src = el.poster;
        img.alt = '';
        img.style.cssText = el.style.cssText + ';object-fit:cover;width:100%;height:100%;';
        img.className = el.className;
        el.replaceWith(img);
      });
      // Images: defer decode and let the browser pick the smallest
      // srcset candidate for the ~140px thumb. Same-URL clones reuse the
      // slide's decoded bitmap (URL-keyed cache), so the remaining cost
      // is paint/composite — lazy+async keeps that off the main thread.
      clone.querySelectorAll('img').forEach(el => {
        el.loading = 'lazy';
        el.decoding = 'async';
        if (el.srcset) el.sizes = (this._railPx || 188) + 'px';
      });
      // Custom elements inside the slide would have their
      // connectedCallback fire when the clone is appended. Replace them
      // with inert boxes so a component-heavy deck doesn't run N copies
      // of each component's mount logic in the rail. Children are
      // preserved so layout-wrapper elements (<my-column><h2>…</h2>)
      // still show their authored content; the querySelectorAll NodeList
      // is static, so nested custom elements in the moved subtree are
      // still visited on later iterations.
      const neuter = el => {
        const box = document.createElement('div');
        box.style.cssText = (el.getAttribute('style') || '') + ';background:rgba(0,0,0,0.06);border:1px dashed rgba(0,0,0,0.15);';
        box.className = el.className;
        // Preserve theming/i18n hooks so [data-*] / :lang() / [dir]
        // descendant selectors still match the neutered root.
        for (const a of el.attributes) {
          const n = a.name;
          if (n.startsWith('data-') || n.startsWith('aria-') || n === 'lang' || n === 'dir' || n === 'role' || n === 'title') {
            box.setAttribute(n, a.value);
          }
        }
        while (el.firstChild) box.appendChild(el.firstChild);
        return box;
      };
      // querySelectorAll('*') returns descendants only — a custom-element
      // slide root (<my-slide>…</my-slide>) would slip through and upgrade
      // on append. Swap the root first.
      if (clone.tagName.includes('-')) clone = neuter(clone);
      clone.querySelectorAll('*').forEach(el => {
        if (el.tagName.includes('-')) el.replaceWith(neuter(el));
      });
      clone.style.cssText += ';position:absolute;top:0;left:0;transform-origin:0 0;' + 'pointer-events:none;width:' + dw + 'px;height:' + dh + 'px;' + 'box-sizing:border-box;overflow:hidden;visibility:visible;opacity:1;';
      const host = document.createElement('div');
      host.style.cssText = 'position:absolute;inset:0;';
      this._syncThumbHostAttrs(host);
      const sr = host.attachShadow({
        mode: 'open'
      });
      if (this._adoptedSheet) sr.adoptedStyleSheets = [this._adoptedSheet];else {
        const st = document.createElement('style');
        st.textContent = this._authorCss || '';
        sr.appendChild(st);
      }
      sr.appendChild(clone);
      entry.frame.appendChild(host);
      entry.host = host;
      entry.clone = clone;
      if (this._thumbScale) clone.style.transform = 'scale(' + this._thumbScale + ')';
      // Once materialized the IO callback is a no-op early-return —
      // unobserve so scroll doesn't keep firing it.
      if (this._railObserver) this._railObserver.unobserve(entry.frame);
    }

    /** Re-clone a single thumb (live-update path). No-op if the thumb
     *  hasn't been materialized yet — it'll pick up current content when
     *  it scrolls into view. */
    _refreshThumb(slide) {
      const entry = (this._thumbs || []).find(t => t.slide === slide);
      if (!entry || !entry.host) return;
      entry.host.remove();
      entry.host = entry.clone = null;
      this._materialize(entry);
    }
    _scaleThumbs() {
      if (!this._thumbs || !this._thumbs.length) return;
      // Every frame is the same width; if it reads 0 the rail is
      // display:none (noscale / no-rail / presenting / print) — leave the
      // clones as-is and re-run when the rail is revealed.
      const fw = this._thumbs[0].frame.offsetWidth;
      if (!fw) return;
      this._thumbScale = fw / this.designWidth;
      this._thumbs.forEach(({
        clone
      }) => {
        if (clone) clone.style.transform = 'scale(' + this._thumbScale + ')';
      });
    }
    _setDrop(i, where) {
      // dragover fires at pointer-event rate; touch only the previous
      // and new target rather than sweeping all N thumbs.
      const t = this._thumbs && this._thumbs[i];
      if (this._dropOn && this._dropOn !== t) {
        this._dropOn.thumb.removeAttribute('data-drop');
      }
      if (t) t.thumb.setAttribute('data-drop', where);
      this._dropOn = t || null;
    }
    _clearDrop() {
      if (this._dropOn) this._dropOn.thumb.removeAttribute('data-drop');
      this._dropOn = null;
    }
    _syncRail(follow) {
      if (!this._thumbs) return;
      this._thumbs.forEach(({
        thumb
      }, i) => {
        if (i === this._index) {
          thumb.setAttribute('data-current', '');
          if (follow && typeof thumb.scrollIntoView === 'function') {
            thumb.scrollIntoView({
              block: 'nearest'
            });
          }
        } else {
          thumb.removeAttribute('data-current');
        }
      });
    }
    _openMenu(i, x, y) {
      if (!this._menu) return;
      this._menuIndex = i;
      const slide = this._slides[i];
      const skip = slide && slide.hasAttribute('data-deck-skip');
      this._menu.querySelector('[data-act="skip"]').textContent = skip ? 'Unskip slide' : 'Skip slide';
      this._menu.querySelector('[data-act="up"]').disabled = i <= 0;
      this._menu.querySelector('[data-act="down"]').disabled = i >= this._slides.length - 1;
      this._menu.querySelector('[data-act="delete"]').disabled = this._slides.length <= 1;
      // Place, then clamp to viewport after it's measurable.
      this._menu.style.left = x + 'px';
      this._menu.style.top = y + 'px';
      this._menu.setAttribute('data-open', '');
      const r = this._menu.getBoundingClientRect();
      const nx = Math.min(x, window.innerWidth - r.width - 4);
      const ny = Math.min(y, window.innerHeight - r.height - 4);
      this._menu.style.left = Math.max(4, nx) + 'px';
      this._menu.style.top = Math.max(4, ny) + 'px';
    }
    _closeMenu() {
      if (this._menu) this._menu.removeAttribute('data-open');
      this._menuIndex = -1;
    }
    _openConfirm(i) {
      if (!this._confirm) return;
      this._confirmIndex = i;
      this._confirm.querySelector('.title').textContent = 'Delete slide ' + (i + 1) + '?';
      this._confirm.setAttribute('data-open', '');
      const btn = this._confirm.querySelector('.danger');
      if (btn && btn.focus) btn.focus();
    }
    _closeConfirm() {
      if (this._confirm) this._confirm.removeAttribute('data-open');
      this._confirmIndex = -1;
    }
    _emitDeckChange(detail) {
      this.dispatchEvent(new CustomEvent('deckchange', {
        detail,
        bubbles: true,
        composed: true
      }));
    }
    _deleteSlide(i) {
      const slide = this._slides[i];
      if (!slide || this._slides.length <= 1) return;
      const wasCurrent = i === this._index;
      if (i < this._index || wasCurrent && i === this._slides.length - 1) this._index--;
      this._squelchSlotChange = true;
      slide.remove();
      this._emitDeckChange({
        action: 'delete',
        from: i,
        slide
      });
      this._collectSlides();
      this._applyIndex({
        showOverlay: true,
        broadcast: true,
        reason: 'mutation'
      });
    }
    _duplicateSlide(i) {
      const slide = this._slides[i];
      if (!slide) return;
      const copy = slide.cloneNode(true);
      // Strip ids so the document stays valid (no duplicate-id collisions
      // with the original). Same treatment _materialize gives rail clones.
      copy.removeAttribute('id');
      copy.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
      // Insert after the original and make the copy active so it's the one
      // on screen. _collectSlides re-derives data-screen-label / data-deck-*
      // attrs, so the cloned values are overwritten.
      this._index = i + 1;
      this._squelchSlotChange = true;
      this.insertBefore(copy, slide.nextSibling);
      this._emitDeckChange({
        action: 'duplicate',
        from: i,
        to: i + 1,
        slide: copy
      });
      this._collectSlides();
      this._applyIndex({
        showOverlay: true,
        broadcast: true,
        reason: 'mutation'
      });
    }
    _toggleSkip(i) {
      const slide = this._slides[i];
      if (!slide) return;
      const on = !slide.hasAttribute('data-deck-skip');
      if (on) slide.setAttribute('data-deck-skip', '');else slide.removeAttribute('data-deck-skip');
      if (this._thumbs && this._thumbs[i]) {
        if (on) this._thumbs[i].thumb.setAttribute('data-skip', '');else this._thumbs[i].thumb.removeAttribute('data-skip');
      }
      this._markLastVisible();
      this._emitDeckChange({
        action: on ? 'skip' : 'unskip',
        from: i,
        slide
      });
      // Re-broadcast so the presenter popup's prev/next thumbnails re-pick
      // the nearest non-skipped slide without waiting for a nav event.
      try {
        window.postMessage({
          slideIndexChanged: this._index,
          deckTotal: this._slides.length,
          deckSkipped: this._skippedIndices()
        }, '*');
      } catch (e) {}
    }
    _skippedIndices() {
      const out = [];
      for (let i = 0; i < this._slides.length; i++) {
        if (this._slides[i].hasAttribute('data-deck-skip')) out.push(i);
      }
      return out;
    }
    _moveSlide(i, j) {
      if (j < 0 || j >= this._slides.length || j === i) return;
      const slide = this._slides[i];
      const ref = j < i ? this._slides[j] : this._slides[j].nextSibling;
      // Track the active slide across the reorder so the same content
      // stays on screen.
      const cur = this._index;
      if (cur === i) this._index = j;else if (i < cur && j >= cur) this._index = cur - 1;else if (i > cur && j <= cur) this._index = cur + 1;
      this._squelchSlotChange = true;
      this.insertBefore(slide, ref);
      this._emitDeckChange({
        action: 'move',
        from: i,
        to: j,
        slide
      });
      this._collectSlides();
      this._applyIndex({
        showOverlay: false,
        broadcast: true,
        reason: 'mutation'
      });
    }

    // Public API ------------------------------------------------------------

    /** Current slide index (0-based). */
    get index() {
      return this._index;
    }
    /** Total slide count. */
    get length() {
      return this._slides.length;
    }
    /** Programmatically navigate. */
    goTo(i) {
      this._go(i, 'api');
    }
    next() {
      this._advance(1, 'api');
    }
    prev() {
      this._advance(-1, 'api');
    }
    reset() {
      this._go(0, 'api');
    }
  }
  if (!customElements.get('deck-stage')) {
    customElements.define('deck-stage', DeckStage);
  }
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "slides/deck-stage.js", error: String((e && e.message) || e) }); }

// ui_kits/control_room/AppShell.jsx
try { (() => {
// Control Room — persistent app chrome: sidebar rail + top bar.
function AppShell({
  nav,
  onNav,
  title,
  sub,
  actions,
  children
}) {
  const {
    CR_I: I
  } = window;
  const navItems = [{
    id: "fleet",
    label: "Fleet",
    icon: I.grid
  }, {
    id: "map",
    label: "Map",
    icon: I.map
  }, {
    id: "tasks",
    label: "Tasks",
    icon: I.route
  }, {
    id: "alerts",
    label: "Alerts",
    icon: I.alert,
    badge: 2
  }, {
    id: "machines",
    label: "Machines",
    icon: I.truck
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "cr-shell"
  }, /*#__PURE__*/React.createElement("aside", {
    className: "cr-rail"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cr-rail__logo"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-symbol-white.svg",
    alt: "HIVE"
  })), /*#__PURE__*/React.createElement("nav", {
    className: "cr-rail__nav"
  }, navItems.map(n => {
    const Ico = n.icon;
    const active = nav === n.id;
    return /*#__PURE__*/React.createElement("button", {
      key: n.id,
      className: "cr-navbtn" + (active ? " is-active" : ""),
      onClick: () => onNav && onNav(n.id),
      title: n.label
    }, /*#__PURE__*/React.createElement(Ico, {
      size: 22
    }), n.badge && /*#__PURE__*/React.createElement("span", {
      className: "cr-navbtn__badge"
    }, n.badge), /*#__PURE__*/React.createElement("span", {
      className: "cr-navbtn__label"
    }, n.label));
  })), /*#__PURE__*/React.createElement("button", {
    className: "cr-navbtn",
    title: "Settings"
  }, /*#__PURE__*/React.createElement(I.settings, {
    size: 22
  }), /*#__PURE__*/React.createElement("span", {
    className: "cr-navbtn__label"
  }, "Config"))), /*#__PURE__*/React.createElement("div", {
    className: "cr-main"
  }, /*#__PURE__*/React.createElement("header", {
    className: "cr-top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cr-top__title"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cr-top__crumb"
  }, "[ CONTROL ROOM ]"), /*#__PURE__*/React.createElement("h1", null, title), sub && /*#__PURE__*/React.createElement("span", {
    className: "cr-top__sub"
  }, sub)), /*#__PURE__*/React.createElement("div", {
    className: "cr-top__search"
  }, /*#__PURE__*/React.createElement(I.search, {
    size: 16
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Search machines, zones, tasks\u2026"
  })), /*#__PURE__*/React.createElement("div", {
    className: "cr-top__actions"
  }, actions, /*#__PURE__*/React.createElement("button", {
    className: "cr-icobtn",
    title: "Alerts"
  }, /*#__PURE__*/React.createElement(I.bell, {
    size: 18
  }), /*#__PURE__*/React.createElement("span", {
    className: "cr-icobtn__dot"
  })), /*#__PURE__*/React.createElement("div", {
    className: "cr-op"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cr-op__name"
  }, "A. Solberg"), /*#__PURE__*/React.createElement("span", {
    className: "cr-op__role"
  }, "Supervisor")))), /*#__PURE__*/React.createElement("div", {
    className: "cr-canvas"
  }, children)));
}
window.CR_AppShell = AppShell;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/control_room/AppShell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/control_room/FleetOverview.jsx
try { (() => {
// Control Room — Fleet overview dashboard.
function FleetOverview({
  onOpenMachine
}) {
  const {
    HiveDesignSystem_ca8e5e: DS,
    CR_I: I,
    CR_MACHINES: MACHINES
  } = window;
  const {
    MetricTile,
    StatusDot,
    Tag,
    Badge,
    ProgressBar,
    Button
  } = DS;
  return /*#__PURE__*/React.createElement("div", {
    className: "cr-overview"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cr-overview__left"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cr-metrics"
  }, /*#__PURE__*/React.createElement(MetricTile, {
    label: "Active machines",
    value: "14",
    delta: "+2 today",
    deltaDir: "up"
  }), /*#__PURE__*/React.createElement(MetricTile, {
    label: "Fleet uptime",
    value: "99.2",
    unit: "%",
    delta: "+0.4",
    deltaDir: "up"
  }), /*#__PURE__*/React.createElement(MetricTile, {
    label: "Tonnes moved",
    value: "3.4",
    unit: "kt",
    delta: "+180t",
    deltaDir: "up"
  }), /*#__PURE__*/React.createElement(MetricTile, {
    label: "Interventions",
    value: "3",
    delta: "-5 wk",
    deltaDir: "down"
  })), /*#__PURE__*/React.createElement("div", {
    className: "cr-map"
  }, /*#__PURE__*/React.createElement("img", {
    className: "cr-map__img",
    src: "../../assets/img/fleet.png",
    alt: "Live fleet map"
  }), /*#__PURE__*/React.createElement("div", {
    className: "cr-map__grid"
  }), /*#__PURE__*/React.createElement("div", {
    className: "cr-map__head"
  }, /*#__PURE__*/React.createElement(Tag, null, "Live zone map \xB7 Site 01"), /*#__PURE__*/React.createElement("div", {
    className: "cr-map__legend"
  }, /*#__PURE__*/React.createElement(StatusDot, {
    status: "ok"
  }, "Running"), /*#__PURE__*/React.createElement(StatusDot, {
    status: "warn"
  }, "Charging"), /*#__PURE__*/React.createElement(StatusDot, {
    status: "critical"
  }, "Halted"))), /*#__PURE__*/React.createElement("div", {
    className: "cr-pin",
    style: {
      left: "28%",
      top: "44%"
    },
    "data-s": "ok"
  }, /*#__PURE__*/React.createElement("span", null, "HV-04")), /*#__PURE__*/React.createElement("div", {
    className: "cr-pin",
    style: {
      left: "55%",
      top: "62%"
    },
    "data-s": "ok"
  }, /*#__PURE__*/React.createElement("span", null, "HV-07")), /*#__PURE__*/React.createElement("div", {
    className: "cr-pin",
    style: {
      left: "70%",
      top: "30%"
    },
    "data-s": "critical"
  }, /*#__PURE__*/React.createElement("span", null, "HV-09")), /*#__PURE__*/React.createElement("div", {
    className: "cr-pin",
    style: {
      left: "44%",
      top: "24%"
    },
    "data-s": "warn"
  }, /*#__PURE__*/React.createElement("span", null, "HV-02")))), /*#__PURE__*/React.createElement("div", {
    className: "cr-overview__right"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cr-panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cr-panel__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cr-panel__title"
  }, "Active alerts"), /*#__PURE__*/React.createElement(Badge, {
    variant: "critical"
  }, "2")), /*#__PURE__*/React.createElement("div", {
    className: "cr-alert",
    "data-s": "critical"
  }, /*#__PURE__*/React.createElement(I.alert, {
    size: 18
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, "HV-09 halted"), /*#__PURE__*/React.createElement("span", null, "Obstacle on access road \xB7 operator review")), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "accent"
  }, "View")), /*#__PURE__*/React.createElement("div", {
    className: "cr-alert",
    "data-s": "warn"
  }, /*#__PURE__*/React.createElement(I.battery, {
    size: 18
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, "HV-02 low battery"), /*#__PURE__*/React.createElement("span", null, "28% \xB7 charging in 4 min")), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "secondary"
  }, "Track"))), /*#__PURE__*/React.createElement("div", {
    className: "cr-panel cr-panel--grow"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cr-panel__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cr-panel__title"
  }, "Fleet"), /*#__PURE__*/React.createElement("span", {
    className: "cr-panel__meta"
  }, MACHINES.length, " machines")), /*#__PURE__*/React.createElement("div", {
    className: "cr-list"
  }, MACHINES.map(m => /*#__PURE__*/React.createElement("button", {
    key: m.id,
    className: "cr-row",
    onClick: () => onOpenMachine && onOpenMachine(m.id)
  }, /*#__PURE__*/React.createElement("span", {
    className: "cr-row__id"
  }, m.id), /*#__PURE__*/React.createElement("span", {
    className: "cr-row__main"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cr-row__type"
  }, m.type), /*#__PURE__*/React.createElement("span", {
    className: "cr-row__zone"
  }, m.zone)), /*#__PURE__*/React.createElement("span", {
    className: "cr-row__bat"
  }, /*#__PURE__*/React.createElement(I.battery, {
    size: 14
  }), " ", m.battery, "%"), /*#__PURE__*/React.createElement(StatusDot, {
    status: m.status
  })))))));
}
window.CR_FleetOverview = FleetOverview;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/control_room/FleetOverview.jsx", error: String((e && e.message) || e) }); }

// ui_kits/control_room/LoginScreen.jsx
try { (() => {
// Control Room — Login / access screen.
function LoginScreen({
  onEnter
}) {
  const {
    HiveDesignSystem_ca8e5e: DS,
    CR_I: I
  } = window;
  const {
    Button,
    Input,
    MonoLabel
  } = DS;
  return /*#__PURE__*/React.createElement("div", {
    className: "cr-login",
    "data-surface": "dark"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cr-login__brand"
  }, /*#__PURE__*/React.createElement("img", {
    className: "cr-login__mark",
    src: "../../assets/logo-lockup-white.svg",
    alt: "HIVE"
  }), /*#__PURE__*/React.createElement("div", {
    className: "cr-login__tag"
  }, /*#__PURE__*/React.createElement(MonoLabel, {
    tick: true,
    tone: "accent"
  }, "Industrial Machine Intelligence")), /*#__PURE__*/React.createElement("h2", {
    className: "cr-login__head"
  }, "One control room.", /*#__PURE__*/React.createElement("br", null), "Limitless reach."), /*#__PURE__*/React.createElement("p", {
    className: "cr-login__copy"
  }, "Supervise autonomous fleets across pits, tunnels, roads and warehouses from a single console. Machines coordinate. You decide."), /*#__PURE__*/React.createElement("div", {
    className: "cr-login__stats"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "cr-login__num"
  }, "14"), /*#__PURE__*/React.createElement("span", {
    className: "cr-login__lbl"
  }, "Active machines")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "cr-login__num"
  }, "99.2%"), /*#__PURE__*/React.createElement("span", {
    className: "cr-login__lbl"
  }, "Fleet uptime")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "cr-login__num"
  }, "4"), /*#__PURE__*/React.createElement("span", {
    className: "cr-login__lbl"
  }, "Live zones")))), /*#__PURE__*/React.createElement("div", {
    className: "cr-login__panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cr-login__card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cr-login__crumb"
  }, "[ OPERATOR ACCESS ]"), /*#__PURE__*/React.createElement("h3", null, "Sign in"), /*#__PURE__*/React.createElement("form", {
    className: "cr-login__form",
    onSubmit: e => {
      e.preventDefault();
      onEnter && onEnter();
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Operator ID",
    placeholder: "solberg.a",
    defaultValue: "solberg.a",
    required: true
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Access key",
    type: "password",
    defaultValue: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
    required: true
  }), /*#__PURE__*/React.createElement("label", {
    className: "cr-login__remember"
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    defaultChecked: true
  }), " Keep this station signed in"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    block: true,
    type: "submit",
    iconRight: /*#__PURE__*/React.createElement(I.chevL, {
      size: 18,
      style: {
        transform: "rotate(180deg)"
      }
    })
  }, "Enter control room")), /*#__PURE__*/React.createElement("div", {
    className: "cr-login__foot"
  }, /*#__PURE__*/React.createElement("span", null, "hiveautonomy.no"), /*#__PURE__*/React.createElement("span", null, "Station \xB7 OSL-CR-02")))));
}
window.CR_LoginScreen = LoginScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/control_room/LoginScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/control_room/MachineDetail.jsx
try { (() => {
// Control Room — single machine detail / supervision view.
function MachineDetail({
  machineId,
  onBack,
  onHalt
}) {
  const {
    HiveDesignSystem_ca8e5e: DS,
    CR_I: I,
    CR_MACHINES: MACHINES
  } = window;
  const {
    Button,
    StatusDot,
    Tag,
    MonoLabel,
    ProgressBar,
    MetricTile,
    Badge
  } = DS;
  const m = MACHINES.find(x => x.id === machineId) || MACHINES[0];
  const running = m.status === "ok";
  return /*#__PURE__*/React.createElement("div", {
    className: "cr-detail"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cr-detail__bar"
  }, /*#__PURE__*/React.createElement("button", {
    className: "cr-back",
    onClick: onBack
  }, /*#__PURE__*/React.createElement(I.chevL, {
    size: 18
  }), " Fleet"), /*#__PURE__*/React.createElement("div", {
    className: "cr-detail__id"
  }, /*#__PURE__*/React.createElement("h2", null, m.id), /*#__PURE__*/React.createElement("span", {
    className: "cr-detail__type"
  }, m.type, " \xB7 ", m.zone)), /*#__PURE__*/React.createElement(StatusDot, {
    status: m.status,
    pulse: m.status === "warn"
  }, m.status === "ok" ? "Autonomous" : m.status === "warn" ? "Charging" : m.status === "critical" ? "Halted" : "Standby"), /*#__PURE__*/React.createElement("div", {
    className: "cr-detail__controls"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    iconLeft: running ? /*#__PURE__*/React.createElement(I.pause, {
      size: 16
    }) : /*#__PURE__*/React.createElement(I.play, {
      size: 16
    })
  }, running ? "Pause" : "Resume"), /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    onClick: onHalt,
    iconLeft: /*#__PURE__*/React.createElement(I.alert, {
      size: 16
    })
  }, "Halt"))), /*#__PURE__*/React.createElement("div", {
    className: "cr-detail__grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cr-twin"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/img/machine.png",
    alt: "Digital twin"
  }), /*#__PURE__*/React.createElement("div", {
    className: "cr-twin__grid"
  }), /*#__PURE__*/React.createElement("div", {
    className: "cr-twin__hud cr-twin__hud--tl"
  }, /*#__PURE__*/React.createElement(Tag, null, "Digital twin \xB7 live")), /*#__PURE__*/React.createElement("div", {
    className: "cr-twin__hud cr-twin__hud--tr"
  }, /*#__PURE__*/React.createElement(MonoLabel, {
    tone: "strong"
  }, "CAM-01 \xB7 30fps")), /*#__PURE__*/React.createElement("div", {
    className: "cr-twin__hud cr-twin__hud--bl"
  }, /*#__PURE__*/React.createElement(MonoLabel, {
    tick: true,
    tone: "accent"
  }, m.task)), /*#__PURE__*/React.createElement("div", {
    className: "cr-twin__hud cr-twin__hud--br"
  }, /*#__PURE__*/React.createElement(MonoLabel, {
    tone: "strong"
  }, m.speed))), /*#__PURE__*/React.createElement("div", {
    className: "cr-tele"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cr-tele__metrics"
  }, /*#__PURE__*/React.createElement(MetricTile, {
    label: "Battery",
    value: m.battery,
    unit: "%"
  }), /*#__PURE__*/React.createElement(MetricTile, {
    label: "Payload",
    value: "18.4",
    unit: "t"
  })), /*#__PURE__*/React.createElement("div", {
    className: "cr-panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cr-panel__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cr-panel__title"
  }, "Subsystems"), /*#__PURE__*/React.createElement(Badge, {
    variant: "ok"
  }, "Nominal")), /*#__PURE__*/React.createElement("div", {
    className: "cr-tele__bars"
  }, /*#__PURE__*/React.createElement(ProgressBar, {
    label: "Battery",
    value: m.battery,
    tone: m.battery < 30 ? "warn" : "ok"
  }), /*#__PURE__*/React.createElement(ProgressBar, {
    label: "Hydraulics",
    value: 88,
    tone: "ok"
  }), /*#__PURE__*/React.createElement(ProgressBar, {
    label: "Thermal load",
    value: m.status === "critical" ? 92 : 54,
    tone: m.status === "critical" ? "critical" : "default"
  }), /*#__PURE__*/React.createElement(ProgressBar, {
    label: "Comms signal",
    value: 96,
    tone: "ok"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "cr-panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cr-panel__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cr-panel__title"
  }, "Task queue"), /*#__PURE__*/React.createElement("span", {
    className: "cr-panel__meta"
  }, "3 queued")), /*#__PURE__*/React.createElement("ol", {
    className: "cr-queue"
  }, /*#__PURE__*/React.createElement("li", {
    className: "is-active"
  }, /*#__PURE__*/React.createElement("span", null, "01"), " Haul cycle \u2014 face 3 \u2192 crusher"), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", null, "02"), " Reposition \u2014 bay B4"), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", null, "03"), " Return to charge dock"))))));
}
window.CR_MachineDetail = MachineDetail;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/control_room/MachineDetail.jsx", error: String((e && e.message) || e) }); }

// ui_kits/control_room/data.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Control Room — shared mock data + Lucide-derived icon set.
// Icons use Lucide's own SVG paths (2px stroke, square caps) to match
// the HIVE rectilinear geometry. Exported to window for sibling screens.

function Icon({
  children,
  size = 20,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "square",
    strokeLinejoin: "miter"
  }, rest), children);
}
const I = {
  grid: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "3",
    width: "7",
    height: "7"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14",
    y: "3",
    width: "7",
    height: "7"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14",
    y: "14",
    width: "7",
    height: "7"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "14",
    width: "7",
    height: "7"
  })),
  truck: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M14 18V6H2v12M14 9h4l4 4v5h-6"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "6.5",
    cy: "18.5",
    r: "1.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "17.5",
    cy: "18.5",
    r: "1.5"
  })),
  route: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("circle", {
    cx: "6",
    cy: "19",
    r: "2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "18",
    cy: "5",
    r: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 19h7a4 4 0 0 0 0-8H9a4 4 0 0 1 0-8h7"
  })),
  alert: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M12 3 2 20h20L12 3z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 10v4M12 17h.01"
  })),
  map: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 4v14M15 6v14"
  })),
  settings: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M12 3v3M12 18v3M21 12h-3M6 12H3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "3"
  })),
  search: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m21 21-4.3-4.3"
  })),
  bell: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M13.7 21a2 2 0 0 1-3.4 0"
  })),
  battery: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("rect", {
    x: "2",
    y: "7",
    width: "16",
    height: "10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M22 11v2"
  })),
  pause: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("rect", {
    x: "6",
    y: "5",
    width: "4",
    height: "14"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14",
    y: "5",
    width: "4",
    height: "14"
  })),
  play: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M6 4l14 8-14 8V4z"
  })),
  chevL: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "m15 18-6-6 6-6"
  })),
  gauge: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M12 14 16 9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3.4 18a9 9 0 1 1 17.2 0"
  })),
  signal: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M2 20h.01M7 20v-4M12 20v-8M17 20V8M22 4v16"
  }))
};
const MACHINES = [{
  id: "HV-04",
  type: "Loader",
  zone: "B · Tunnel-3",
  status: "ok",
  battery: 82,
  task: "Haul cycle 14/40",
  speed: "6.2 km/h"
}, {
  id: "HV-07",
  type: "Haul truck",
  zone: "A · Pit floor",
  status: "ok",
  battery: 64,
  task: "Transit to dump",
  speed: "11.0 km/h"
}, {
  id: "HV-02",
  type: "Forklift",
  zone: "Warehouse W2",
  status: "warn",
  battery: 28,
  task: "Charging soon",
  speed: "0.0 km/h"
}, {
  id: "HV-11",
  type: "Loader",
  zone: "B · Tunnel-3",
  status: "ok",
  battery: 91,
  task: "Haul cycle 9/40",
  speed: "5.8 km/h"
}, {
  id: "HV-09",
  type: "Grader",
  zone: "Access road",
  status: "critical",
  battery: 47,
  task: "Halted — obstacle",
  speed: "0.0 km/h"
}, {
  id: "HV-15",
  type: "Haul truck",
  zone: "A · Pit floor",
  status: "idle",
  battery: 100,
  task: "Standby",
  speed: "0.0 km/h"
}];
Object.assign(window, {
  CR_Icon: Icon,
  CR_I: I,
  CR_MACHINES: MACHINES
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/control_room/data.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Header.jsx
try { (() => {
// Marketing — site header + hero.
function SiteHeader() {
  const {
    HiveDesignSystem_ca8e5e: DS
  } = window;
  const {
    Button
  } = DS;
  const links = ["Platform", "Machines", "Industries", "Company"];
  return /*#__PURE__*/React.createElement("header", {
    className: "mk-header"
  }, /*#__PURE__*/React.createElement("a", {
    className: "mk-header__logo",
    href: "#"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-lockup-navy.svg",
    alt: "HIVE"
  })), /*#__PURE__*/React.createElement("nav", {
    className: "mk-header__nav"
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#"
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "mk-header__cta"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    as: "a",
    href: "#"
  }, "Sign in"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm",
    as: "a",
    href: "#"
  }, "Book a demo")));
}
function Hero() {
  const {
    HiveDesignSystem_ca8e5e: DS,
    MK_I: I
  } = window;
  const {
    Button,
    MonoLabel,
    StatusDot
  } = DS;
  return /*#__PURE__*/React.createElement("section", {
    className: "mk-hero",
    "data-surface": "dark"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-hero__grid"
  }), /*#__PURE__*/React.createElement("img", {
    className: "mk-hero__img",
    src: "../../assets/img/control-room.png",
    alt: "HIVE control room"
  }), /*#__PURE__*/React.createElement("div", {
    className: "mk-hero__inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-hero__copy"
  }, /*#__PURE__*/React.createElement(MonoLabel, {
    tick: true,
    tone: "accent"
  }, "Industrial Machine Intelligence"), /*#__PURE__*/React.createElement("h1", {
    className: "mk-hero__head"
  }, "One control room.", /*#__PURE__*/React.createElement("br", null), "Limitless reach."), /*#__PURE__*/React.createElement("p", {
    className: "mk-hero__sub"
  }, "HIVE is the autonomy layer for heavy industrial fleets. Loaders, haul trucks, graders and forklifts run themselves \u2014 coordinated, supervised, and accountable from a single console."), /*#__PURE__*/React.createElement("div", {
    className: "mk-hero__actions"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    size: "lg",
    as: "a",
    href: "#",
    iconRight: /*#__PURE__*/React.createElement(I.arrow, {
      size: 18
    })
  }, "Book a demo"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg",
    as: "a",
    href: "#"
  }, "See the platform"))), /*#__PURE__*/React.createElement("div", {
    className: "mk-hero__panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-hero__panelhead"
  }, /*#__PURE__*/React.createElement("span", null, "[ LIVE FLEET ]"), /*#__PURE__*/React.createElement(StatusDot, {
    status: "ok"
  }, "Operational")), /*#__PURE__*/React.createElement("div", {
    className: "mk-hero__stat"
  }, /*#__PURE__*/React.createElement("b", null, "14"), /*#__PURE__*/React.createElement("span", null, "Machines autonomous now")), /*#__PURE__*/React.createElement("div", {
    className: "mk-hero__stat"
  }, /*#__PURE__*/React.createElement("b", null, "99.2%"), /*#__PURE__*/React.createElement("span", null, "Fleet uptime, trailing 30d")), /*#__PURE__*/React.createElement("div", {
    className: "mk-hero__stat"
  }, /*#__PURE__*/React.createElement("b", null, "4"), /*#__PURE__*/React.createElement("span", null, "Live sites \xB7 pits, tunnels, roads, yards")))));
}
window.MK_SiteHeader = SiteHeader;
window.MK_Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Sections.jsx
try { (() => {
// Marketing — capability, industries, statement, footer sections.
function Capabilities() {
  const {
    MK_I: I,
    HiveDesignSystem_ca8e5e: DS
  } = window;
  const {
    MonoLabel
  } = DS;
  const items = [{
    icon: I.eye,
    t: "Perceive",
    d: "Every machine builds a live digital twin of its surroundings — terrain, obstacles, people, peers."
  }, {
    icon: I.cpu,
    t: "Decide",
    d: "On-board autonomy plans haul cycles, routes and handoffs, and re-plans the moment conditions change."
  }, {
    icon: I.layers,
    t: "Coordinate",
    d: "Fleets negotiate right-of-way and sequencing between themselves. No two machines wait on the same task."
  }, {
    icon: I.radio,
    t: "Supervise",
    d: "One operator oversees the whole fleet, stepping in by exception — not by the machine."
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "mk-cap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-section__head"
  }, /*#__PURE__*/React.createElement(MonoLabel, {
    tick: true,
    tone: "accent"
  }, "The platform"), /*#__PURE__*/React.createElement("h2", null, "From single-operator constraint", /*#__PURE__*/React.createElement("br", null), "to fleet-scale capability.")), /*#__PURE__*/React.createElement("div", {
    className: "mk-cap__grid"
  }, items.map((it, i) => {
    const Ico = it.icon;
    return /*#__PURE__*/React.createElement("div", {
      key: it.t,
      className: "mk-cap__tile"
    }, /*#__PURE__*/React.createElement("span", {
      className: "mk-cap__num"
    }, "0", i + 1), /*#__PURE__*/React.createElement(Ico, {
      size: 28
    }), /*#__PURE__*/React.createElement("h3", null, it.t), /*#__PURE__*/React.createElement("p", null, it.d));
  })));
}
function Industries() {
  const {
    MK_I: I,
    HiveDesignSystem_ca8e5e: DS
  } = window;
  const {
    MonoLabel
  } = DS;
  const rows = [{
    icon: I.mountain,
    t: "Pits & quarries",
    d: "Continuous haul cycles on loaders and rigid trucks."
  }, {
    icon: I.tunnel,
    t: "Tunnelling",
    d: "Muck-out and supply runs in confined, GPS-denied drives."
  }, {
    icon: I.road,
    t: "Roads & infrastructure",
    d: "Grading, compaction and material transport on active sites."
  }, {
    icon: I.box,
    t: "Warehousing",
    d: "Forklift and reach-truck fleets running lights-out."
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "mk-ind",
    "data-surface": "dark"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-section__head"
  }, /*#__PURE__*/React.createElement(MonoLabel, {
    tick: true,
    tone: "accent"
  }, "Where HIVE runs"), /*#__PURE__*/React.createElement("h2", null, "Built for the machines", /*#__PURE__*/React.createElement("br", null), "that move the physical world.")), /*#__PURE__*/React.createElement("div", {
    className: "mk-ind__rows"
  }, rows.map(r => {
    const Ico = r.icon;
    return /*#__PURE__*/React.createElement("div", {
      key: r.t,
      className: "mk-ind__row"
    }, /*#__PURE__*/React.createElement(Ico, {
      size: 26
    }), /*#__PURE__*/React.createElement("div", {
      className: "mk-ind__txt"
    }, /*#__PURE__*/React.createElement("h3", null, r.t), /*#__PURE__*/React.createElement("p", null, r.d)), /*#__PURE__*/React.createElement("span", {
      className: "mk-ind__plus"
    }, "+"));
  })));
}
function Statement() {
  return /*#__PURE__*/React.createElement("section", {
    className: "mk-statement"
  }, /*#__PURE__*/React.createElement("p", {
    className: "mk-statement__crumb"
  }, "[ WHY IT MATTERS ]"), /*#__PURE__*/React.createElement("blockquote", null, "Machines take the frame without operators \u2014", /*#__PURE__*/React.createElement("br", null), "because they don't need them."), /*#__PURE__*/React.createElement("p", {
    className: "mk-statement__by"
  }, "The capability isn't a faster machine. It's removing the one-operator-per-machine ceiling entirely."));
}
function CTAFooter() {
  const {
    HiveDesignSystem_ca8e5e: DS,
    MK_I: I
  } = window;
  const {
    Button
  } = DS;
  return /*#__PURE__*/React.createElement("footer", {
    className: "mk-footer",
    "data-surface": "dark"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-footer__cta"
  }, /*#__PURE__*/React.createElement("h2", null, "See your fleet run itself."), /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    size: "lg",
    as: "a",
    href: "#",
    iconRight: /*#__PURE__*/React.createElement(I.arrow, {
      size: 18
    })
  }, "Book a demo")), /*#__PURE__*/React.createElement("div", {
    className: "mk-footer__cols"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mk-footer__brand"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-lockup-white.svg",
    alt: "HIVE"
  }), /*#__PURE__*/React.createElement("p", null, "Industrial machine intelligence. Oslo, Norway.")), /*#__PURE__*/React.createElement("div", {
    className: "mk-footer__links"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", null, "Platform"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Perception"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Autonomy"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Control room")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", null, "Company"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "About"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Careers"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Contact")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", null, "Industries"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Mining"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Tunnelling"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "Warehousing")))), /*#__PURE__*/React.createElement("div", {
    className: "mk-footer__legal"
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 HIVE Autonomy AS"), /*#__PURE__*/React.createElement("span", null, "hiveautonomy.no")));
}
Object.assign(window, {
  MK_Capabilities: Capabilities,
  MK_Industries: Industries,
  MK_Statement: Statement,
  MK_CTAFooter: CTAFooter
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Sections.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/data.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Marketing — shared icon set (Lucide-geometry) + nav config.
function MIcon({
  children,
  size = 24,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.75",
    strokeLinecap: "square",
    strokeLinejoin: "miter"
  }, rest), children);
}
const MI = {
  cpu: p => /*#__PURE__*/React.createElement(MIcon, p, /*#__PURE__*/React.createElement("rect", {
    x: "5",
    y: "5",
    width: "14",
    height: "14"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "9",
    y: "9",
    width: "6",
    height: "6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"
  })),
  eye: p => /*#__PURE__*/React.createElement(MIcon, p, /*#__PURE__*/React.createElement("path", {
    d: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "3"
  })),
  layers: p => /*#__PURE__*/React.createElement(MIcon, p, /*#__PURE__*/React.createElement("path", {
    d: "M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
  })),
  radio: p => /*#__PURE__*/React.createElement(MIcon, p, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4"
  })),
  mountain: p => /*#__PURE__*/React.createElement(MIcon, p, /*#__PURE__*/React.createElement("path", {
    d: "m8 3 4 8 5-5 5 14H2L8 3z"
  })),
  tunnel: p => /*#__PURE__*/React.createElement(MIcon, p, /*#__PURE__*/React.createElement("path", {
    d: "M4 20V12a8 8 0 0 1 16 0v8M9 20v-6a3 3 0 0 1 6 0v6"
  })),
  road: p => /*#__PURE__*/React.createElement(MIcon, p, /*#__PURE__*/React.createElement("path", {
    d: "M4 22 8 2M20 22 16 2M12 6v3M12 13v3"
  })),
  box: p => /*#__PURE__*/React.createElement(MIcon, p, /*#__PURE__*/React.createElement("path", {
    d: "M21 8 12 3 3 8v8l9 5 9-5V8zM3 8l9 5 9-5M12 13v8"
  })),
  arrow: p => /*#__PURE__*/React.createElement(MIcon, p, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14M13 6l6 6-6 6"
  }))
};
Object.assign(window, {
  MK_Icon: MIcon,
  MK_I: MI
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/data.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.StatusDot = __ds_scope.StatusDot;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.MetricTile = __ds_scope.MetricTile;

__ds_ns.MonoLabel = __ds_scope.MonoLabel;

__ds_ns.ProgressBar = __ds_scope.ProgressBar;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
