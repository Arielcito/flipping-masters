// inv-market.jsx — Inversor: Marketplace, ProjectCard, ProjectDetail, InvestFlow

const getProject = (id) => PROJECTS.find((p) => p.id === id);

// Property imagery — real photo with gradient fallback
function PropImg({ p, h = 168, big }) {
  const [ok, setOk] = React.useState(true);
  const src = (window.PROJECT_FOTOS || {})[p.id];
  return (
    <div style={{ height: h, borderRadius: big ? 16 : 'calc(var(--fm-radius) * 1px - 1px)', position: 'relative', overflow: 'hidden',
      background: `linear-gradient(135deg, color-mix(in srgb, var(--fm-accent) 78%, #0a3a24) 0%, var(--fm-accent-deep) 100%)` }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.16, backgroundImage: 'repeating-linear-gradient(135deg, #fff 0 1px, transparent 1px 14px)' }} />
      {src && ok && <img src={src} alt={p.address} loading="lazy" onError={() => setOk(false)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />}
      {!(src && ok) && <Icon name="building" size={big ? 56 : 38} color="#ffffff" style={{ position: 'absolute', left: 18, bottom: 16, opacity: 0.35 }} />}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,18,12,0.55) 0%, transparent 42%)' }} />
      <span style={{ position: 'absolute', bottom: 12, left: 14, fontFamily: 'var(--fm-mono)', fontSize: 10.5, letterSpacing: '0.08em', color: '#fff', opacity: 0.92, textShadow: '0 1px 4px rgba(0,0,0,0.4)' }}>{p.barrio.toUpperCase()}</span>
    </div>
  );
}

function ProjectCard({ p, onOpen }) {
  return (
    <Card hover pad="0" style={{ overflow: 'hidden', cursor: 'pointer', display: 'flex', flexDirection: 'column' }}>
      <div onClick={() => onOpen(p.id)} style={{ position: 'relative' }}>
        <PropImg p={p} />
        <div style={{ position: 'absolute', top: 12, right: 12, display: 'flex', gap: 6 }}>
          <StatusPill estado={p.estado} />
        </div>
      </div>
      <div onClick={() => onOpen(p.id)} style={{ padding: 'var(--fm-cardpad)', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
          <div>
            <div style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 19, letterSpacing: '-0.02em' }}>{p.address}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: 'var(--fm-muted)', marginTop: 2 }}>
              <Icon name="mapPin" size={14} color="var(--fm-muted)" />{p.barrio} · {p.tipo}
            </div>
          </div>
          <ScoreBadge s={p.scoring} size="sm" />
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
          {[['TIR est.', fmtPct(p.tir), true], ['Plazo', p.plazo + ' m'], ['Desde', fmtUSDk(p.ticketMin)]].map(([k, v, a], i) => (
            <div key={i} style={{ flex: 1, background: 'var(--fm-surface)', borderRadius: 10, padding: '10px 11px' }}>
              <div style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 16.5, color: a ? 'var(--fm-accent)' : 'var(--fm-ink)' }}>{v}</div>
              <div style={{ fontSize: 11, color: 'var(--fm-muted)', marginTop: 1 }}>{k}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16, marginBottom: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
            <span style={{ color: 'var(--fm-muted)' }}>Recaudado</span>
            <span style={{ fontWeight: 600 }}>{p.recaudado}% · {fmtUSDk(p.montoTotal)}</span>
          </div>
          <Progress pct={p.recaudado} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 13, paddingTop: 13, borderTop: '1px solid var(--fm-line)', fontSize: 12.5, color: 'var(--fm-muted)' }}>
          <Icon name="shield" size={15} color="var(--fm-accent)" />{p.garantia}
        </div>
      </div>
    </Card>
  );
}

function Marketplace({ route, setRoute }) {
  const [filter, setFilter] = React.useState('Todos');
  const filters = ['Todos', 'Recaudando', 'En obra', 'Cerrado'];
  const list = filter === 'Todos' ? PROJECTS : PROJECTS.filter((p) => p.estado === filter);
  const abiertos = PROJECTS.filter((p) => p.estado !== 'Cerrado').length;
  const tirProm = (PROJECTS.reduce((s, p) => s + p.tir, 0) / PROJECTS.length);
  return (
    <div style={{ padding: 'var(--fm-pagepad)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <Eyebrow>Originación · Proyectos verificados</Eyebrow>
          <h1 style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 32, letterSpacing: '-0.03em', margin: '8px 0 4px' }}>Marketplace de flipping</h1>
          <p style={{ color: 'var(--fm-muted)', fontSize: 15, margin: 0 }}>Cada proyecto pasa por scoring propio y se respalda con garantía real.</p>
        </div>
      </div>

      {/* summary strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginTop: 24 }}>
        {[['Proyectos abiertos', abiertos, 'building'], ['TIR promedio', fmtPct(Number(tirProm.toFixed(1))), 'trending'], ['Capital en obra', fmtUSD(1690000), 'layers'], ['Ticket mínimo', 'US$ 5.000', 'wallet']].map(([k, v, ic], i) => (
          <Card key={i} pad="16px 18px" style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
            <div style={{ width: 40, height: 40, borderRadius: 11, background: 'var(--fm-mint)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon name={ic} size={20} color="var(--fm-accent-deep)" />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 21, letterSpacing: '-0.02em', lineHeight: 1 }}>{v}</div>
              <div style={{ fontSize: 12, color: 'var(--fm-muted)', marginTop: 4 }}>{k}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* filters */}
      <div style={{ display: 'flex', gap: 8, marginTop: 26, marginBottom: 18, alignItems: 'center' }}>
        {filters.map((f) => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding: '8px 15px', borderRadius: 999, border: '1px solid', cursor: 'pointer', fontFamily: 'var(--fm-body)', fontWeight: 600, fontSize: 13,
            background: filter === f ? 'var(--fm-ink)' : 'var(--fm-card)', color: filter === f ? 'var(--fm-bg)' : 'var(--fm-ink)', borderColor: filter === f ? 'var(--fm-ink)' : 'var(--fm-line)' }}>{f}</button>
        ))}
        <div style={{ flex: 1 }} />
        <button style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '8px 15px', borderRadius: 999, border: '1px solid var(--fm-line)', cursor: 'pointer', background: 'var(--fm-card)', fontFamily: 'var(--fm-body)', fontWeight: 600, fontSize: 13, color: 'var(--fm-ink)' }}>
          <Icon name="filter" size={15} color="var(--fm-muted)" />Filtros
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))', gap: 18 }}>
        {list.map((p) => <ProjectCard key={p.id} p={p} onOpen={(id) => setRoute({ ...route, view: 'projectDetail', params: { id } })} />)}
      </div>
    </div>
  );
}

function MetricRow({ label, value, accent }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--fm-line)' }}>
      <span style={{ fontSize: 13.5, color: 'var(--fm-muted)' }}>{label}</span>
      <span style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 15, color: accent ? 'var(--fm-accent)' : 'var(--fm-ink)' }}>{value}</span>
    </div>
  );
}

function ProjectDetail({ route, setRoute }) {
  const p = getProject(route.params.id);
  if (!p) return null;
  const back = () => setRoute({ ...route, view: 'marketplace', params: {} });
  return (
    <div style={{ padding: 'var(--fm-pagepad)' }}>
      <button onClick={back} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--fm-muted)', fontFamily: 'var(--fm-body)', fontSize: 13.5, fontWeight: 600, marginBottom: 18, padding: 0, whiteSpace: 'nowrap' }}>
        <Icon name="arrowLeft" size={17} color="var(--fm-muted)" />Volver al marketplace
      </button>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 24, alignItems: 'start' }}>
        {/* left */}
        <div>
          <PropImg p={p} h={300} big />
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 20, flexWrap: 'wrap' }}>
            <StatusPill estado={p.estado} />
            <ScoreBadge s={p.scoring} num={p.scoreNum} />
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 13, color: 'var(--fm-muted)' }}><Icon name="shield" size={15} color="var(--fm-accent)" />{p.garantia}</span>
          </div>
          <h1 style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 34, letterSpacing: '-0.03em', margin: '14px 0 4px' }}>{p.address}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--fm-muted)', fontSize: 15 }}>
            <Icon name="mapPin" size={16} color="var(--fm-muted)" />{p.barrio} · {p.tipo} · {p.m2} m²
          </div>

          <Card style={{ marginTop: 24 }}>
            <Eyebrow>Tesis de inversión</Eyebrow>
            <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--fm-ink)', margin: '12px 0 0' }}>{p.tesis}</p>
          </Card>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginTop: 18 }}>
            <Card>
              <Eyebrow style={{ marginBottom: 6 }}>Métricas clave</Eyebrow>
              <MetricRow label="TIR estimada" value={fmtPct(p.tir)} accent />
              <MetricRow label="Plazo del proyecto" value={p.plazo + ' meses'} />
              <MetricRow label="Valor de compra" value={fmtUSD(p.valorCompra)} />
              <MetricRow label="Valor de venta est." value={fmtUSD(p.valorVentaEst)} />
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0 0' }}>
                <span style={{ fontSize: 13.5, color: 'var(--fm-muted)' }}>Desvío presupuestario</span>
                <span style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 15, color: p.desvio <= 0 ? 'var(--fm-accent)' : '#C2502A' }}>{p.desvio > 0 ? '+' : ''}{fmtPct(p.desvio)}</span>
              </div>
            </Card>
            <Card>
              <Eyebrow style={{ marginBottom: 6 }}>Estructura & garantía</Eyebrow>
              <MetricRow label="Vehículo" value="Fideicomiso FM I" />
              <MetricRow label="Garantía" value={p.garantia === 'Hipoteca 1er grado' ? 'Hipoteca 1°' : 'Fideicomitido'} />
              <MetricRow label="Co-investment dev." value={fmtPct(p.coInvest)} accent />
              <MetricRow label="Fiduciario" value="TMF Trust" />
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0 0' }}>
                <span style={{ fontSize: 13.5, color: 'var(--fm-muted)' }}>Desarrollador</span>
                <span style={{ fontWeight: 600, fontSize: 14 }}>{p.desarrollador}</span>
              </div>
            </Card>
          </div>

          {/* obra preview */}
          <Card style={{ marginTop: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <Eyebrow>Avance de obra · en vivo</Eyebrow>
              <span style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, color: 'var(--fm-accent)', fontSize: 16 }}>{p.avance}%</span>
            </div>
            {HITOS.slice(0, 4).map((h, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '9px 0' }}>
                <div style={{ width: 22, height: 22, borderRadius: 999, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: h.estado === 'completo' ? 'var(--fm-accent)' : h.estado === 'en-curso' ? 'var(--fm-mint)' : 'var(--fm-surface)',
                  border: h.estado === 'pendiente' ? '1px solid var(--fm-line)' : 'none' }}>
                  {h.estado === 'completo' && <Icon name="check" size={13} color="#fff" />}
                  {h.estado === 'en-curso' && <span style={{ width: 7, height: 7, borderRadius: 999, background: 'var(--fm-accent)' }} />}
                </div>
                <span style={{ flex: 1, fontSize: 13.5, color: h.estado === 'pendiente' ? 'var(--fm-muted)' : 'var(--fm-ink)', fontWeight: h.estado === 'en-curso' ? 600 : 400 }}>{h.fase}</span>
                <span style={{ fontFamily: 'var(--fm-mono)', fontSize: 12, color: 'var(--fm-muted)' }}>{h.pct}%</span>
              </div>
            ))}
          </Card>
        </div>

        {/* right invest rail */}
        <div style={{ position: 'sticky', top: 88 }}>
          <Card style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: 'var(--fm-cardpad)', borderBottom: '1px solid var(--fm-line)' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <span style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 38, color: 'var(--fm-accent)', letterSpacing: '-0.03em' }}>{fmtPct(p.tir)}</span>
                <span style={{ fontSize: 13, color: 'var(--fm-muted)', whiteSpace: 'nowrap' }}>TIR estimada</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, margin: '18px 0 7px' }}>
                <span style={{ color: 'var(--fm-muted)' }}>Recaudado</span>
                <span style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>{p.recaudado}% · {fmtUSDk(p.montoTotal)}</span>
              </div>
              <Progress pct={p.recaudado} h={10} />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18 }}>
                <div><div style={{ fontSize: 12, color: 'var(--fm-muted)' }}>Ticket mínimo</div><div style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 18 }}>{fmtUSD(p.ticketMin)}</div></div>
                <div style={{ textAlign: 'right' }}><div style={{ fontSize: 12, color: 'var(--fm-muted)' }}>Plazo</div><div style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 18 }}>{p.plazo} meses</div></div>
              </div>
            </div>
            <div style={{ padding: 'var(--fm-cardpad)' }}>
              {p.estado === 'Cerrado' ? (
                <Btn variant="ghost" full>Proyecto cerrado · TIR real {fmtPct(p.tirReal)}</Btn>
              ) : (
                <Btn variant="primary" full icon="arrowRight" onClick={() => setRoute({ ...route, view: 'invest', params: { id: p.id } })}>Invertir en este proyecto</Btn>
              )}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, marginTop: 13, fontSize: 12, color: 'var(--fm-muted)' }}>
                <Icon name="lock" size={14} color="var(--fm-muted)" />Custodia en {FONDOS.vehiculo}
              </div>
            </div>
          </Card>
          <Card style={{ marginTop: 16, display: 'flex', gap: 12, alignItems: 'center', background: 'var(--fm-surface)', border: 'none' }}>
            <Icon name="repeat" size={20} color="var(--fm-accent)" />
            <div style={{ fontSize: 12.5, color: 'var(--fm-muted)', lineHeight: 1.4 }}>Podés vender tu participación en el <b style={{ color: 'var(--fm-ink)' }}>mercado secundario</b> antes del cierre.</div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function InvestFlow({ route, setRoute, onInvest }) {
  const p = getProject(route.params.id);
  const [step, setStep] = React.useState(1);
  const [monto, setMonto] = React.useState(p ? Math.max(p.ticketMin, 10000) : 10000);
  if (!p) return null;
  const cuotapartes = Math.floor(monto / 1000);
  const retornoEst = monto * (p.tir / 100) * (p.plazo / 12);
  const fee = monto * 0.015;
  const steps = ['Monto', 'Revisión', 'Confirmado'];
  return (
    <div style={{ padding: 'var(--fm-pagepad)', maxWidth: 720, margin: '0 auto' }}>
      <button onClick={() => setRoute({ ...route, view: 'projectDetail', params: { id: p.id } })} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--fm-muted)', fontFamily: 'var(--fm-body)', fontSize: 13.5, fontWeight: 600, marginBottom: 22, padding: 0, whiteSpace: 'nowrap' }}>
        <Icon name="arrowLeft" size={17} color="var(--fm-muted)" />Volver al proyecto
      </button>
      {/* stepper */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
        {steps.map((s, i) => (
          <React.Fragment key={s}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <div style={{ width: 28, height: 28, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 13,
                background: step > i + 1 ? 'var(--fm-accent)' : step === i + 1 ? 'var(--fm-ink)' : 'var(--fm-surface)', color: step >= i + 1 ? '#fff' : 'var(--fm-muted)' }}>
                {step > i + 1 ? <Icon name="check" size={15} color="#fff" /> : i + 1}</div>
              <span style={{ fontSize: 13.5, fontWeight: 600, color: step >= i + 1 ? 'var(--fm-ink)' : 'var(--fm-muted)' }}>{s}</span>
            </div>
            {i < steps.length - 1 && <div style={{ flex: 1, height: 1.5, background: step > i + 1 ? 'var(--fm-accent)' : 'var(--fm-line)' }} />}
          </React.Fragment>
        ))}
      </div>

      {step === 1 && (
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 18, borderBottom: '1px solid var(--fm-line)' }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--fm-mint)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="building" size={24} color="var(--fm-accent-deep)" /></div>
            <div><div style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 18 }}>{p.address}</div><div style={{ fontSize: 13, color: 'var(--fm-muted)' }}>{p.barrio} · TIR est. {fmtPct(p.tir)}</div></div>
          </div>
          <div style={{ marginTop: 22 }}>
            <Eyebrow style={{ marginBottom: 10 }}>¿Cuánto querés invertir?</Eyebrow>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 44, letterSpacing: '-0.03em' }}>
              <span style={{ color: 'var(--fm-muted)', fontSize: 26 }}>US$</span>{fmtNum(monto)}
            </div>
            <input type="range" min={p.ticketMin} max={100000} step={1000} value={monto} onChange={(e) => setMonto(Number(e.target.value))} className="fm-range" style={{ width: '100%', marginTop: 14 }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--fm-muted)', marginTop: 4 }}><span>Mín {fmtUSDk(p.ticketMin)}</span><span>US$ 100K</span></div>
            <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
              {[5000, 10000, 25000, 50000].map((v) => (
                <button key={v} onClick={() => setMonto(v)} style={{ flex: 1, padding: '9px', borderRadius: 10, border: '1px solid', cursor: 'pointer', fontFamily: 'var(--fm-body)', fontWeight: 600, fontSize: 13,
                  background: monto === v ? 'var(--fm-mint)' : 'var(--fm-card)', borderColor: monto === v ? 'var(--fm-accent)' : 'var(--fm-line)', color: monto === v ? 'var(--fm-accent-deep)' : 'var(--fm-ink)' }}>{fmtUSDk(v)}</button>
              ))}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 22 }}>
            <div style={{ background: 'var(--fm-surface)', borderRadius: 12, padding: '14px 16px' }}><div style={{ fontSize: 12, color: 'var(--fm-muted)' }}>Cuotapartes</div><div style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 20 }}>{cuotapartes}</div></div>
            <div style={{ background: 'var(--fm-mint)', borderRadius: 12, padding: '14px 16px' }}><div style={{ fontSize: 12, color: 'var(--fm-accent-deep)' }}>Retorno estimado</div><div style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 20, color: 'var(--fm-accent-deep)' }}>+{fmtUSD(retornoEst)}</div></div>
          </div>
          <Btn variant="primary" full icon="arrowRight" style={{ marginTop: 22 }} onClick={() => setStep(2)}>Revisar inversión</Btn>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <Eyebrow style={{ marginBottom: 14 }}>Revisá tu inversión</Eyebrow>
          <MetricRow label="Proyecto" value={p.address} />
          <MetricRow label="Monto a invertir" value={fmtUSD(monto)} />
          <MetricRow label="Cuotapartes" value={cuotapartes} />
          <MetricRow label="Comisión de gestión (1,5%)" value={fmtUSD(fee)} />
          <MetricRow label="TIR estimada" value={fmtPct(p.tir)} accent />
          <MetricRow label="Retorno estimado al cierre" value={'+' + fmtUSD(retornoEst)} accent />
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', background: 'var(--fm-surface)', borderRadius: 12, padding: '14px 16px', marginTop: 18 }}>
            <Icon name="shield" size={18} color="var(--fm-accent)" style={{ flexShrink: 0, marginTop: 1 }} />
            <div style={{ fontSize: 12.5, color: 'var(--fm-muted)', lineHeight: 1.5 }}>Tus fondos se custodian en <b style={{ color: 'var(--fm-ink)' }}>{FONDOS.vehiculo}</b> ({FONDOS.fiduciario}). La inversión queda respaldada por {p.garantia.toLowerCase()}.</div>
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 22 }}>
            <Btn variant="ghost" onClick={() => setStep(1)}>Atrás</Btn>
            <Btn variant="primary" full icon="check" onClick={() => { onInvest(monto); setStep(3); }}>Confirmar inversión</Btn>
          </div>
        </Card>
      )}

      {step === 3 && (
        <Card style={{ textAlign: 'center', padding: '48px 32px' }}>
          <div style={{ width: 72, height: 72, borderRadius: 999, background: 'var(--fm-mint)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}><Icon name="check" size={38} color="var(--fm-accent)" strokeWidth={2.2} /></div>
          <h2 style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 26, letterSpacing: '-0.02em', margin: '0 0 8px' }}>¡Inversión confirmada!</h2>
          <p style={{ color: 'var(--fm-muted)', fontSize: 15, margin: '0 auto 26px', maxWidth: 380, lineHeight: 1.5 }}>Invertiste {fmtUSD(monto)} en {p.address}. Vas a poder seguir el avance de obra en tiempo real desde tu portfolio.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <Btn variant="ghost" onClick={() => setRoute({ ...route, view: 'marketplace', params: {} })}>Ver más proyectos</Btn>
            <Btn variant="primary" icon="wallet" onClick={() => setRoute({ ...route, view: 'portfolio', params: {} })}>Ir a mi portfolio</Btn>
          </div>
        </Card>
      )}
    </div>
  );
}

Object.assign(window, { Marketplace, ProjectDetail, InvestFlow, ProjectCard, MetricRow, getProject, PropImg });
