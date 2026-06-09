// developer.jsx — Desarrollador: Control de obra, Certificados, Financiamiento

function ObraFoto({ src, i }) {
  const [ok, setOk] = React.useState(true);
  return (
    <div style={{ aspectRatio: '1', borderRadius: 10, background: `linear-gradient(135deg, color-mix(in srgb, var(--fm-accent) ${60 + i * 5}%, #0a3a24), var(--fm-accent-deep))`, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.16, backgroundImage: 'repeating-linear-gradient(135deg, #fff 0 1px, transparent 1px 10px)' }} />
      {ok && <img src={src} alt="" loading="lazy" onError={() => setOk(false)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />}
      {!ok && <Icon name="camera" size={18} color="#fff" style={{ position: 'absolute', bottom: 8, left: 8, opacity: 0.5 }} />}
    </div>
  );
}

function ObraDashboard({ route, setRoute }) {
  const [hitos, setHitos] = React.useState(HITOS);
  const avanceGlobal = Math.round(hitos.reduce((s, h) => s + h.pct, 0) / hitos.length);
  const totalPres = PRESUPUESTO.reduce((s, r) => s + r.presupuestado, 0);
  const totalEjec = PRESUPUESTO.reduce((s, r) => s + r.ejecutado, 0);
  const update = (i, pct) => setHitos((hs) => hs.map((h, j) => j === i ? { ...h, pct, estado: pct === 100 ? 'completo' : pct === 0 ? 'pendiente' : 'en-curso' } : h));
  return (
    <div style={{ padding: 'var(--fm-pagepad)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <Eyebrow>Control de obra · Estudio Norte SRL</Eyebrow>
          <h1 style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 32, letterSpacing: '-0.03em', margin: '8px 0 4px' }}>Cabello 3200 · Palermo</h1>
          <p style={{ color: 'var(--fm-muted)', fontSize: 15, margin: 0 }}>El "Waze" de la obra: avance, hitos y desvío visibles para los inversores en tiempo real.</p>
        </div>
        <Btn variant="primary" icon="upload" onClick={() => setRoute({ ...route, view: 'certificados', params: {} })}>Subir certificado</Btn>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginTop: 24 }}>
        {[['Avance global', avanceGlobal + '%', 'chart', true], ['Ejecutado', fmtUSD(totalEjec), 'dollar'], ['Presupuesto', fmtUSD(totalPres), 'layers'], ['Desvío', '-2,1%', 'trending', true]].map(([k, v, ic, a], i) => (
          <Card key={i} pad="16px 18px"><div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Icon name={ic} size={18} color="var(--fm-accent-deep)" /><span style={{ fontSize: 12.5, color: 'var(--fm-muted)' }}>{k}</span></div><div style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 26, letterSpacing: '-0.02em', marginTop: 8, color: a ? 'var(--fm-accent)' : 'var(--fm-ink)' }}>{v}</div></Card>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: 18, marginTop: 18, alignItems: 'start' }}>
        {/* Hitos timeline (interactive) */}
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <Eyebrow>Hitos de obra</Eyebrow>
            <span style={{ fontSize: 12, color: 'var(--fm-muted)' }}>Arrastrá para actualizar el avance</span>
          </div>
          {hitos.map((h, i) => (
            <div key={i} style={{ padding: '15px 0', borderBottom: i < hitos.length - 1 ? '1px solid var(--fm-line)' : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 10 }}>
                <div style={{ width: 24, height: 24, borderRadius: 999, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: h.estado === 'completo' ? 'var(--fm-accent)' : h.estado === 'en-curso' ? 'var(--fm-mint)' : 'var(--fm-surface)', border: h.estado === 'pendiente' ? '1px solid var(--fm-line)' : 'none' }}>
                  {h.estado === 'completo' ? <Icon name="check" size={14} color="#fff" /> : h.estado === 'en-curso' ? <span style={{ width: 8, height: 8, borderRadius: 999, background: 'var(--fm-accent)' }} /> : <span style={{ width: 8, height: 8, borderRadius: 999, background: 'var(--fm-muted)', opacity: 0.4 }} />}
                </div>
                <div style={{ flex: 1 }}><div style={{ fontWeight: 600, fontSize: 14.5 }}>{h.fase}</div><div style={{ fontSize: 12, color: 'var(--fm-muted)' }}>{h.fecha}</div></div>
                <span style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 16, color: h.estado === 'pendiente' ? 'var(--fm-muted)' : 'var(--fm-accent)', minWidth: 46, textAlign: 'right' }}>{h.pct}%</span>
              </div>
              <input type="range" min={0} max={100} step={5} value={h.pct} onChange={(e) => update(i, Number(e.target.value))} className="fm-range" style={{ width: '100%' }} />
            </div>
          ))}
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* fotos */}
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <Eyebrow>Fotos de avance</Eyebrow>
              <Btn variant="subtle" size="sm" icon="camera">Subir fotos</Btn>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {(window.CONSTR_FOTOS || []).map((src, i) => (
                <ObraFoto key={i} src={src} i={i} />
              ))}
            </div>
          </Card>
          {/* presupuesto */}
          <Card>
            <Eyebrow style={{ marginBottom: 14 }}>Ejecución presupuestaria</Eyebrow>
            {PRESUPUESTO.map((r, i) => {
              const pct = Math.round(r.ejecutado / r.presupuestado * 100);
              return (
                <div key={i} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 6 }}>
                    <span style={{ color: 'var(--fm-ink)' }}>{r.rubro}</span>
                    <span style={{ fontFamily: 'var(--fm-mono)', color: 'var(--fm-muted)' }}>{fmtUSDk(r.ejecutado)} / {fmtUSDk(r.presupuestado)}</span>
                  </div>
                  <Progress pct={pct} h={6} color={pct > 100 ? '#C2502A' : 'var(--fm-accent)'} />
                </div>
              );
            })}
          </Card>
        </div>
      </div>
    </div>
  );
}

function Certificados({ route, setRoute }) {
  const [certs, setCerts] = React.useState(CERTIFICADOS);
  const [showForm, setShowForm] = React.useState(false);
  const [titulo, setTitulo] = React.useState('');
  const [monto, setMonto] = React.useState('');
  const add = () => {
    if (!titulo) return;
    setCerts((c) => [{ id: 'C-0' + (16 + c.length), titulo, fecha: '08 Jun 2026', monto: Number(monto) || 0, estado: 'En revisión', fotos: 0 }, ...c]);
    setTitulo(''); setMonto(''); setShowForm(false);
  };
  return (
    <div style={{ padding: 'var(--fm-pagepad)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <Eyebrow>Trazabilidad · registro inmutable</Eyebrow>
          <h1 style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 32, letterSpacing: '-0.03em', margin: '8px 0 4px' }}>Certificados de obra</h1>
          <p style={{ color: 'var(--fm-muted)', fontSize: 15, margin: 0 }}>Cada certificado queda registrado y auditable para los inversores y el fiduciario.</p>
        </div>
        <Btn variant="primary" icon="plus" onClick={() => setShowForm((s) => !s)}>Nuevo certificado</Btn>
      </div>

      {showForm && (
        <Card style={{ marginTop: 22, border: '1.5px solid var(--fm-accent)' }}>
          <Eyebrow style={{ marginBottom: 14 }}>Cargar certificado de avance</Eyebrow>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14 }}>
            <div><label style={lblD}>Descripción del avance</label><input value={titulo} onChange={(e) => setTitulo(e.target.value)} placeholder="Ej: Terminaciones baño principal" style={inpD} /></div>
            <div><label style={lblD}>Monto (US$)</label><input value={monto} onChange={(e) => setMonto(e.target.value)} placeholder="12000" style={inpD} /></div>
          </div>
          <div style={{ marginTop: 14, border: '1.5px dashed var(--fm-line)', borderRadius: 12, padding: '22px', textAlign: 'center', color: 'var(--fm-muted)' }}>
            <Icon name="upload" size={26} color="var(--fm-muted)" style={{ marginBottom: 6 }} /><div style={{ fontSize: 13.5 }}>Arrastrá fotos y documentación de respaldo</div>
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 16, justifyContent: 'flex-end' }}>
            <Btn variant="ghost" onClick={() => setShowForm(false)}>Cancelar</Btn>
            <Btn variant="primary" icon="check" onClick={add}>Registrar certificado</Btn>
          </div>
        </Card>
      )}

      <Card style={{ marginTop: 18, padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--fm-line)' }}>
              {['ID', 'Descripción', 'Fecha', 'Monto', 'Fotos', 'Estado'].map((h, i) => (
                <th key={i} style={{ textAlign: i === 3 || i === 4 ? 'right' : 'left', padding: '14px 20px', fontFamily: 'var(--fm-mono)', fontSize: 10.5, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--fm-muted)', fontWeight: 500 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {certs.map((c) => (
              <tr key={c.id} className="fm-row" style={{ borderBottom: '1px solid var(--fm-line)' }}>
                <td style={{ padding: '14px 20px', fontFamily: 'var(--fm-mono)', fontSize: 13, color: 'var(--fm-muted)' }}>{c.id}</td>
                <td style={{ padding: '14px 20px', fontWeight: 600, fontSize: 14 }}>{c.titulo}</td>
                <td style={{ padding: '14px 20px', fontSize: 13, color: 'var(--fm-muted)' }}>{c.fecha}</td>
                <td style={{ padding: '14px 20px', textAlign: 'right', fontFamily: 'var(--fm-mono)', fontSize: 13.5 }}>{fmtUSD(c.monto)}</td>
                <td style={{ padding: '14px 20px', textAlign: 'right' }}><span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 13, color: 'var(--fm-muted)' }}><Icon name="camera" size={14} color="var(--fm-muted)" />{c.fotos}</span></td>
                <td style={{ padding: '14px 20px' }}><StatusPill estado={c.estado} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function Financiamiento() {
  const proyectos = PROJECTS.filter((p) => ['Estudio Norte SRL', 'Grupo Delta'].includes(p.desarrollador)).slice(0, 3);
  return (
    <div style={{ padding: 'var(--fm-pagepad)' }}>
      <Eyebrow>Capital · originación del desarrollador</Eyebrow>
      <h1 style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 32, letterSpacing: '-0.03em', margin: '8px 0 4px' }}>Financiamiento</h1>
      <p style={{ color: 'var(--fm-muted)', fontSize: 15, margin: 0 }}>Estado de recaudación y desembolsos de tus proyectos en la plataforma.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginTop: 24 }}>
        {[['Capital recaudado', fmtUSD(990000), true], ['Tu co-investment', fmtUSD(178000)], ['Próximo desembolso', fmtUSD(40500)]].map(([k, v, a], i) => (
          <Card key={i}><Stat label={k} value={v} accent={a} /></Card>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 18 }}>
        {proyectos.map((p) => (
          <Card key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div style={{ width: 56, height: 56, borderRadius: 12, background: 'var(--fm-mint)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon name="building" size={26} color="var(--fm-accent-deep)" /></div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><span style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 17 }}>{p.address}</span><StatusPill estado={p.estado} /></div>
              <div style={{ fontSize: 13, color: 'var(--fm-muted)', marginTop: 2 }}>{p.barrio} · Co-investment {fmtPct(p.coInvest)} · Garantía: {p.garantia}</div>
              <div style={{ marginTop: 10, maxWidth: 460 }}><Progress pct={p.recaudado} /></div>
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 20 }}>{p.recaudado}%</div>
              <div style={{ fontSize: 12, color: 'var(--fm-muted)' }}>de {fmtUSD(p.montoTotal)}</div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

const lblD = { display: 'block', fontSize: 12.5, fontWeight: 600, color: 'var(--fm-muted)', marginBottom: 6 };
const inpD = { width: '100%', height: 42, padding: '0 14px', borderRadius: 10, border: '1px solid var(--fm-line)', background: 'var(--fm-bg)', fontFamily: 'var(--fm-body)', fontSize: 14, color: 'var(--fm-ink)', outline: 'none', boxSizing: 'border-box' };

Object.assign(window, { ObraDashboard, Certificados, Financiamiento });
