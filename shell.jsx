// shell.jsx — App shell: sidebar, topbar, role switcher, screen router

const NAV = {
  inversor: [
    { view: 'marketplace', label: 'Marketplace', icon: 'building' },
    { view: 'portfolio', label: 'Mi portfolio', icon: 'wallet' },
    { view: 'secondary', label: 'Mercado secundario', icon: 'repeat' },
  ],
  desarrollador: [
    { view: 'obra', label: 'Control de obra', icon: 'chart' },
    { view: 'certificados', label: 'Certificados', icon: 'file' },
    { view: 'financiamiento', label: 'Financiamiento', icon: 'dollar' },
  ],
  admin: [
    { view: 'originacion', label: 'Originación', icon: 'scale' },
    { view: 'scoring', label: 'Scoring', icon: 'trending' },
    { view: 'kyc', label: 'KYC / Compliance', icon: 'shield' },
    { view: 'fondos', label: 'Fondos & custodia', icon: 'layers' },
  ],
};
const ROLE_LABEL = { inversor: 'Inversor', desarrollador: 'Desarrollador', admin: 'Gestor / Admin' };
const ROLE_DESC = { inversor: 'Invertí y seguí tus proyectos', desarrollador: 'Cargá obra y certificados', admin: 'Originá, evaluá y controlá' };
const FIRST_VIEW = { inversor: 'marketplace', desarrollador: 'obra', admin: 'originacion' };

function Logo({ size = 22 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: size + 14, height: size + 14, background: 'var(--fm-ink)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 34 34" fill="none"><path d="M17 6 L28 26 L6 26 Z" fill="var(--fm-accent)" /></svg>
      </div>
      <div style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: size, letterSpacing: '-0.03em', lineHeight: 1 }}>
        Flipping<span style={{ color: 'var(--fm-accent)' }}>Masters</span>
      </div>
    </div>
  );
}

function Sidebar({ route, setRoute, onOnboarding }) {
  const items = NAV[route.role];
  return (
    <aside style={{ width: 252, flexShrink: 0, background: 'var(--fm-card)', borderRight: '1px solid var(--fm-line)', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '22px 22px 18px' }}><Logo /></div>
      <div style={{ padding: '0 16px 8px' }}>
        <div style={{ background: 'var(--fm-surface)', borderRadius: 12, padding: '11px 13px' }}>
          <div style={{ fontFamily: 'var(--fm-mono)', fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--fm-muted)' }}>Vista actual</div>
          <div style={{ fontWeight: 700, fontSize: 14.5, marginTop: 3 }}>{ROLE_LABEL[route.role]}</div>
          <div style={{ fontSize: 11.5, color: 'var(--fm-muted)', marginTop: 1 }}>{ROLE_DESC[route.role]}</div>
        </div>
      </div>
      <nav style={{ padding: '10px 16px', flex: 1, display: 'flex', flexDirection: 'column', gap: 3 }}>
        {items.map((it) => {
          const active = route.view === it.view || (route.view === 'projectDetail' && it.view === 'marketplace') || (route.view === 'invest' && it.view === 'marketplace');
          return (
            <button key={it.view} onClick={() => setRoute({ ...route, view: it.view, params: {} })}
              style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '11px 13px', borderRadius: 11, border: 'none', cursor: 'pointer', textAlign: 'left',
                background: active ? 'var(--fm-ink)' : 'transparent', color: active ? 'var(--fm-bg)' : 'var(--fm-ink)',
                fontFamily: 'var(--fm-body)', fontWeight: active ? 600 : 500, fontSize: 14, transition: 'all .15s var(--fm-ease)' }}>
              <Icon name={it.icon} size={19} color={active ? 'var(--fm-accent)' : 'var(--fm-muted)'} />{it.label}
            </button>
          );
        })}
      </nav>
      <div style={{ padding: '12px 16px 18px', borderTop: '1px solid var(--fm-line)' }}>
        <button onClick={onOnboarding} style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '10px 12px', borderRadius: 11, border: '1px dashed var(--fm-line)', background: 'transparent', cursor: 'pointer', fontFamily: 'var(--fm-body)', fontSize: 13, color: 'var(--fm-muted)', fontWeight: 500 }}>
          <Icon name="shield" size={17} color="var(--fm-accent)" />Alta + KYC (demo)
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 12, padding: '4px 6px' }}>
          <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--fm-mint)', color: 'var(--fm-accent-deep)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13, fontFamily: 'var(--fm-display)' }}>MF</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 600, fontSize: 13.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>María Forteza</div>
            <div style={{ fontSize: 11.5, color: 'var(--fm-muted)' }}>Verificada · KYC OK</div>
          </div>
          <Icon name="logout" size={17} color="var(--fm-muted)" />
        </div>
      </div>
    </aside>
  );
}

function Topbar({ route, setRoute, balance }) {
  const roles = ['inversor', 'desarrollador', 'admin'];
  return (
    <header style={{ height: 68, flexShrink: 0, borderBottom: '1px solid var(--fm-line)', background: 'color-mix(in srgb, var(--fm-bg) 72%, transparent)', backdropFilter: 'blur(20px)', display: 'flex', alignItems: 'center', gap: 18, padding: '0 28px', position: 'sticky', top: 0, zIndex: 20 }}>
      <div style={{ position: 'relative', flex: 1, maxWidth: 380 }}>
        <Icon name="search" size={18} color="var(--fm-muted)" style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)' }} />
        <input placeholder="Buscar proyectos, barrios, desarrolladores…" style={{ width: '100%', height: 40, padding: '0 14px 0 40px', borderRadius: 11, border: '1px solid var(--fm-line)', background: 'var(--fm-card)', fontFamily: 'var(--fm-body)', fontSize: 13.5, color: 'var(--fm-ink)', outline: 'none' }} />
      </div>
      <div style={{ flex: 1 }} />
      {/* Role switcher */}
      <div style={{ display: 'flex', background: 'var(--fm-surface)', borderRadius: 11, padding: 4, gap: 2 }}>
        {roles.map((r) => (
          <button key={r} onClick={() => setRoute({ role: r, view: FIRST_VIEW[r], params: {} })}
            style={{ padding: '7px 13px', borderRadius: 8, border: 'none', cursor: 'pointer', fontFamily: 'var(--fm-body)', fontWeight: 600, fontSize: 12.5, whiteSpace: 'nowrap',
              background: route.role === r ? 'var(--fm-card)' : 'transparent', color: route.role === r ? 'var(--fm-ink)' : 'var(--fm-muted)',
              boxShadow: route.role === r ? '0 1px 3px rgba(0,0,0,0.08)' : 'none' }}>
            {ROLE_LABEL[r]}
          </button>
        ))}
      </div>
      {route.role === 'inversor' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '7px 14px', background: 'var(--fm-mint)', borderRadius: 11 }}>
          <Icon name="wallet" size={17} color="var(--fm-accent-deep)" />
          <div>
            <div style={{ fontFamily: 'var(--fm-mono)', fontSize: 9.5, letterSpacing: '0.06em', color: 'var(--fm-accent-deep)', opacity: 0.7 }}>DISPONIBLE</div>
            <div style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 14, color: 'var(--fm-accent-deep)', lineHeight: 1 }}>{fmtUSD(balance)}</div>
          </div>
        </div>
      )}
      <button style={{ width: 40, height: 40, borderRadius: 11, border: '1px solid var(--fm-line)', background: 'var(--fm-card)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <Icon name="bell" size={18} color="var(--fm-ink)" />
        <span style={{ position: 'absolute', top: 9, right: 10, width: 7, height: 7, borderRadius: 999, background: 'var(--fm-accent)', border: '2px solid var(--fm-card)' }} />
      </button>
    </header>
  );
}

function AppShell({ route, setRoute, onOnboarding, balance, children }) {
  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--fm-bg)' }}>
      <Sidebar route={route} setRoute={setRoute} onOnboarding={onOnboarding} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <Topbar route={route} setRoute={setRoute} balance={balance} />
        <main className="fm-scroll" style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
          {children}
        </main>
      </div>
    </div>
  );
}

Object.assign(window, { AppShell, Logo, NAV, FIRST_VIEW, ROLE_LABEL });
