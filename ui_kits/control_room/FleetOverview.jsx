// Control Room — Fleet overview dashboard.
function FleetOverview({ onOpenMachine }) {
  const { HiveDesignSystem_ca8e5e: DS, CR_I: I, CR_MACHINES: MACHINES } = window;
  const { MetricTile, StatusDot, Tag, Badge, ProgressBar, Button } = DS;
  return (
    <div className="cr-overview">
      {/* Left column: metrics + map */}
      <div className="cr-overview__left">
        <div className="cr-metrics">
          <MetricTile label="Active machines" value="14" delta="+2 today" deltaDir="up" />
          <MetricTile label="Fleet uptime" value="99.2" unit="%" delta="+0.4" deltaDir="up" />
          <MetricTile label="Tonnes moved" value="3.4" unit="kt" delta="+180t" deltaDir="up" />
          <MetricTile label="Interventions" value="3" delta="-5 wk" deltaDir="down" />
        </div>

        <div className="cr-map">
          <img className="cr-map__img" src="../../assets/img/fleet.png" alt="Live fleet map" />
          <div className="cr-map__grid" />
          <div className="cr-map__head">
            <Tag>Live zone map · Site 01</Tag>
            <div className="cr-map__legend">
              <StatusDot status="ok">Running</StatusDot>
              <StatusDot status="warn">Charging</StatusDot>
              <StatusDot status="critical">Halted</StatusDot>
            </div>
          </div>
          <div className="cr-pin" style={{ left: "28%", top: "44%" }} data-s="ok"><span>HV-04</span></div>
          <div className="cr-pin" style={{ left: "55%", top: "62%" }} data-s="ok"><span>HV-07</span></div>
          <div className="cr-pin" style={{ left: "70%", top: "30%" }} data-s="critical"><span>HV-09</span></div>
          <div className="cr-pin" style={{ left: "44%", top: "24%" }} data-s="warn"><span>HV-02</span></div>
        </div>
      </div>

      {/* Right column: alerts + fleet list */}
      <div className="cr-overview__right">
        <div className="cr-panel">
          <div className="cr-panel__head">
            <span className="cr-panel__title">Active alerts</span>
            <Badge variant="critical">2</Badge>
          </div>
          <div className="cr-alert" data-s="critical">
            <I.alert size={18} />
            <div><strong>HV-09 halted</strong><span>Obstacle on access road · operator review</span></div>
            <Button size="sm" variant="accent">View</Button>
          </div>
          <div className="cr-alert" data-s="warn">
            <I.battery size={18} />
            <div><strong>HV-02 low battery</strong><span>28% · charging in 4 min</span></div>
            <Button size="sm" variant="secondary">Track</Button>
          </div>
        </div>

        <div className="cr-panel cr-panel--grow">
          <div className="cr-panel__head">
            <span className="cr-panel__title">Fleet</span>
            <span className="cr-panel__meta">{MACHINES.length} machines</span>
          </div>
          <div className="cr-list">
            {MACHINES.map((m) => (
              <button key={m.id} className="cr-row" onClick={() => onOpenMachine && onOpenMachine(m.id)}>
                <span className="cr-row__id">{m.id}</span>
                <span className="cr-row__main">
                  <span className="cr-row__type">{m.type}</span>
                  <span className="cr-row__zone">{m.zone}</span>
                </span>
                <span className="cr-row__bat">
                  <I.battery size={14} /> {m.battery}%
                </span>
                <StatusDot status={m.status} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
window.CR_FleetOverview = FleetOverview;
