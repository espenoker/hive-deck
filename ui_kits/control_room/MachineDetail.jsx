// Control Room — single machine detail / supervision view.
function MachineDetail({ machineId, onBack, onHalt }) {
  const { HiveDesignSystem_ca8e5e: DS, CR_I: I, CR_MACHINES: MACHINES } = window;
  const { Button, StatusDot, Tag, MonoLabel, ProgressBar, MetricTile, Badge } = DS;
  const m = MACHINES.find((x) => x.id === machineId) || MACHINES[0];
  const running = m.status === "ok";
  return (
    <div className="cr-detail">
      <div className="cr-detail__bar">
        <button className="cr-back" onClick={onBack}><I.chevL size={18} /> Fleet</button>
        <div className="cr-detail__id">
          <h2>{m.id}</h2>
          <span className="cr-detail__type">{m.type} · {m.zone}</span>
        </div>
        <StatusDot status={m.status} pulse={m.status === "warn"}>
          {m.status === "ok" ? "Autonomous" : m.status === "warn" ? "Charging" : m.status === "critical" ? "Halted" : "Standby"}
        </StatusDot>
        <div className="cr-detail__controls">
          <Button variant="secondary" iconLeft={running ? <I.pause size={16}/> : <I.play size={16}/>}>
            {running ? "Pause" : "Resume"}
          </Button>
          <Button variant="accent" onClick={onHalt} iconLeft={<I.alert size={16}/>}>Halt</Button>
        </div>
      </div>

      <div className="cr-detail__grid">
        {/* Digital twin / camera feed */}
        <div className="cr-twin">
          <img src="../../assets/img/machine.png" alt="Digital twin" />
          <div className="cr-twin__grid" />
          <div className="cr-twin__hud cr-twin__hud--tl"><Tag>Digital twin · live</Tag></div>
          <div className="cr-twin__hud cr-twin__hud--tr"><MonoLabel tone="strong">CAM-01 · 30fps</MonoLabel></div>
          <div className="cr-twin__hud cr-twin__hud--bl"><MonoLabel tick tone="accent">{m.task}</MonoLabel></div>
          <div className="cr-twin__hud cr-twin__hud--br"><MonoLabel tone="strong">{m.speed}</MonoLabel></div>
        </div>

        {/* Telemetry rail */}
        <div className="cr-tele">
          <div className="cr-tele__metrics">
            <MetricTile label="Battery" value={m.battery} unit="%" />
            <MetricTile label="Payload" value="18.4" unit="t" />
          </div>
          <div className="cr-panel">
            <div className="cr-panel__head"><span className="cr-panel__title">Subsystems</span><Badge variant="ok">Nominal</Badge></div>
            <div className="cr-tele__bars">
              <ProgressBar label="Battery" value={m.battery} tone={m.battery < 30 ? "warn" : "ok"} />
              <ProgressBar label="Hydraulics" value={88} tone="ok" />
              <ProgressBar label="Thermal load" value={m.status === "critical" ? 92 : 54} tone={m.status === "critical" ? "critical" : "default"} />
              <ProgressBar label="Comms signal" value={96} tone="ok" />
            </div>
          </div>
          <div className="cr-panel">
            <div className="cr-panel__head"><span className="cr-panel__title">Task queue</span><span className="cr-panel__meta">3 queued</span></div>
            <ol className="cr-queue">
              <li className="is-active"><span>01</span> Haul cycle — face 3 → crusher</li>
              <li><span>02</span> Reposition — bay B4</li>
              <li><span>03</span> Return to charge dock</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
window.CR_MachineDetail = MachineDetail;
