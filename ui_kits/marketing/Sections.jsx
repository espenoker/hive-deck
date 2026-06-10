// Marketing — capability, industries, statement, footer sections.
function Capabilities() {
  const { MK_I: I, HiveDesignSystem_ca8e5e: DS } = window;
  const { MonoLabel } = DS;
  const items = [
    { icon: I.eye, t: "Perceive", d: "Every machine builds a live digital twin of its surroundings — terrain, obstacles, people, peers." },
    { icon: I.cpu, t: "Decide", d: "On-board autonomy plans haul cycles, routes and handoffs, and re-plans the moment conditions change." },
    { icon: I.layers, t: "Coordinate", d: "Fleets negotiate right-of-way and sequencing between themselves. No two machines wait on the same task." },
    { icon: I.radio, t: "Supervise", d: "One operator oversees the whole fleet, stepping in by exception — not by the machine." },
  ];
  return (
    <section className="mk-cap">
      <div className="mk-section__head">
        <MonoLabel tick tone="accent">The platform</MonoLabel>
        <h2>From single-operator constraint<br/>to fleet-scale capability.</h2>
      </div>
      <div className="mk-cap__grid">
        {items.map((it, i) => {
          const Ico = it.icon;
          return (
            <div key={it.t} className="mk-cap__tile">
              <span className="mk-cap__num">0{i + 1}</span>
              <Ico size={28} />
              <h3>{it.t}</h3>
              <p>{it.d}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Industries() {
  const { MK_I: I, HiveDesignSystem_ca8e5e: DS } = window;
  const { MonoLabel } = DS;
  const rows = [
    { icon: I.mountain, t: "Pits & quarries", d: "Continuous haul cycles on loaders and rigid trucks." },
    { icon: I.tunnel, t: "Tunnelling", d: "Muck-out and supply runs in confined, GPS-denied drives." },
    { icon: I.road, t: "Roads & infrastructure", d: "Grading, compaction and material transport on active sites." },
    { icon: I.box, t: "Warehousing", d: "Forklift and reach-truck fleets running lights-out." },
  ];
  return (
    <section className="mk-ind" data-surface="dark">
      <div className="mk-section__head">
        <MonoLabel tick tone="accent">Where HIVE runs</MonoLabel>
        <h2>Built for the machines<br/>that move the physical world.</h2>
      </div>
      <div className="mk-ind__rows">
        {rows.map((r) => {
          const Ico = r.icon;
          return (
            <div key={r.t} className="mk-ind__row">
              <Ico size={26} />
              <div className="mk-ind__txt"><h3>{r.t}</h3><p>{r.d}</p></div>
              <span className="mk-ind__plus">+</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Statement() {
  return (
    <section className="mk-statement">
      <p className="mk-statement__crumb">[ WHY IT MATTERS ]</p>
      <blockquote>Machines take the frame without operators —<br/>because they don't need them.</blockquote>
      <p className="mk-statement__by">The capability isn't a faster machine. It's removing the one-operator-per-machine ceiling entirely.</p>
    </section>
  );
}

function CTAFooter() {
  const { HiveDesignSystem_ca8e5e: DS, MK_I: I } = window;
  const { Button } = DS;
  return (
    <footer className="mk-footer" data-surface="dark">
      <div className="mk-footer__cta">
        <h2>See your fleet run itself.</h2>
        <Button variant="accent" size="lg" as="a" href="#" iconRight={<I.arrow size={18}/>}>Book a demo</Button>
      </div>
      <div className="mk-footer__cols">
        <div className="mk-footer__brand">
          <img src="../../assets/logo-lockup-white.svg" alt="HIVE" />
          <p>Industrial machine intelligence. Oslo, Norway.</p>
        </div>
        <div className="mk-footer__links">
          <div><span>Platform</span><a href="#">Perception</a><a href="#">Autonomy</a><a href="#">Control room</a></div>
          <div><span>Company</span><a href="#">About</a><a href="#">Careers</a><a href="#">Contact</a></div>
          <div><span>Industries</span><a href="#">Mining</a><a href="#">Tunnelling</a><a href="#">Warehousing</a></div>
        </div>
      </div>
      <div className="mk-footer__legal">
        <span>© 2026 HIVE Autonomy AS</span>
        <span>hiveautonomy.no</span>
      </div>
    </footer>
  );
}
Object.assign(window, { MK_Capabilities: Capabilities, MK_Industries: Industries, MK_Statement: Statement, MK_CTAFooter: CTAFooter });
