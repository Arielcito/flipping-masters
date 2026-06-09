// data.jsx — mock data for Flipping Masters (es-AR)
// Flipping inmobiliario en CABA. Proyectos, portfolio, obra, mercado secundario, KYC, scoring.

const PROJECTS = [
  {
    id: 'cabello-3200', address: 'Cabello 3200', barrio: 'Palermo', tipo: 'Reforma integral + reventa',
    tir: 28.5, plazo: 14, scoring: 'A', scoreNum: 87, avance: 45, ticketMin: 5000,
    montoTotal: 420000, recaudado: 68, garantia: 'Hipoteca 1er grado', coInvest: 15,
    estado: 'En obra', m2: 142, desarrollador: 'Estudio Norte SRL', desvio: -2.1,
    valorCompra: 285000, valorVentaEst: 470000,
    tesis: 'Departamento de 3 ambientes en pozo de valor. Reforma integral de cocina, baños e instalaciones para reposicionar en segmento premium de Palermo. Salida por reventa a usuario final.',
  },
  {
    id: 'gorriti-4500', address: 'Gorriti 4500', barrio: 'Palermo Soho', tipo: 'Reciclaje + ampliación',
    tir: 24.1, plazo: 12, scoring: 'AA', scoreNum: 91, avance: 20, ticketMin: 5000,
    montoTotal: 560000, recaudado: 42, garantia: 'Inmueble fideicomitido', coInvest: 20,
    estado: 'En obra', m2: 188, desarrollador: 'Grupo Delta', desvio: 0.8,
    valorCompra: 390000, valorVentaEst: 640000,
    tesis: 'PH con potencial de ampliación en azotea. Reciclaje completo + suite adicional. Zona de alta demanda y baja oferta de PH reciclados.',
  },
  {
    id: 'thames-1600', address: 'Thames 1600', barrio: 'Villa Crespo', tipo: 'Demolición + obra nueva',
    tir: 32.4, plazo: 20, scoring: 'B', scoreNum: 74, avance: 8, ticketMin: 10000,
    montoTotal: 720000, recaudado: 25, garantia: 'Hipoteca 1er grado', coInvest: 25,
    estado: 'Recaudando', m2: 240, desarrollador: 'Constructora Sur', desvio: 0,
    valorCompra: 410000, valorVentaEst: 880000,
    tesis: 'Lote con casa a demoler. Obra nueva de 4 unidades para venta fraccionada. Mayor TIR con mayor plazo y riesgo de obra.',
  },
  {
    id: 'honduras-5400', address: 'Honduras 5400', barrio: 'Palermo Hollywood', tipo: 'Flip rápido',
    tir: 26.0, plazo: 9, scoring: 'AA', scoreNum: 93, avance: 70, ticketMin: 5000,
    montoTotal: 310000, recaudado: 88, garantia: 'Hipoteca 1er grado', coInvest: 18,
    estado: 'En obra', m2: 96, desarrollador: 'Estudio Norte SRL', desvio: -3.4,
    valorCompra: 220000, valorVentaEst: 345000,
    tesis: 'Monoambiente amplio para puesta a punto cosmética y reventa en menos de 9 meses. Bajo riesgo de obra, alta rotación.',
  },
  {
    id: 'libertador-2800', address: 'Av. Libertador 2800', barrio: 'Recoleta', tipo: 'Puesta en valor',
    tir: 19.8, plazo: 18, scoring: 'A', scoreNum: 85, avance: 0, ticketMin: 15000,
    montoTotal: 980000, recaudado: 12, garantia: 'Inmueble fideicomitido', coInvest: 30,
    estado: 'Recaudando', m2: 310, desarrollador: 'Grupo Delta', desvio: 0,
    valorCompra: 720000, valorVentaEst: 1180000,
    tesis: 'Piso señorial sobre Av. Libertador. Restauración de detalles de época + actualización tecnológica. Ticket alto, perfil institucional.',
  },
  {
    id: 'malabia-800', address: 'Malabia 800', barrio: 'Almagro', tipo: 'Reciclaje',
    tir: 21.5, plazo: 11, scoring: 'A', scoreNum: 82, avance: 100, ticketMin: 5000,
    montoTotal: 265000, recaudado: 100, garantia: 'Hipoteca 1er grado', coInvest: 15,
    estado: 'Cerrado', m2: 78, desarrollador: 'Constructora Sur', desvio: -1.2,
    valorCompra: 175000, valorVentaEst: 268000, tirReal: 22.8,
    tesis: 'Dos ambientes reciclado y vendido. Proyecto cerrado con TIR real por encima de la estimada.',
  },
];

// Hitos de obra (para control de obra / Waze de la obra)
const HITOS = [
  { fase: 'Compra y escrituración', pct: 100, estado: 'completo', fecha: '12 Feb 2026' },
  { fase: 'Demolición y retiro', pct: 100, estado: 'completo', fecha: '03 Mar 2026' },
  { fase: 'Instalaciones (agua, gas, electricidad)', pct: 60, estado: 'en-curso', fecha: 'Est. 28 Jun' },
  { fase: 'Albañilería y revoques', pct: 30, estado: 'en-curso', fecha: 'Est. 15 Jul' },
  { fase: 'Terminaciones y pintura', pct: 0, estado: 'pendiente', fecha: 'Est. 20 Ago' },
  { fase: 'Reventa / salida', pct: 0, estado: 'pendiente', fecha: 'Est. 30 Sep' },
];

const CERTIFICADOS = [
  { id: 'C-014', titulo: 'Avance instalaciones eléctricas', fecha: '02 Jun 2026', monto: 18400, estado: 'Aprobado', fotos: 6 },
  { id: 'C-013', titulo: 'Cañerías de agua y cloacas', fecha: '24 May 2026', monto: 22100, estado: 'Aprobado', fotos: 8 },
  { id: 'C-012', titulo: 'Demolición completa', fecha: '03 Mar 2026', monto: 15700, estado: 'Aprobado', fotos: 12 },
  { id: 'C-015', titulo: 'Revoques planta baja', fecha: '06 Jun 2026', monto: 12900, estado: 'En revisión', fotos: 4 },
];

const PRESUPUESTO = [
  { rubro: 'Compra del inmueble', presupuestado: 285000, ejecutado: 285000 },
  { rubro: 'Demolición y movimiento', presupuestado: 16000, ejecutado: 15700 },
  { rubro: 'Instalaciones', presupuestado: 42000, ejecutado: 40500 },
  { rubro: 'Albañilería', presupuestado: 38000, ejecutado: 11200 },
  { rubro: 'Terminaciones', presupuestado: 31000, ejecutado: 0 },
  { rubro: 'Honorarios y gestión', presupuestado: 24000, ejecutado: 14000 },
];

// Portfolio del inversor
const PORTFOLIO = [
  { id: 'cabello-3200', address: 'Cabello 3200', barrio: 'Palermo', invertido: 15000, valorActual: 16280, tir: 28.5, avance: 45, estado: 'En obra' },
  { id: 'honduras-5400', address: 'Honduras 5400', barrio: 'Palermo Hollywood', invertido: 10000, valorActual: 11450, tir: 26.0, avance: 70, estado: 'En obra' },
  { id: 'gorriti-4500', address: 'Gorriti 4500', barrio: 'Palermo Soho', invertido: 20000, valorActual: 20900, tir: 24.1, avance: 20, estado: 'En obra' },
  { id: 'malabia-800', address: 'Malabia 800', barrio: 'Almagro', invertido: 8000, valorActual: 9824, tir: 22.8, avance: 100, estado: 'Cerrado' },
];

// Mercado secundario — cuotapartes en venta
const SECUNDARIO = [
  { id: 'S-201', address: 'Cabello 3200', barrio: 'Palermo', vendedor: 'Inversor #4821', nominal: 5000, precio: 5180, prima: 3.6, avance: 45, tir: 28.5, dias: 2 },
  { id: 'S-202', address: 'Gorriti 4500', barrio: 'Palermo Soho', vendedor: 'Fondo Adamant', nominal: 25000, precio: 25600, prima: 2.4, avance: 20, tir: 24.1, dias: 5 },
  { id: 'S-203', address: 'Honduras 5400', barrio: 'Palermo Hollywood', vendedor: 'Inversor #1190', nominal: 5000, precio: 5420, prima: 8.4, avance: 70, tir: 26.0, dias: 1 },
  { id: 'S-204', address: 'Libertador 2800', barrio: 'Recoleta', vendedor: 'Inversor #3302', nominal: 15000, precio: 14850, prima: -1.0, avance: 0, tir: 19.8, dias: 9 },
];

// KYC queue (admin / compliance)
const KYC_QUEUE = [
  { id: 'K-5521', nombre: 'María Forteza', tipo: 'Persona física', estado: 'Pendiente', renaper: 'OK', nosis: 'OK', fondos: 'En revisión', riesgo: 'Bajo', fecha: 'Hoy 09:42' },
  { id: 'K-5520', nombre: 'Adamant Capital SA', tipo: 'Institucional', estado: 'Pendiente', renaper: 'N/A', nosis: 'OK', fondos: 'OK', riesgo: 'Bajo', fecha: 'Hoy 08:10' },
  { id: 'K-5519', nombre: 'Juan P. Bermúdez', tipo: 'Persona física', estado: 'Observado', renaper: 'OK', nosis: 'Alerta', fondos: 'Pendiente', riesgo: 'Medio', fecha: 'Ayer 17:20' },
  { id: 'K-5518', nombre: 'Lucía Andreani', tipo: 'Persona física', estado: 'Aprobado', renaper: 'OK', nosis: 'OK', fondos: 'OK', riesgo: 'Bajo', fecha: 'Ayer 14:05' },
  { id: 'K-5517', nombre: 'Fideicomiso Roble', tipo: 'Institucional', estado: 'Aprobado', renaper: 'N/A', nosis: 'OK', fondos: 'OK', riesgo: 'Bajo', fecha: '06 Jun' },
];

// Originación / scoring (admin) — proyectos en evaluación
const ORIGINACION = [
  {
    id: 'O-118', address: 'Costa Rica 4400', barrio: 'Palermo', desarrollador: 'Estudio Norte SRL',
    estado: 'En scoring', scoreNum: 88, tirEst: 27.2, plazo: 13, monto: 460000,
    factores: [
      { k: 'Ubicación y demanda', v: 92 },
      { k: 'Margen estimado (TIR)', v: 85 },
      { k: 'Track record desarrollador', v: 90 },
      { k: 'Calidad de garantía', v: 95 },
      { k: 'Riesgo de obra', v: 78 },
      { k: 'Liquidez de salida', v: 82 },
    ],
  },
  {
    id: 'O-117', address: 'Bonpland 2100', barrio: 'Palermo Hollywood', desarrollador: 'Grupo Delta',
    estado: 'Aprobado', scoreNum: 90, tirEst: 25.6, plazo: 12, monto: 520000, factores: [],
  },
  {
    id: 'O-116', address: 'Aráoz 900', barrio: 'Villa Crespo', desarrollador: 'Constructora Sur',
    estado: 'Rechazado', scoreNum: 61, tirEst: 18.2, plazo: 22, monto: 680000, factores: [],
  },
];

const FONDOS = { custodia: 2840000, comprometido: 1920000, disponible: 920000, vehiculo: 'Fideicomiso Financiero FM I', fiduciario: 'TMF Trust (registrado CNV)' };

// Fotos por proyecto (Unsplash · inmuebles / reformas / obra). El gradiente queda de respaldo.
const Q = '?auto=format&fit=crop&w=1000&q=70';
const PROJECT_FOTOS = {
  'cabello-3200': 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750' + Q,
  'gorriti-4500': 'https://images.unsplash.com/photo-1448630360428-65456885c650' + Q,
  'thames-1600': 'https://images.unsplash.com/photo-1503387762-592deb58ef4e' + Q,
  'honduras-5400': 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2' + Q,
  'libertador-2800': 'https://images.unsplash.com/photo-1493809842364-78817add7ffb' + Q,
  'malabia-800': 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267' + Q,
};
// Fotos de avance de obra (construcción / reforma) — IDs confirmados
const CONSTR_FOTOS = [
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd' + Q,
  'https://images.unsplash.com/photo-1541888946425-d81bb19240f5' + Q,
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e' + Q,
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2' + Q,
  'https://images.unsplash.com/photo-1493809842364-78817add7ffb' + Q,
  'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267' + Q,
];

Object.assign(window, { PROJECTS, HITOS, CERTIFICADOS, PRESUPUESTO, PORTFOLIO, SECUNDARIO, KYC_QUEUE, ORIGINACION, FONDOS, PROJECT_FOTOS, CONSTR_FOTOS });
