// inv-portfolio.jsx — Inversor: Portfolio, SecondaryMarket

function Portfolio({ route, setRoute }) {
  const totalInv = PORTFOLIO.reduce((s, h) => s + h.invertido, 0);
  const totalVal = PORTFOLIO.reduce((s, h) => s + h.valorActual, 0);
  const ganancia = totalVal - totalInv;
  const tirPond = PORTFOLIO.reduce((s, h) => s + h.tir * h.invertido, 0) / totalInv;
  // value evolution (mock) for area chart
  const series = [53000, 53400, 54100, 54900, 55600, 56200, 57100, 58454];
  const max = Math.max(...series), min = Math.min(...series) * 0.985;
  const W = 640, H = 130;
  const pts = series.map((v, i) => [i / (series.length - 1) * W, H - (v - min) / (max - min) * H]);
  const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const area = line + ` L${W} ${H} L0 ${H} Z`;
  return (
    <div style={{ padding: 'var(--fm-pagepad)' }}>
      <Eyebrow>Inversor · María Forteza</Eyebrow>
      <h1 style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 32, letterSpacing: '-0.03em', margin: '8px 0 4px' }}>Mi portfolio</h1>
      <p style={{ color: 'var(--fm-muted)', fontSize: 15, margin: 0 }}>Tu capital, repartido en proyectos de flipping con garantía real.</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 18, marginTop: 24, alignItems: 'stretch' }}>
        {/* value card with chart */}
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 13, color: 'var(--fm-muted)' }}>Valor actual del portfolio</div>
              <div style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 38, letterSpacing: '-0.03em', marginTop: 2 }}>{fmtUSD(totalVal)}</div>
            </div>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: 'var(--fm-mint)', color: 'var(--fm-accent-deep)', fontWeight: 700, fontSize: 13.5, padding: '6px 12px', borderRadius: 999 }}>
              <Icon name="trending" size={15} color="var(--fm-accent-deep)" />+{fmtPct(Number((ganancia / totalInv * 100).toFixed(1)))}
            </span>
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ width: '100%', height: 130, marginTop: 18, display: 'block' }}>
            <defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--fm-accent)" stopOpacity="0.22" /><stop offset="1" stopColor="var(--fm-accent)" stopOpacity="0" /></linearGradient></defs>
            <path d={area} fill="url(#pg)" /><path d={line} fill="none" stroke="var(--fm-accent)" strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--fm-mono)', fontSize: 10.5, color: 'var(--fm-muted)', marginTop: 4 }}>
            {['Nov', 'Dic', 'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'].map((m) => <span key={m}>{m}</span>)}
          </div>
        </Card>
        {/* stat tiles */}
        <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: 18 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
            <Card><Stat label="Capital invertido" value={fmtUSD(totalInv)} /></Card>
            <Card><Stat label="Ganancia acumulada" value={'+' + fmtUSD(ganancia)} accent /></Card>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
            <Card><Stat label="TIR ponderada" value={fmtPct(Number(tirPond.toFixed(1)))} accent /></Card>
            <Card><Stat label="Proyectos activos" value={PORTFOLIO.filter((h) => h.estado !== 'Cerrado').length} /></Card>
          </div>
        </div>
      </div>

      <Card style={{ marginTop: 18, padding: 0, overflow: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--fm-cardpad)' }}>
          <Eyebrow>Mis posiciones</Eyebrow>
          <Btn variant="subtle" size="sm" icon="repeat" onClick={() => setRoute({ ...route, view: 'secondary', params: {} })}>Vender en secundario</Btn>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderTop: '1px solid var(--fm-line)', borderBottom: '1px solid var(--fm-line)' }}>
              {['Proyecto', 'Invertido', 'Valor actual', 'Resultado', 'TIR', 'Avance', ''].map((h, i) => (
                <th key={i} style={{ textAlign: i === 0 ? 'left' : i === 6 ? 'right' : 'right', padding: '11px 20px', fontFamily: 'var(--fm-mono)', fontSize: 10.5, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--fm-muted)', fontWeight: 500 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PORTFOLIO.map((h) => {
              const res = h.valorActual - h.invertido;
              return (
                <tr key={h.id} className="fm-row" style={{ borderBottom: '1px solid var(--fm-line)', cursor: 'pointer' }} onClick={() => setRoute({ role: 'inversor', view: 'projectDetail', params: { id: h.id } })}>
                  <td style={{ padding: '14px 20px' }}>
                    <div style={{ fontWeight: 600, fontSize: 14.5 }}>{h.address}</div>
                    <div style={{ fontSize: 12, color: 'var(--fm-muted)' }}>{h.barrio} · {h.estado}</div>
                  </td>
                  <td style={{ padding: '14px 20px', textAlign: 'right', fontFamily: 'var(--fm-mono)', fontSize: 13.5 }}>{fmtUSD(h.invertido)}</td>
                  <td style={{ padding: '14px 20px', textAlign: 'right', fontFamily: 'var(--fm-mono)', fontSize: 13.5, fontWeight: 600 }}>{fmtUSD(h.valorActual)}</td>
                  <td style={{ padding: '14px 20px', textAlign: 'right', fontFamily: 'var(--fm-mono)', fontSize: 13.5, fontWeight: 600, color: 'var(--fm-accent)' }}>+{fmtUSD(res)}</td>
                  <td style={{ padding: '14px 20px', textAlign: 'right', fontFamily: 'var(--fm-mono)', fontSize: 13.5 }}>{fmtPct(h.tir)}</td>
                  <td style={{ padding: '14px 20px', width: 120 }}><div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Progress pct={h.avance} h={6} /><span style={{ fontFamily: 'var(--fm-mono)', fontSize: 11.5, color: 'var(--fm-muted)' }}>{h.avance}%</span></div></td>
                  <td style={{ padding: '14px 20px', textAlign: 'right' }}><Icon name="arrowRight" size={16} color="var(--fm-muted)" /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function SecondaryMarket({ route, setRoute }) {
  const [toast, setToast] = React.useState(null);
  return (
    <div style={{ padding: 'var(--fm-pagepad)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <Eyebrow>Liquidez · botón de salida</Eyebrow>
          <h1 style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 32, letterSpacing: '-0.03em', margin: '8px 0 4px' }}>Mercado secundario</h1>
          <p style={{ color: 'var(--fm-muted)', fontSize: 15, margin: 0, maxWidth: 560 }}>Comprá o vendé cuotapartes antes de que cierre el proyecto. La liquidez que el real estate tradicional no te da.</p>
        </div>
        <Btn variant="dark" icon="plus" onClick={() => setToast('Publicá una de tus posiciones desde "Mi portfolio".')}>Poner en venta</Btn>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginTop: 24 }}>
        {[['Órdenes activas', SECUNDARIO.length, 'repeat'], ['Volumen 30 días', fmtUSD(184000), 'chart'], ['Prima promedio', '+3,4%', 'trending']].map(([k, v, ic], i) => (
          <Card key={i} pad="16px 18px" style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
            <div style={{ width: 40, height: 40, borderRadius: 11, background: 'var(--fm-mint)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={ic} size={20} color="var(--fm-accent-deep)" /></div>
            <div><div style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 21, lineHeight: 1 }}>{v}</div><div style={{ fontSize: 12, color: 'var(--fm-muted)', marginTop: 4 }}>{k}</div></div>
          </Card>
        ))}
      </div>

      <Card style={{ marginTop: 18, padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: 'var(--fm-cardpad)' }}><Eyebrow>Cuotapartes en venta</Eyebrow></div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderTop: '1px solid var(--fm-line)', borderBottom: '1px solid var(--fm-line)' }}>
              {['Proyecto', 'Vendedor', 'Nominal', 'Precio', 'Prima', 'TIR', 'Avance', ''].map((h, i) => (
                <th key={i} style={{ textAlign: i === 0 || i === 1 ? 'left' : 'right', padding: '11px 20px', fontFamily: 'var(--fm-mono)', fontSize: 10.5, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--fm-muted)', fontWeight: 500 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SECUNDARIO.map((o) => (
              <tr key={o.id} className="fm-row" style={{ borderBottom: '1px solid var(--fm-line)' }}>
                <td style={{ padding: '14px 20px' }}><div style={{ fontWeight: 600, fontSize: 14.5 }}>{o.address}</div><div style={{ fontSize: 12, color: 'var(--fm-muted)' }}>{o.barrio} · hace {o.dias}d</div></td>
                <td style={{ padding: '14px 20px', fontSize: 13, color: 'var(--fm-muted)' }}>{o.vendedor}</td>
                <td style={{ padding: '14px 20px', textAlign: 'right', fontFamily: 'var(--fm-mono)', fontSize: 13.5 }}>{fmtUSD(o.nominal)}</td>
                <td style={{ padding: '14px 20px', textAlign: 'right', fontFamily: 'var(--fm-mono)', fontSize: 13.5, fontWeight: 600 }}>{fmtUSD(o.precio)}</td>
                <td style={{ padding: '14px 20px', textAlign: 'right', fontFamily: 'var(--fm-mono)', fontSize: 13.5, fontWeight: 600, color: o.prima >= 0 ? 'var(--fm-accent)' : '#C2502A' }}>{o.prima >= 0 ? '+' : ''}{fmtPct(o.prima)}</td>
                <td style={{ padding: '14px 20px', textAlign: 'right', fontFamily: 'var(--fm-mono)', fontSize: 13.5 }}>{fmtPct(o.tir)}</td>
                <td style={{ padding: '14px 20px', width: 110 }}><div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Progress pct={o.avance} h={6} /><span style={{ fontFamily: 'var(--fm-mono)', fontSize: 11.5, color: 'var(--fm-muted)' }}>{o.avance}%</span></div></td>
                <td style={{ padding: '12px 20px', textAlign: 'right' }}><Btn variant="soft" size="sm" onClick={() => setToast('Compra simulada de ' + fmtUSD(o.precio) + ' en ' + o.address + '.')}>Comprar</Btn></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {toast && (
        <div onClick={() => setToast(null)} style={{ position: 'fixed', bottom: 28, left: '50%', transform: 'translateX(-50%)', background: 'var(--fm-ink)', color: 'var(--fm-bg)', padding: '14px 22px', borderRadius: 12, fontSize: 14, fontWeight: 500, boxShadow: '0 12px 30px rgba(0,0,0,0.2)', zIndex: 50, display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
          <Icon name="check" size={18} color="var(--fm-accent)" />{toast}
        </div>
      )}
    </div>
  );
}

Object.assign(window, { Portfolio, SecondaryMarket });
