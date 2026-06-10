Transient dark notification with a status left-rule.

```jsx
<Toast status="ok" title="Dispatch" onClose={dismiss}>Loader LDR-04 routed to Dock B.</Toast>
<Toast status="critical" title="Fault">Obstruction on Tunnel 4.</Toast>
```

`status`: `default | ok | warn | critical` (sets the left rule color). Always navy surface.
