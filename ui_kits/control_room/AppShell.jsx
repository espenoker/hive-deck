// Control Room — persistent app chrome: sidebar rail + top bar.
function AppShell({ nav, onNav, title, sub, actions, children }) {
  const { CR_I: I } = window;
  const navItems = [
    { id: "fleet", label: "Fleet", icon: I.grid },
    { id: "map", label: "Map", icon: I.map },
    { id: "tasks", label: "Tasks", icon: I.route },
    { id: "alerts", label: "Alerts", icon: I.alert, badge: 2 },
    { id: "machines", label: "Machines", icon: I.truck },
  ];
  return (
    <div className="cr-shell">
      <aside className="cr-rail">
        <div className="cr-rail__logo">
          <img src="../../assets/logo-symbol-white.svg" alt="HIVE" />
        </div>
        <nav className="cr-rail__nav">
          {navItems.map((n) => {
            const Ico = n.icon;
            const active = nav === n.id;
            return (
              <button key={n.id} className={"cr-navbtn" + (active ? " is-active" : "")}
                onClick={() => onNav && onNav(n.id)} title={n.label}>
                <Ico size={22} />
                {n.badge && <span className="cr-navbtn__badge">{n.badge}</span>}
                <span className="cr-navbtn__label">{n.label}</span>
              </button>
            );
          })}
        </nav>
        <button className="cr-navbtn" title="Settings"><I.settings size={22} /><span className="cr-navbtn__label">Config</span></button>
      </aside>

      <div className="cr-main">
        <header className="cr-top">
          <div className="cr-top__title">
            <div className="cr-top__crumb">[ CONTROL ROOM ]</div>
            <h1>{title}</h1>
            {sub && <span className="cr-top__sub">{sub}</span>}
          </div>
          <div className="cr-top__search">
            <I.search size={16} />
            <input placeholder="Search machines, zones, tasks…" />
          </div>
          <div className="cr-top__actions">
            {actions}
            <button className="cr-icobtn" title="Alerts"><I.bell size={18} /><span className="cr-icobtn__dot" /></button>
            <div className="cr-op">
              <span className="cr-op__name">A. Solberg</span>
              <span className="cr-op__role">Supervisor</span>
            </div>
          </div>
        </header>
        <div className="cr-canvas">{children}</div>
      </div>
    </div>
  );
}
window.CR_AppShell = AppShell;
