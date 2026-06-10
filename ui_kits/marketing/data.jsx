// Marketing — shared icon set (Lucide-geometry) + nav config.
function MIcon({ children, size = 24, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter" {...rest}>
      {children}
    </svg>
  );
}
const MI = {
  cpu:    (p) => <MIcon {...p}><rect x="5" y="5" width="14" height="14"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></MIcon>,
  eye:    (p) => <MIcon {...p}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></MIcon>,
  layers: (p) => <MIcon {...p}><path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></MIcon>,
  radio:  (p) => <MIcon {...p}><circle cx="12" cy="12" r="2"/><path d="M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4"/></MIcon>,
  mountain:(p)=> <MIcon {...p}><path d="m8 3 4 8 5-5 5 14H2L8 3z"/></MIcon>,
  tunnel: (p) => <MIcon {...p}><path d="M4 20V12a8 8 0 0 1 16 0v8M9 20v-6a3 3 0 0 1 6 0v6"/></MIcon>,
  road:   (p) => <MIcon {...p}><path d="M4 22 8 2M20 22 16 2M12 6v3M12 13v3"/></MIcon>,
  box:    (p) => <MIcon {...p}><path d="M21 8 12 3 3 8v8l9 5 9-5V8zM3 8l9 5 9-5M12 13v8"/></MIcon>,
  arrow:  (p) => <MIcon {...p}><path d="M5 12h14M13 6l6 6-6 6"/></MIcon>,
};
Object.assign(window, { MK_Icon: MIcon, MK_I: MI });
