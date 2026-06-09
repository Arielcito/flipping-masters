# Flipping Masters · App

Prototipo clickeable hi-fi de **Flipping Masters** — plataforma privada de inversión en
*flipping* inmobiliario (Argentina/CAFI). Handoff de Claude Design, dirección **B · Retorno**
(off-white + verde señal `#0E9F5B`, Space Grotesk + Spline Sans, cifras en mono).

## Roles (intercambiables desde el topbar)

- **Inversor** — Marketplace · Detalle de proyecto (TIR, garantía, scoring, avance) · Flujo de
  inversión en 3 pasos · Portfolio · Mercado secundario.
- **Desarrollador** — Control de obra (el "Waze" de la obra) · Certificados · Financiamiento.
- **Gestor/Admin** — Originación · Scoring · KYC/Compliance · Fondos & custodia.
- **Onboarding + KYC** — wizard de alta de 4 pasos.

Panel de **Tweaks**: color de acento, tipografía display y densidad — se propagan en vivo.

## Stack

HTML + CSS + React 18 (vía Babel standalone en el browser). Sitio 100% estático, sin build.
Datos de muestra; las fotos de obra cargan por URL con fallback a gradiente.

## Correr local

```bash
npx serve .
```

Servir por http (no `file://`, porque Babel carga los `.jsx` por fetch).
