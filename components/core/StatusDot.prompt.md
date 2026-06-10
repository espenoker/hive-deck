Square status marker with an uppercase mono label — the primary way HIVE shows machine/fleet state.

```jsx
<StatusDot status="ok" pulse>Operational</StatusDot>
<StatusDot status="critical">Halt — obstruction</StatusDot>
<StatusDot status="idle">Standby</StatusDot>
```

Status: `ok` (teal), `warn` (amber), `critical` (Hive Red), `idle` (faint). `pulse` adds a live opacity pulse. Marker is a sharp square, not a circle.
