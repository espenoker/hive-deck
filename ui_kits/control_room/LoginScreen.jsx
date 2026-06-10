// Control Room — Login / access screen.
function LoginScreen({ onEnter }) {
  const { HiveDesignSystem_ca8e5e: DS, CR_I: I } = window;
  const { Button, Input, MonoLabel } = DS;
  return (
    <div className="cr-login" data-surface="dark">
      <div className="cr-login__brand">
        <img className="cr-login__mark" src="../../assets/logo-lockup-white.svg" alt="HIVE" />
        <div className="cr-login__tag"><MonoLabel tick tone="accent">Industrial Machine Intelligence</MonoLabel></div>
        <h2 className="cr-login__head">One control room.<br/>Limitless reach.</h2>
        <p className="cr-login__copy">Supervise autonomous fleets across pits, tunnels, roads and
          warehouses from a single console. Machines coordinate. You decide.</p>
        <div className="cr-login__stats">
          <div><span className="cr-login__num">14</span><span className="cr-login__lbl">Active machines</span></div>
          <div><span className="cr-login__num">99.2%</span><span className="cr-login__lbl">Fleet uptime</span></div>
          <div><span className="cr-login__num">4</span><span className="cr-login__lbl">Live zones</span></div>
        </div>
      </div>
      <div className="cr-login__panel">
        <div className="cr-login__card">
          <div className="cr-login__crumb">[ OPERATOR ACCESS ]</div>
          <h3>Sign in</h3>
          <form className="cr-login__form" onSubmit={(e) => { e.preventDefault(); onEnter && onEnter(); }}>
            <Input label="Operator ID" placeholder="solberg.a" defaultValue="solberg.a" required />
            <Input label="Access key" type="password" defaultValue="••••••••••" required />
            <label className="cr-login__remember">
              <input type="checkbox" defaultChecked /> Keep this station signed in
            </label>
            <Button variant="primary" size="lg" block type="submit" iconRight={<I.chevL size={18} style={{transform:"rotate(180deg)"}}/>}>
              Enter control room
            </Button>
          </form>
          <div className="cr-login__foot">
            <span>hiveautonomy.no</span>
            <span>Station · OSL-CR-02</span>
          </div>
        </div>
      </div>
    </div>
  );
}
window.CR_LoginScreen = LoginScreen;
