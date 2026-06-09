// ui.jsx — shared tokens, formatters, icons and small components for Flipping Masters

// ---- Formatters (es-AR) ----
const nf = new Intl.NumberFormat('es-AR');
const fmtUSD = (n) => 'US$ ' + nf.format(Math.round(n));
const fmtUSDk = (n) => n >= 1000 ? 'US$ ' + (n / 1000).toFixed(n % 1000 === 0 ? 0 : 1) + 'K' : 'US$ ' + n;
const fmtPct = (n) => nf.format(n).replace('.', ',') + '%';
const fmtNum = (n) => nf.format(n);

// ---- Icons (Lucide-style inline SVG, stroke 1.75) ----
const ICONS = {
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
  building: 'M3 21h18M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16M9 7h0M13 7h0M9 11h0M13 11h0M9 15h0M13 15h0',
  wallet: 'M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2M21 12h-6a2 2 0 0 0 0 4h6v-4z',
  repeat: 'M17 2l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  layers: 'M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  trending: 'M22 7l-8.5 8.5-5-5L2 17M16 7h6v6',
  chart: 'M3 3v18h18M7 16V11M12 16V8M17 16v-3',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
  bell: 'M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0',
  check: 'M20 6 9 17l-5-5',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2',
  plus: 'M12 5v14M5 12h14',
  camera: 'M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6',
  mapPin: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  arrowRight: 'M5 12h14M12 5l7 7-7 7',
  arrowLeft: 'M19 12H5M12 19l-7-7 7-7',
  x: 'M18 6 6 18M6 6l12 12',
  upload: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12',
  filter: 'M22 3H2l8 9.46V19l4 2v-8.54z',
  sliders: 'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6',
  lock: 'M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2zM7 11V7a5 5 0 0 1 10 0v4',
  users: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  scale: 'M12 3v18M3 7l9-4 9 4M5 7l-2 6a4 4 0 0 0 8 0L9 7M19 7l-2 6a4 4 0 0 0 8 0l-2-6',
  alert: 'M12 9v4M12 17h0M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
  dollar: 'M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
  logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  home: 'M3 9.5 12 3l9 6.5V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  doc: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8',
};
function Icon({ name, size = 20, color = 'currentColor', strokeWidth = 1.75, style }) {
  const d = ICONS[name];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={style}>
      {d.split('M').filter(Boolean).map((seg, i) => <path key={i} d={'M' + seg} />)}
    </svg>
  );
}

// ---- Score badge ----
const SCORE_COLORS = { AA: '#0A7A44', A: '#0E9F5B', B: '#C98A12', C: '#C2502A' };
function ScoreBadge({ s, num, size = 'md' }) {
  const col = SCORE_COLORS[s] || '#5C665F';
  const pad = size === 'sm' ? '3px 8px' : '5px 11px';
  const fs = size === 'sm' ? 11 : 12.5;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: col + '18', color: col, fontWeight: 700, fontSize: fs, padding: pad, borderRadius: 999, fontFamily: 'var(--fm-mono)' }}>
      Scoring {s}{num != null && <span style={{ opacity: 0.7 }}>· {num}</span>}
    </span>
  );
}

// ---- Status pill ----
const ESTADO_STYLE = {
  'En obra': ['#0E9F5B', '#E4F3EA'],
  'Recaudando': ['#2A6FDB', '#E3ECFB'],
  'Cerrado': ['#5C665F', '#ECEEEB'],
  'Pendiente': ['#C98A12', '#FBF3E0'],
  'Observado': ['#C2502A', '#FBE9E2'],
  'Aprobado': ['#0A7A44', '#E4F3EA'],
  'Rechazado': ['#C2502A', '#FBE9E2'],
  'En revisión': ['#C98A12', '#FBF3E0'],
  'En scoring': ['#2A6FDB', '#E3ECFB'],
};
function StatusPill({ estado, dot = true }) {
  const [col, bg] = ESTADO_STYLE[estado] || ['#5C665F', '#ECEEEB'];
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: bg, color: col, fontWeight: 600, fontSize: 12.5, padding: '4px 11px', borderRadius: 999 }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: 999, background: col }} />}{estado}
    </span>
  );
}

// ---- Progress bar ----
function Progress({ pct, color = 'var(--fm-accent)', track = 'var(--fm-line)', h = 8 }) {
  return (
    <div style={{ height: h, background: track, borderRadius: 999, overflow: 'hidden', width: '100%' }}>
      <div style={{ width: Math.min(100, pct) + '%', height: '100%', background: color, borderRadius: 999, transition: 'width .5s var(--fm-ease)' }} />
    </div>
  );
}

// ---- Stat block ----
function Stat({ label, value, sub, accent, big }) {
  return (
    <div>
      <div style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: big ? 30 : 22, color: accent ? 'var(--fm-accent)' : 'var(--fm-ink)', letterSpacing: '-0.02em', lineHeight: 1.05 }}>{value}</div>
      <div style={{ fontSize: 12.5, color: 'var(--fm-muted)', marginTop: 4 }}>{label}</div>
      {sub && <div style={{ fontSize: 12, color: 'var(--fm-muted)', marginTop: 2 }}>{sub}</div>}
    </div>
  );
}

// ---- Button ----
function Btn({ children, variant = 'primary', size = 'md', icon, onClick, style, full }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer',
    fontFamily: 'var(--fm-body)', fontWeight: 600, borderRadius: 'calc(var(--fm-radius) * 0.8px)',
    fontSize: size === 'sm' ? 13 : 14.5, padding: size === 'sm' ? '8px 14px' : '13px 20px',
    border: '1.5px solid transparent', transition: 'all .15s var(--fm-ease)', width: full ? '100%' : 'auto', whiteSpace: 'nowrap',
  };
  const variants = {
    primary: { background: 'var(--fm-accent)', color: '#fff' },
    dark: { background: 'var(--fm-ink)', color: 'var(--fm-bg)' },
    ghost: { background: 'transparent', color: 'var(--fm-ink)', borderColor: 'var(--fm-line)' },
    soft: { background: 'var(--fm-mint)', color: 'var(--fm-accent-deep)' },
    subtle: { background: 'var(--fm-surface)', color: 'var(--fm-ink)' },
  };
  return (
    <button onClick={onClick} className="fm-btn" style={{ ...base, ...variants[variant], ...style }}>
      {icon && <Icon name={icon} size={size === 'sm' ? 16 : 18} />}{children}
    </button>
  );
}

// ---- Card ----
function Card({ children, style, pad = 'var(--fm-cardpad)', hover, onClick }) {
  return (
    <div onClick={onClick} className={hover ? 'fm-card-hover' : ''} style={{ background: 'var(--fm-card)', border: '1px solid var(--fm-line)', borderRadius: 'calc(var(--fm-radius) * 1px)', padding: pad, ...style }}>
      {children}
    </div>
  );
}

// ---- Section label ----
function Eyebrow({ children, style }) {
  return <div style={{ fontFamily: 'var(--fm-mono)', fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--fm-muted)', ...style }}>{children}</div>;
}

Object.assign(window, { fmtUSD, fmtUSDk, fmtPct, fmtNum, Icon, ScoreBadge, StatusPill, Progress, Stat, Btn, Card, Eyebrow, SCORE_COLORS });
