// Control Room — shared mock data + Lucide-derived icon set.
// Icons use Lucide's own SVG paths (2px stroke, square caps) to match
// the HIVE rectilinear geometry. Exported to window for sibling screens.

function Icon({ children, size = 20, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" {...rest}>
      {children}
    </svg>
  );
}
const I = {
  grid:   (p) => <Icon {...p}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></Icon>,
  truck:  (p) => <Icon {...p}><path d="M14 18V6H2v12M14 9h4l4 4v5h-6"/><circle cx="6.5" cy="18.5" r="1.5"/><circle cx="17.5" cy="18.5" r="1.5"/></Icon>,
  route:  (p) => <Icon {...p}><circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a4 4 0 0 0 0-8H9a4 4 0 0 1 0-8h7"/></Icon>,
  alert:  (p) => <Icon {...p}><path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17h.01"/></Icon>,
  map:    (p) => <Icon {...p}><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/></Icon>,
  settings:(p)=> <Icon {...p}><path d="M12 3v3M12 18v3M21 12h-3M6 12H3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/><circle cx="12" cy="12" r="3"/></Icon>,
  search: (p) => <Icon {...p}><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></Icon>,
  bell:   (p) => <Icon {...p}><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></Icon>,
  battery:(p) => <Icon {...p}><rect x="2" y="7" width="16" height="10"/><path d="M22 11v2"/></Icon>,
  pause:  (p) => <Icon {...p}><rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/></Icon>,
  play:   (p) => <Icon {...p}><path d="M6 4l14 8-14 8V4z"/></Icon>,
  chevL:  (p) => <Icon {...p}><path d="m15 18-6-6 6-6"/></Icon>,
  gauge:  (p) => <Icon {...p}><path d="M12 14 16 9"/><path d="M3.4 18a9 9 0 1 1 17.2 0"/></Icon>,
  signal: (p) => <Icon {...p}><path d="M2 20h.01M7 20v-4M12 20v-8M17 20V8M22 4v16"/></Icon>,
};

const MACHINES = [
  { id: "HV-04", type: "Loader",    zone: "B · Tunnel-3", status: "ok",       battery: 82, task: "Haul cycle 14/40", speed: "6.2 km/h" },
  { id: "HV-07", type: "Haul truck", zone: "A · Pit floor", status: "ok",      battery: 64, task: "Transit to dump", speed: "11.0 km/h" },
  { id: "HV-02", type: "Forklift",  zone: "Warehouse W2", status: "warn",      battery: 28, task: "Charging soon",   speed: "0.0 km/h" },
  { id: "HV-11", type: "Loader",    zone: "B · Tunnel-3", status: "ok",        battery: 91, task: "Haul cycle 9/40",  speed: "5.8 km/h" },
  { id: "HV-09", type: "Grader",    zone: "Access road",  status: "critical",  battery: 47, task: "Halted — obstacle", speed: "0.0 km/h" },
  { id: "HV-15", type: "Haul truck", zone: "A · Pit floor", status: "idle",    battery: 100, task: "Standby",         speed: "0.0 km/h" },
];

Object.assign(window, { CR_Icon: Icon, CR_I: I, CR_MACHINES: MACHINES });
