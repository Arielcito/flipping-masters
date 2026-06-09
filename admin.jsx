// admin.jsx — Gestor/Admin: Originación, Scoring, KYC/Compliance, Fondos

function Originacion({ route, setRoute }) {
  return (
    <div style={{ padding: 'var(--fm-pagepad)' }}>
      <Eyebrow>Pipeline · evaluación de proyectos</Eyebrow>
      <h1 style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 32, letterSpacing: '-0.03em', margin: '8px 0 4px' }}>Originación</h1>
      <p style={{ color: 'var(--fm-muted)', fontSize: 15, margin: 0, maxWidth: 600 }}>El filtro estricto: ningún proyecto se publica sin pasar por scoring. Así le comprás la confianza a los fondos.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginTop: 24 }}>
        {[['En scoring', 1], ['Aprobados', 1], ['Rechazados', 1], ['Tasa de aprobación', '64%']].map(([k, v], i) => (
          <Card key={i} pad="16px 18px"><div style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 26 }}>{v}</div><div style={{ fontSize: 12.5, color: 'var(--fm-muted)', marginTop: 4 }}>{k}</div></Card>
        ))}
      </div>

      <Card style={{ marginTop: 18, padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--fm-line)' }}>
              {['ID', 'Proyecto', 'Desarrollador', 'Score', 'TIR est.', 'Monto', 'Estado', ''].map((h, i) => (
                <th key={i} style={{ textAlign: i >= 3 && i <= 5 ? 'right' : 'left', padding: '14px 20px', fontFamily: 'var(--fm-mono)', fontSize: 10.5, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--fm-muted)', fontWeight: 500 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ORIGINACION.map((o) => (
              <tr key={o.id} className="fm-row" style={{ borderBottom: '1px solid var(--fm-line)', cursor: o.estado === 'En scoring' ? 'pointer' : 'default' }} onClick={() => o.estado === 'En scoring' && setRoute({ ...route, view: 'scoring', params: { id: o.id } })}>
                <td style={{ padding: '14px 20px', fontFamily: 'var(--fm-mono)', fontSize: 13, color: 'var(--fm-muted)' }}>{o.id}</td>
                <td style={{ padding: '14px 20px' }}><div style={{ fontWeight: 600, fontSize: 14.5 }}>{o.address}</div><div style={{ fontSize: 12, color: 'var(--fm-muted)' }}>{o.barrio}</div></td>
                <td style={{ padding: '14px 20px', fontSize: 13.5 }}>{o.desarrollador}</td>
                <td style={{ padding: '14px 20px', textAlign: 'right' }}><span style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 16, color: o.scoreNum >= 80 ? 'var(--fm-accent)' : o.scoreNum >= 70 ? '#C98A12' : '#C2502A' }}>{o.scoreNum}</span></td>
                <td style={{ padding: '14px 20px', textAlign: 'right', fontFamily: 'var(--fm-mono)', fontSize: 13.5 }}>{fmtPct(o.tirEst)}</td>
                <td style={{ padding: '14px 20px', textAlign: 'right', fontFamily: 'var(--fm-mono)', fontSize: 13.5 }}>{fmtUSDk(o.monto)}</td>
                <td style={{ padding: '14px 20px' }}><StatusPill estado={o.estado} /></td>
                <td style={{ padding: '14px 20px', textAlign: 'right' }}>{o.estado === 'En scoring' && <Icon name="arrowRight" size={16} color="var(--fm-muted)" />}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function Scoring({ route, setRoute }) {
  const o = ORIGINACION.find((x) => x.id === route.params.id) || ORIGINACION[0];
  const weighted = Math.round(o.factores.reduce((s, f) => s + f.v, 0) / o.factores.length);
  const [decision, setDecision] = React.useState(null);
  return (
    <div style={{ padding: 'var(--fm-pagepad)' }}>
      <button onClick={() => setRoute({ ...route, view: 'originacion', params: {} })} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--fm-muted)', fontFamily: 'var(--fm-body)', fontSize: 13.5, fontWeight: 600, marginBottom: 18, padding: 0, whiteSpace: 'nowrap' }}>
        <Icon name="arrowLeft" size={17} color="var(--fm-muted)" />Volver a originación
      </button>
      <Eyebrow>Algoritmo de scoring · {o.id}</Eyebrow>
      <h1 style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 32, letterSpacing: '-0.03em', margin: '8px 0 4px' }}>{o.address} · {o.barrio}</h1>
      <p style={{ color: 'var(--fm-muted)', fontSize: 15, margin: 0 }}>{o.desarrollador} · TIR estimada {fmtPct(o.tirEst)} · Plazo {o.plazo} meses</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24, marginTop: 24, alignItems: 'start' }}>
        <Card>
          <Eyebrow style={{ marginBottom: 18 }}>Factores de evaluación</Eyebrow>
          {o.factores.map((f, i) => (
            <div key={i} style={{ marginBottom: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
                <span style={{ fontSize: 14, fontWeight: 500 }}>{f.k}</span>
                <span style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 15, color: f.v >= 85 ? 'var(--fm-accent)' : f.v >= 75 ? '#C98A12' : '#C2502A' }}>{f.v}</span>
              </div>
              <Progress pct={f.v} h={8} color={f.v >= 85 ? 'var(--fm-accent)' : f.v >= 75 ? '#C98A12' : '#C2502A'} />
            </div>
          ))}
        </Card>

        <div style={{ position: 'sticky', top: 88 }}>
          <Card style={{ textAlign: 'center' }}>
            <Eyebrow>Score final</Eyebrow>
            <div style={{ position: 'relative', width: 150, height: 150, margin: '16px auto 8px' }}>
              <svg width="150" height="150" viewBox="0 0 150 150">
                <circle cx="75" cy="75" r="64" fill="none" stroke="var(--fm-line)" strokeWidth="12" />
                <circle cx="75" cy="75" r="64" fill="none" stroke="var(--fm-accent)" strokeWidth="12" strokeLinecap="round" strokeDasharray={`${weighted / 100 * 402} 402`} transform="rotate(-90 75 75)" />
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 42, letterSpacing: '-0.03em', lineHeight: 1 }}>{weighted}</div>
                <div style={{ fontSize: 12, color: 'var(--fm-muted)' }}>/ 100</div>
              </div>
            </div>
            <div style={{ marginBottom: 18 }}><ScoreBadge s={weighted >= 90 ? 'AA' : weighted >= 80 ? 'A' : 'B'} num={weighted} /></div>
            <div style={{ background: 'var(--fm-surface)', borderRadius: 10, padding: '12px 14px', fontSize: 12.5, color: 'var(--fm-muted)', lineHeight: 1.5, textAlign: 'left', marginBottom: 18 }}>
              Recomendación del modelo: <b style={{ color: 'var(--fm-accent)' }}>aprobar y publicar</b>. Garantía sólida y track record del desarrollador por encima del umbral.
            </div>
            {decision ? (
              <div style={{ padding: '14px', borderRadius: 10, background: decision === 'aprobar' ? 'var(--fm-mint)' : '#FBE9E2', color: decision === 'aprobar' ? 'var(--fm-accent-deep)' : '#C2502A', fontWeight: 600, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <Icon name={decision === 'aprobar' ? 'check' : 'x'} size={18} />{decision === 'aprobar' ? 'Proyecto aprobado' : 'Proyecto rechazado'}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <Btn variant="primary" full icon="check" onClick={() => setDecision('aprobar')}>Aprobar y publicar</Btn>
                <Btn variant="ghost" full onClick={() => setDecision('rechazar')}>Rechazar</Btn>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}

function KYC() {
  const [queue, setQueue] = React.useState(KYC_QUEUE);
  const check = (v) => v === 'OK' ? 'var(--fm-accent)' : v === 'Alerta' ? '#C2502A' : v === 'N/A' ? 'var(--fm-muted)' : '#C98A12';
  const setEstado = (id, estado) => setQueue((q) => q.map((k) => k.id === id ? { ...k, estado } : k));
  return (
    <div style={{ padding: 'var(--fm-pagepad)' }}>
      <Eyebrow>Compliance · Ley 25.326 · CNV</Eyebrow>
      <h1 style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 32, letterSpacing: '-0.03em', margin: '8px 0 4px' }}>KYC / Compliance</h1>
      <p style={{ color: 'var(--fm-muted)', fontSize: 15, margin: 0, maxWidth: 600 }}>Validación automática de identidad y origen de fondos. Onboarding estricto vía Renaper y Nosis.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginTop: 24 }}>
        {[['Pendientes', queue.filter((k) => k.estado === 'Pendiente').length, '#C98A12'], ['Observados', queue.filter((k) => k.estado === 'Observado').length, '#C2502A'], ['Aprobados hoy', 2, 'var(--fm-accent)'], ['Tiempo medio', '4 min', 'var(--fm-ink)']].map(([k, v, c], i) => (
          <Card key={i} pad="16px 18px"><div style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 26, color: c }}>{v}</div><div style={{ fontSize: 12.5, color: 'var(--fm-muted)', marginTop: 4 }}>{k}</div></Card>
        ))}
      </div>

      <Card style={{ marginTop: 18, padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--fm-line)' }}>
              {['Solicitante', 'Tipo', 'Renaper', 'Nosis/Veraz', 'Origen fondos', 'Riesgo', 'Estado', 'Acción'].map((h, i) => (
                <th key={i} style={{ textAlign: 'left', padding: '13px 18px', fontFamily: 'var(--fm-mono)', fontSize: 10.5, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--fm-muted)', fontWeight: 500 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {queue.map((k) => (
              <tr key={k.id} className="fm-row" style={{ borderBottom: '1px solid var(--fm-line)' }}>
                <td style={{ padding: '13px 18px' }}><div style={{ fontWeight: 600, fontSize: 14 }}>{k.nombre}</div><div style={{ fontFamily: 'var(--fm-mono)', fontSize: 11, color: 'var(--fm-muted)' }}>{k.id} · {k.fecha}</div></td>
                <td style={{ padding: '13px 18px', fontSize: 13 }}>{k.tipo}</td>
                {[k.renaper, k.nosis, k.fondos].map((v, j) => (
                  <td key={j} style={{ padding: '13px 18px' }}><span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12.5, fontWeight: 600, color: check(v) }}>
                    <span style={{ width: 7, height: 7, borderRadius: 999, background: check(v) }} />{v}</span></td>
                ))}
                <td style={{ padding: '13px 18px' }}><span style={{ fontSize: 12.5, fontWeight: 600, color: k.riesgo === 'Bajo' ? 'var(--fm-accent)' : k.riesgo === 'Medio' ? '#C98A12' : '#C2502A' }}>{k.riesgo}</span></td>
                <td style={{ padding: '13px 18px' }}><StatusPill estado={k.estado} /></td>
                <td style={{ padding: '11px 18px' }}>
                  {(k.estado === 'Pendiente' || k.estado === 'Observado') ? (
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button onClick={() => setEstado(k.id, 'Aprobado')} title="Aprobar" style={{ width: 32, height: 32, borderRadius: 8, border: 'none', cursor: 'pointer', background: 'var(--fm-mint)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="check" size={16} color="var(--fm-accent-deep)" /></button>
                      <button onClick={() => setEstado(k.id, 'Observado')} title="Observar" style={{ width: 32, height: 32, borderRadius: 8, border: '1px solid var(--fm-line)', cursor: 'pointer', background: 'var(--fm-card)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="alert" size={16} color="#C98A12" /></button>
                    </div>
                  ) : <Icon name="check" size={16} color="var(--fm-accent)" />}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function Fondos() {
  const f = FONDOS;
  const compPct = Math.round(f.comprometido / f.custodia * 100);
  return (
    <div style={{ padding: 'var(--fm-pagepad)' }}>
      <Eyebrow>Vehículo regulado · custodia de terceros</Eyebrow>
      <h1 style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 32, letterSpacing: '-0.03em', margin: '8px 0 4px' }}>Fondos & custodia</h1>
      <p style={{ color: 'var(--fm-muted)', fontSize: 15, margin: 0, maxWidth: 620 }}>La plataforma no toma el dinero: gestiona el flujo. Los fondos se custodian en un vehículo regulado por la CNV.</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 18, marginTop: 24, alignItems: 'start' }}>
        <Card>
          <Eyebrow style={{ marginBottom: 18 }}>Capital bajo custodia</Eyebrow>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <span style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 44, letterSpacing: '-0.03em' }}>{fmtUSD(f.custodia)}</span>
          </div>
          <div style={{ display: 'flex', height: 40, borderRadius: 12, overflow: 'hidden', marginTop: 20, border: '1px solid var(--fm-line)' }}>
            <div style={{ width: compPct + '%', background: 'var(--fm-accent)', display: 'flex', alignItems: 'center', paddingLeft: 14, color: '#fff', fontSize: 12.5, fontWeight: 600 }}>Comprometido {compPct}%</div>
            <div style={{ flex: 1, background: 'var(--fm-mint)', display: 'flex', alignItems: 'center', paddingLeft: 14, color: 'var(--fm-accent-deep)', fontSize: 12.5, fontWeight: 600 }}>Disponible</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginTop: 24 }}>
            <div><div style={{ fontSize: 12.5, color: 'var(--fm-muted)' }}>Comprometido en proyectos</div><div style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 22, marginTop: 3 }}>{fmtUSD(f.comprometido)}</div></div>
            <div><div style={{ fontSize: 12.5, color: 'var(--fm-muted)' }}>Disponible para invertir</div><div style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 22, marginTop: 3, color: 'var(--fm-accent)' }}>{fmtUSD(f.disponible)}</div></div>
          </div>
        </Card>
        <Card>
          <Eyebrow style={{ marginBottom: 14 }}>Estructura del vehículo</Eyebrow>
          {[['Vehículo', f.vehiculo, 'layers'], ['Fiduciario', f.fiduciario, 'shield'], ['Garantía típica', 'Hipoteca 1er grado', 'lock'], ['Auditoría', 'Logs inmutables · trazable', 'doc']].map(([k, v, ic], i) => (
            <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '12px 0', borderBottom: i < 3 ? '1px solid var(--fm-line)' : 'none' }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--fm-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon name={ic} size={18} color="var(--fm-accent-deep)" /></div>
              <div><div style={{ fontSize: 12, color: 'var(--fm-muted)' }}>{k}</div><div style={{ fontWeight: 600, fontSize: 14, marginTop: 1 }}>{v}</div></div>
            </div>
          ))}
        </Card>
      </div>

      <Card style={{ marginTop: 18 }}>
        <Eyebrow style={{ marginBottom: 16 }}>Proyectos financiados</Eyebrow>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
          {PROJECTS.filter((p) => p.estado !== 'Cerrado').slice(0, 3).map((p) => (
            <div key={p.id} style={{ background: 'var(--fm-surface)', borderRadius: 12, padding: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span style={{ fontWeight: 600, fontSize: 14 }}>{p.address}</span><ScoreBadge s={p.scoring} size="sm" /></div>
              <div style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 20, marginTop: 10 }}>{fmtUSD(p.montoTotal)}</div>
              <div style={{ fontSize: 12, color: 'var(--fm-muted)', marginBottom: 8 }}>Comprometido · {p.recaudado}% recaudado</div>
              <Progress pct={p.recaudado} h={6} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

Object.assign(window, { Originacion, Scoring, KYC, Fondos });
