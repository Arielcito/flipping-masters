// onboarding.jsx — Onboarding + KYC wizard (full-screen overlay)

function Onboarding({ onClose, onDone }) {
  const [step, setStep] = React.useState(0);
  const [tipo, setTipo] = React.useState('fisica');
  const steps = ['Tipo de cuenta', 'Identidad', 'Origen de fondos', 'Verificación'];
  const next = () => step < 3 ? setStep(step + 1) : onDone();

  const Field = ({ label, ph, val }) => (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, color: 'var(--fm-muted)', marginBottom: 6 }}>{label}</label>
      <input defaultValue={val} placeholder={ph} style={{ width: '100%', height: 46, padding: '0 15px', borderRadius: 11, border: '1px solid var(--fm-line)', background: 'var(--fm-bg)', fontFamily: 'var(--fm-body)', fontSize: 14.5, color: 'var(--fm-ink)', outline: 'none', boxSizing: 'border-box' }} />
    </div>
  );

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', background: 'var(--fm-bg)' }}>
      {/* Left brand panel */}
      <div style={{ width: '40%', maxWidth: 520, background: 'var(--fm-ink)', color: 'var(--fm-bg)', padding: '48px 48px', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -80, right: -80, width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, var(--fm-accent) 0%, transparent 70%)', opacity: 0.35 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, position: 'relative' }}>
          <div style={{ width: 38, height: 38, background: 'var(--fm-bg)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="20" height="20" viewBox="0 0 34 34" fill="none"><path d="M17 6 L28 26 L6 26 Z" fill="var(--fm-accent)" /></svg>
          </div>
          <div style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 21, letterSpacing: '-0.03em' }}>Flipping<span style={{ color: 'var(--fm-accent)' }}>Masters</span></div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>
          <h1 style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 38, letterSpacing: '-0.03em', lineHeight: 1.08, margin: 0 }}>El flipping inmobiliario, líquido.</h1>
          <p style={{ fontSize: 15.5, lineHeight: 1.6, opacity: 0.7, marginTop: 16, maxWidth: 360 }}>Invertí en proyectos con garantía real, seguí la obra en tiempo real y salí cuando quieras.</p>
          <div style={{ marginTop: 34, display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[['shield', 'Garantía hipotecaria en cada proyecto'], ['chart', 'Control de obra visual y auditable'], ['repeat', 'Mercado secundario para liquidez']].map(([ic, t], i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon name={ic} size={19} color="var(--fm-accent)" /></div>
                <span style={{ fontSize: 14.5, opacity: 0.9 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ fontFamily: 'var(--fm-mono)', fontSize: 11.5, opacity: 0.5, position: 'relative' }}>Custodia en Fideicomiso Financiero · Registrado CNV</div>
      </div>

      {/* Right form */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 48px' }}>
          <div style={{ display: 'flex', gap: 8 }}>
            {steps.map((s, i) => (
              <div key={i} style={{ height: 4, width: 40, borderRadius: 999, background: i <= step ? 'var(--fm-accent)' : 'var(--fm-line)', transition: 'background .3s' }} />
            ))}
          </div>
          <button onClick={onClose} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--fm-muted)', fontFamily: 'var(--fm-body)', fontSize: 13.5, fontWeight: 600 }}>Explorar la plataforma<Icon name="arrowRight" size={16} color="var(--fm-muted)" /></button>
        </div>

        <div style={{ flex: 1, padding: '20px 48px 48px', maxWidth: 560, width: '100%' }}>
          <Eyebrow>Paso {step + 1} de 4 · {steps[step]}</Eyebrow>

          {step === 0 && (
            <div style={{ marginTop: 18 }}>
              <h2 style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 27, letterSpacing: '-0.02em', margin: '0 0 6px' }}>¿Cómo vas a invertir?</h2>
              <p style={{ color: 'var(--fm-muted)', fontSize: 14.5, margin: '0 0 22px' }}>Modular: desde el inversor individual hasta tickets institucionales.</p>
              {[['fisica', 'Persona física', 'Invertí desde US$ 5.000 con co-investment.', 'users'], ['institucional', 'Inversor institucional / fondo', 'Tickets grandes, co-investment y due diligence dedicada.', 'layers']].map(([v, t, d, ic]) => (
                <button key={v} onClick={() => setTipo(v)} style={{ display: 'flex', alignItems: 'center', gap: 16, width: '100%', textAlign: 'left', padding: '18px 20px', borderRadius: 14, cursor: 'pointer', marginBottom: 12,
                  border: '1.5px solid', borderColor: tipo === v ? 'var(--fm-accent)' : 'var(--fm-line)', background: tipo === v ? 'var(--fm-mint)' : 'var(--fm-card)' }}>
                  <div style={{ width: 46, height: 46, borderRadius: 12, background: tipo === v ? 'var(--fm-accent)' : 'var(--fm-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon name={ic} size={22} color={tipo === v ? '#fff' : 'var(--fm-muted)'} /></div>
                  <div style={{ flex: 1 }}><div style={{ fontWeight: 700, fontSize: 16 }}>{t}</div><div style={{ fontSize: 13, color: 'var(--fm-muted)', marginTop: 2 }}>{d}</div></div>
                  <div style={{ width: 22, height: 22, borderRadius: 999, border: '2px solid', borderColor: tipo === v ? 'var(--fm-accent)' : 'var(--fm-line)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{tipo === v && <span style={{ width: 11, height: 11, borderRadius: 999, background: 'var(--fm-accent)' }} />}</div>
                </button>
              ))}
            </div>
          )}

          {step === 1 && (
            <div style={{ marginTop: 18 }}>
              <h2 style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 27, letterSpacing: '-0.02em', margin: '0 0 6px' }}>Validemos tu identidad</h2>
              <p style={{ color: 'var(--fm-muted)', fontSize: 14.5, margin: '0 0 22px' }}>Verificación automática contra Renaper. Tus datos viajan cifrados.</p>
              <Field label="Nombre completo" val="María Forteza" />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}><Field label="DNI" ph="00.000.000" /><Field label="CUIT/CUIL" ph="00-00000000-0" /></div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', background: 'var(--fm-surface)', borderRadius: 12, padding: '14px 16px', marginTop: 6 }}>
                <Icon name="camera" size={20} color="var(--fm-accent)" /><div style={{ flex: 1, fontSize: 13.5, color: 'var(--fm-muted)' }}>Subí foto del DNI (frente y dorso) + selfie</div><Btn variant="subtle" size="sm">Subir</Btn>
              </div>
            </div>
          )}

          {step === 2 && (
            <div style={{ marginTop: 18 }}>
              <h2 style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 27, letterSpacing: '-0.02em', margin: '0 0 6px' }}>Origen de fondos</h2>
              <p style={{ color: 'var(--fm-muted)', fontSize: 14.5, margin: '0 0 22px' }}>Validamos licitud vía Nosis/Veraz. Requisito de la CNV y la Ley 25.326.</p>
              <Field label="Actividad / profesión" ph="Ej: Profesional independiente" />
              <Field label="Origen de los fondos a invertir" ph="Ej: Ahorros, venta de inmueble" />
              <div style={{ display: 'flex', gap: 11, alignItems: 'flex-start', padding: '14px 16px', background: 'var(--fm-mint)', borderRadius: 12, marginTop: 6 }}>
                <Icon name="lock" size={18} color="var(--fm-accent-deep)" style={{ flexShrink: 0, marginTop: 1 }} /><div style={{ fontSize: 13, color: 'var(--fm-accent-deep)', lineHeight: 1.5 }}>La información se valida automáticamente y queda registrada de forma trazable e inmutable.</div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ marginTop: 18 }}>
              <h2 style={{ fontFamily: 'var(--fm-display)', fontWeight: 700, fontSize: 27, letterSpacing: '-0.02em', margin: '0 0 22px' }}>Verificando tu cuenta</h2>
              {[['Identidad (Renaper)', 'Validada'], ['Antecedentes (Nosis)', 'Sin alertas'], ['Origen de fondos', 'Aprobado'], ['Perfil de riesgo', 'Bajo']].map(([k, v], i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '15px 18px', background: 'var(--fm-card)', border: '1px solid var(--fm-line)', borderRadius: 12, marginBottom: 10 }}>
                  <div style={{ width: 30, height: 30, borderRadius: 999, background: 'var(--fm-mint)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="check" size={17} color="var(--fm-accent)" strokeWidth={2.2} /></div>
                  <span style={{ flex: 1, fontWeight: 600, fontSize: 14.5 }}>{k}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--fm-accent)' }}>{v}</span>
                </div>
              ))}
            </div>
          )}

          <div style={{ display: 'flex', gap: 12, marginTop: 30 }}>
            {step > 0 && <Btn variant="ghost" onClick={() => setStep(step - 1)}>Atrás</Btn>}
            <Btn variant="primary" full icon={step === 3 ? 'check' : 'arrowRight'} onClick={next}>{step === 3 ? 'Ingresar a la plataforma' : 'Continuar'}</Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Onboarding });
