// Marketing — site header + hero.
function SiteHeader() {
  const { HiveDesignSystem_ca8e5e: DS } = window;
  const { Button } = DS;
  const links = ["Platform", "Machines", "Industries", "Company"];
  return (
    <header className="mk-header">
      <a className="mk-header__logo" href="#"><img src="../../assets/logo-lockup-navy.svg" alt="HIVE" /></a>
      <nav className="mk-header__nav">
        {links.map((l) => <a key={l} href="#">{l}</a>)}
      </nav>
      <div className="mk-header__cta">
        <Button variant="ghost" size="sm" as="a" href="#">Sign in</Button>
        <Button variant="primary" size="sm" as="a" href="#">Book a demo</Button>
      </div>
    </header>
  );
}

function Hero() {
  const { HiveDesignSystem_ca8e5e: DS, MK_I: I } = window;
  const { Button, MonoLabel, StatusDot } = DS;
  return (
    <section className="mk-hero" data-surface="dark">
      <div className="mk-hero__grid" />
      <img className="mk-hero__img" src="../../assets/img/control-room.png" alt="HIVE control room" />
      <div className="mk-hero__inner">
        <div className="mk-hero__copy">
          <MonoLabel tick tone="accent">Industrial Machine Intelligence</MonoLabel>
          <h1 className="mk-hero__head">One control room.<br/>Limitless reach.</h1>
          <p className="mk-hero__sub">HIVE is the autonomy layer for heavy industrial fleets. Loaders, haul
            trucks, graders and forklifts run themselves — coordinated, supervised, and accountable from a
            single console.</p>
          <div className="mk-hero__actions">
            <Button variant="accent" size="lg" as="a" href="#" iconRight={<I.arrow size={18}/>}>Book a demo</Button>
            <Button variant="secondary" size="lg" as="a" href="#">See the platform</Button>
          </div>
        </div>
        <div className="mk-hero__panel">
          <div className="mk-hero__panelhead"><span>[ LIVE FLEET ]</span><StatusDot status="ok">Operational</StatusDot></div>
          <div className="mk-hero__stat"><b>14</b><span>Machines autonomous now</span></div>
          <div className="mk-hero__stat"><b>99.2%</b><span>Fleet uptime, trailing 30d</span></div>
          <div className="mk-hero__stat"><b>4</b><span>Live sites · pits, tunnels, roads, yards</span></div>
        </div>
      </div>
    </section>
  );
}
window.MK_SiteHeader = SiteHeader;
window.MK_Hero = Hero;
