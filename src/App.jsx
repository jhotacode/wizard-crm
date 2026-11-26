import { useState } from 'react'
import './index.css'

const SECTORES = [
  { id: 'consultorio', label: 'Consultorio / Salud' },
  { id: 'comercio',    label: 'Comercio / Tienda' },
  { id: 'restaurante', label: 'Restaurante' },
  { id: 'taller',      label: 'Taller mecánico' },
  { id: 'inmobiliaria',label: 'Inmobiliaria' },
  { id: 'educacion',   label: 'Educación' },
  { id: 'servicios',   label: 'Servicios profesionales' },
  { id: 'otro',        label: 'Otro' },
]

const ICONOS = {
  consultorio: <><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></>,
  comercio:    <><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></>,
  restaurante: <><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></>,
  taller:      <><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></>,
  inmobiliaria:<><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>,
  educacion:   <><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></>,
  servicios:   <><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></>,
  otro:        <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
}

const PASOS_META = [
  { titulo: 'Tipo de negocio',  sub: 'Selecciona tu sector' },
  { titulo: 'Tu empresa',       sub: 'Nombre, país y color' },
  { titulo: 'Datos de acceso',  sub: 'Nombre, correo y zona horaria' },
  { titulo: 'Tu URL',           sub: 'Dirección web única de tu CRM' },
]

const PAISES = [
  { code: 'EC', label: 'Ecuador',        dial: '+593', moneda: 'USD' },
  { code: 'PA', label: 'Panamá',         dial: '+507', moneda: 'USD' },
  { code: 'CO', label: 'Colombia',       dial: '+57',  moneda: 'COP' },
  { code: 'CR', label: 'Costa Rica',     dial: '+506', moneda: 'CRC' },
  { code: 'US', label: 'Estados Unidos', dial: '+1',   moneda: 'USD' },
  { code: 'CA', label: 'Canadá',         dial: '+1',   moneda: 'CAD' },
]

const MONEDAS = [
  { code: 'USD', label: 'USD — Dólar' },
  { code: 'COP', label: 'COP — Peso colombiano' },
  { code: 'CRC', label: 'CRC — Colón costarricense' },
  { code: 'CAD', label: 'CAD — Dólar canadiense' },
  { code: 'PAB', label: 'PAB — Balboa panameño' },
  { code: 'EUR', label: 'EUR — Euro' },
]

const ZONAS = {
  EC: 'America/Guayaquil',
  PA: 'America/Panama',
  CO: 'America/Bogota',
  CR: 'America/Costa_Rica',
  US: 'America/New_York',
  CA: 'America/Toronto',
}

const INPUT = 'w-full px-4 py-3 text-sm bg-white border border-gris-200 rounded-campo text-gris-900 placeholder:text-gris-400 focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 transition-all'

export default function App() {
  const [paso, setPaso] = useState(0)
  const [datos, setDatos] = useState({
    sector: '', razonSocial: '', identificacion: '', pais: 'EC',
    codigoPais: '+593', moneda: 'USD', telefono: '', nombreAdmin: '', email: '', zonaHoraria: 'America/Guayaquil',
    idioma: 'es', subdominio: '', colorPrincipal: '#7c3aed', logo: null,
  })
  const [listo, setListo] = useState(false)
  const [enviando, setEnviando] = useState(false)
  const [errorEnvio, setErrorEnvio] = useState('')
  const [passwordGenerada, setPasswordGenerada] = useState('')

  const set = (k, v) => setDatos(d => ({ ...d, [k]: v }))

  const puedeAvanzar = () => {
    if (paso === 0) return datos.sector !== ''
    if (paso === 1) return datos.razonSocial.trim() !== ''
    if (paso === 2) return datos.nombreAdmin.trim() !== '' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.email)
    if (paso === 3) return /^[a-z0-9-]{3,30}$/.test(datos.subdominio)
    return true
  }

  const avanzar = async () => {
    if (paso < PASOS_META.length - 1) { setPaso(p => p + 1); return }
    setEnviando(true)
    setErrorEnvio('')
    try {
      const res = await fetch('/api/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombreAdmin:    datos.nombreAdmin,
          email:          datos.email,
          razonSocial:    datos.razonSocial,
          colorPrincipal: datos.colorPrincipal,
          subdominio:     datos.subdominio,
          pais:           datos.pais,
          moneda:         datos.moneda,
          zonaHoraria:    datos.zonaHoraria,
          idioma:         datos.idioma,
        }),
      })
      const json = await res.json()
      if (!res.ok) { setErrorEnvio(json.mensaje || 'Error al crear la cuenta.'); return }
      setPasswordGenerada(json.password)
      setListo(true)
    } catch {
      setErrorEnvio('No se pudo conectar con el servidor. Intenta de nuevo.')
    } finally {
      setEnviando(false)
    }
  }

  if (listo) return <Exito datos={datos} password={passwordGenerada} />

  return (
    <div className="min-h-screen flex font-sans">
      {/* ── Sidebar ──────────────────────────────────────── */}
      <aside className="hidden lg:flex lg:w-5/12 xl:w-[42%] flex-col justify-between p-10 relative overflow-hidden sidebar-bg">
        {/* Top */}
        <div>
          {/* Logo */}
          <div className="flex items-center gap-3 mb-12">
            <span className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(124,58,237,0.18)', border: '1px solid rgba(124,58,237,0.3)' }}>
              <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" aria-hidden="true">
                <path d="M10 2C5.58 2 2 5.36 2 9.5c0 1.6.5 3.08 1.36 4.3L2 18l4.42-1.3A8.14 8.14 0 0 0 10 17c4.42 0 8-3.36 8-7.5S14.42 2 10 2Z" fill="rgba(167,139,250,1)"/>
                <path d="M7.5 9.5h5M7.5 12h3" stroke="rgba(46,16,101,1)" strokeWidth="1.4" strokeLinecap="round"/>
              </svg>
            </span>
            <span className="text-white font-semibold text-sm tracking-tight">CRM Pro</span>
          </div>

          {/* Headline */}
          <div className="mb-12">
            <h1 className="text-white text-[22px] font-bold leading-snug tracking-tight mb-2.5">
              Tu CRM listo<br />en minutos.
            </h1>
            <p className="text-white/40 text-[13px] leading-relaxed">
              Llena los datos de tu negocio y en cuatro pasos tendrás tu plataforma lista para atender clientes por WhatsApp.
            </p>
          </div>

          {/* Step list */}
          <nav>
            <div className="space-y-1">
              {PASOS_META.map((p, i) => {
                const done    = i < paso
                const active  = i === paso
                const pending = i > paso
                return (
                  <div key={i} className={`flex items-start gap-3.5 px-3 py-2.5 rounded-xl transition-colors duration-150 ${active ? 'bg-white/[0.07]' : ''}`}>
                    {/* Bullet */}
                    <span className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold transition-all duration-200 ${
                      done    ? 'bg-violet-500 text-white' :
                      active  ? 'bg-white text-[#0b0b14]' :
                                'bg-white/[0.06] text-white/25 ring-1 ring-inset ring-white/10'
                    }`}>
                      {done
                        ? <svg viewBox="0 0 10 10" className="w-2.5 h-2.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M1.5 5.5l2.5 2.5L8.5 2.5"/></svg>
                        : i + 1
                      }
                    </span>
                    {/* Text */}
                    <div>
                      <p className={`text-[13px] font-semibold leading-5 ${active ? 'text-white' : done ? 'text-white/40' : 'text-white/20'}`}>
                        {p.titulo}
                      </p>
                      {active && (
                        <p className="text-[11px] text-white/35 mt-0.5">{p.sub}</p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </nav>
        </div>

      </aside>

      {/* ── Main panel ───────────────────────────────────── */}
      <main className="flex-1 flex items-center justify-center p-6 sm:p-10 bg-white">
        <div className="w-full max-w-[460px] animate-slide-up">

          {/* Mobile header */}
          <div className="flex items-center justify-between mb-5 lg:hidden">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)' }}>
                <svg viewBox="0 0 20 20" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
                  <path d="M10 2C5.58 2 2 5.36 2 9.5c0 1.6.5 3.08 1.36 4.3L2 18l4.42-1.3A8.14 8.14 0 0 0 10 17c4.42 0 8-3.36 8-7.5S14.42 2 10 2Z" fill="rgba(124,58,237,0.9)"/>
                </svg>
              </span>
              <span className="text-sm font-semibold text-gris-800">CRM Pro</span>
            </div>
            <span className="text-xs text-gris-400 font-medium tabular-nums">{paso + 1} / {PASOS_META.length}</span>
          </div>

          {/* Mobile progress */}
          <div className="flex gap-1.5 mb-8 lg:hidden">
            {PASOS_META.map((_, i) => (
              <span key={i} className={`h-[3px] flex-1 rounded-full transition-all duration-300 ${
                i < paso ? 'bg-violet-400' : i === paso ? 'bg-violet-600' : 'bg-gris-100'
              }`} />
            ))}
          </div>

          {/* Step heading */}
          <div className="mb-8">
            <h2 className="text-[28px] font-extrabold text-gris-900 tracking-tight leading-tight">
              {PASOS_META[paso].titulo}
            </h2>
            <p className="text-sm text-gris-500 mt-1.5">{PASOS_META[paso].sub}</p>
          </div>

          {/* Step content */}
          {paso === 0 && <PasoSector datos={datos} set={set} />}
          {paso === 1 && <PasoEmpresa datos={datos} set={set} />}
          {paso === 2 && <PasoAcceso datos={datos} set={set} />}
          {paso === 3 && <PasoUrl datos={datos} set={set} />}

          {errorEnvio && (
            <div className="mt-4 flex items-center gap-2.5 px-4 py-3 bg-red-50 border border-red-100 rounded-campo text-sm text-red-600">
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 shrink-0" aria-hidden="true">
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M8 5v3.5M8 11h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              {errorEnvio}
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-3 mt-7">
            {paso > 0 && (
              <button
                onClick={() => setPaso(p => p - 1)}
                className="px-5 py-3 text-sm font-semibold text-gris-600 bg-white border border-gris-200 rounded-campo hover:bg-gris-50 hover:border-gris-300 hover:text-gris-800 active:bg-gris-100 transition-all"
              >
                Atrás
              </button>
            )}
            <button
              onClick={avanzar}
              disabled={!puedeAvanzar() || enviando}
              className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-semibold text-white bg-violet-600 rounded-campo hover:bg-violet-700 active:bg-violet-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              {enviando ? (
                <>
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25"/>
                    <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="opacity-75"/>
                  </svg>
                  Creando cuenta…
                </>
              ) : paso === PASOS_META.length - 1 ? (
                <>
                  Crear mi cuenta
                  <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </>
              ) : (
                <>
                  Continuar
                  <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </>
              )}
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

/* ── Paso 1: Sector ─────────────────────────────────────── */
function PasoSector({ datos, set }) {
  return (
    <div className="grid grid-cols-2 gap-2.5">
      {SECTORES.map(s => (
        <button
          key={s.id}
          onClick={() => set('sector', s.id)}
          className={`group p-4 text-left rounded-tarjeta border-2 transition-all duration-150 ${
            datos.sector === s.id
              ? 'border-violet-500 bg-violet-50'
              : 'border-transparent bg-gris-50 hover:bg-gris-100/80 hover:border-gris-200'
          }`}
        >
          <span className={`inline-flex w-10 h-10 rounded-xl items-center justify-center mb-3 transition-all duration-150 ${
            datos.sector === s.id ? 'bg-violet-600 shadow-sm' : 'bg-white shadow-sm'
          }`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"
              className={`w-5 h-5 transition-colors ${datos.sector === s.id ? 'text-white' : 'text-gris-500'}`}>
              {ICONOS[s.id]}
            </svg>
          </span>
          <span className={`block text-[13px] font-semibold leading-snug ${
            datos.sector === s.id ? 'text-violet-900' : 'text-gris-700'
          }`}>
            {s.label}
          </span>
        </button>
      ))}
    </div>
  )
}

/* ── Paso 2: Empresa ────────────────────────────────────── */
function PasoEmpresa({ datos, set }) {
  const handlePais = p => {
    const pais = PAISES.find(x => x.code === p)
    set('pais', p)
    set('codigoPais', pais?.dial ?? '+1')
    set('moneda', pais?.moneda ?? 'USD')
    set('zonaHoraria', ZONAS[p] ?? 'America/Guayaquil')
  }
  return (
    <div className="space-y-5">
      <Campo label="Nombre del negocio" required>
        <input className={INPUT} placeholder="Ej. Clínica San Rafael" value={datos.razonSocial}
          onChange={e => set('razonSocial', e.target.value)} />
      </Campo>

      <div className="grid grid-cols-2 gap-4">
        <Campo label="País">
          <select className={INPUT} value={datos.pais} onChange={e => handlePais(e.target.value)}>
            {PAISES.map(p => <option key={p.code} value={p.code}>{p.label}</option>)}
          </select>
        </Campo>
        <Campo label="Moneda">
          <select className={INPUT} value={datos.moneda} onChange={e => set('moneda', e.target.value)}>
            {MONEDAS.map(m => <option key={m.code} value={m.code}>{m.label}</option>)}
          </select>
        </Campo>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Campo label="Identificación fiscal">
          <input className={INPUT} placeholder="RUC / NIT / EIN" value={datos.identificacion}
            onChange={e => set('identificacion', e.target.value)} />
        </Campo>
        <Campo label="Teléfono">
          <div className="flex rounded-campo border border-gris-200 bg-white overflow-hidden focus-within:ring-2 focus-within:ring-violet-500/25 focus-within:border-violet-500 transition-all">
            <select
              value={datos.codigoPais}
              onChange={e => set('codigoPais', e.target.value)}
              className="pl-3 pr-1 py-3 text-sm bg-transparent outline-none text-gris-700 border-r border-gris-200 shrink-0 cursor-pointer"
            >
              {PAISES.map(p => (
                <option key={p.code} value={p.dial}>{p.dial} {p.code}</option>
              ))}
            </select>
            <input
              className="flex-1 min-w-0 px-3 py-3 text-sm bg-transparent outline-none text-gris-900 placeholder:text-gris-400"
              placeholder="99 000 0000"
              value={datos.telefono}
              onChange={e => set('telefono', e.target.value.replace(/[^\d\s]/g, ''))}
            />
          </div>
        </Campo>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Campo label="Color principal">
          <div className="flex items-center gap-3 px-4 py-3 bg-white border border-gris-200 rounded-campo cursor-pointer hover:border-gris-300 transition-all">
            <input
              type="color"
              value={datos.colorPrincipal}
              onChange={e => set('colorPrincipal', e.target.value)}
              className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent p-0 shrink-0"
            />
            <span className="text-sm text-gris-700 font-mono tracking-wide">{datos.colorPrincipal}</span>
          </div>
        </Campo>
        <Campo label="Logo del negocio">
          <label className="flex items-center gap-2 px-4 py-3 bg-white border border-gris-200 rounded-campo cursor-pointer hover:bg-gris-50 hover:border-gris-300 transition-all">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-gris-400 shrink-0" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            <span className="text-sm text-gris-500 truncate">
              {datos.logo ? datos.logo.name : 'Subir imagen'}
            </span>
            <input type="file" accept="image/*" className="hidden"
              onChange={e => set('logo', e.target.files[0] ?? null)} />
          </label>
        </Campo>
      </div>
    </div>
  )
}

/* ── Paso 3: Acceso ─────────────────────────────────────── */
function PasoAcceso({ datos, set }) {
  return (
    <div className="space-y-5">
      <Campo label="Tu nombre completo" required>
        <input className={INPUT} placeholder="Ej. Juan Pérez" value={datos.nombreAdmin}
          onChange={e => set('nombreAdmin', e.target.value)} />
      </Campo>
      <Campo label="Correo de contacto" required>
        <input className={INPUT} type="email" placeholder="tu@empresa.com" value={datos.email}
          onChange={e => set('email', e.target.value)} />
      </Campo>
      <div className="grid grid-cols-2 gap-4">
        <Campo label="Zona horaria">
          <select className={INPUT} value={datos.zonaHoraria} onChange={e => set('zonaHoraria', e.target.value)}>
            {Object.values(ZONAS).filter((v, i, a) => a.indexOf(v) === i).map(z => (
              <option key={z} value={z}>{z.replace('America/', '')}</option>
            ))}
          </select>
        </Campo>
        <Campo label="Idioma de la plataforma">
          <select className={INPUT} value={datos.idioma} onChange={e => set('idioma', e.target.value)}>
            <option value="es">Español</option>
            <option value="en">English</option>
          </select>
        </Campo>
      </div>
      <div className="p-4 bg-amber-50 border border-amber-100 rounded-tarjeta">
        <p className="text-xs text-amber-700 leading-relaxed">
          <strong>Importante:</strong> el correo que ingreses será el usuario administrador. Usarás la contraseña temporal que recibirás al finalizar.
        </p>
      </div>
    </div>
  )
}

/* ── Paso 4: URL ────────────────────────────────────────── */
function PasoUrl({ datos, set }) {
  const valido = /^[a-z0-9-]{3,30}$/.test(datos.subdominio)
  const error = datos.subdominio && !valido
    ? 'Solo letras minúsculas, números y guiones (3–30 caracteres).'
    : ''
  return (
    <div className="space-y-5">
      <Campo label="Dirección web de tu CRM" required>
        <div className={`flex items-center rounded-campo border bg-white overflow-hidden transition-all ${
          error ? 'border-red-300 ring-2 ring-red-200' :
          datos.subdominio && valido ? 'border-violet-400 ring-2 ring-violet-500/20' :
          'border-gris-200 focus-within:ring-2 focus-within:ring-violet-500/25 focus-within:border-violet-500'
        }`}>
          <input
            className="flex-1 px-4 py-3 text-sm bg-transparent outline-none text-gris-900 placeholder:text-gris-400"
            placeholder="minegocio"
            value={datos.subdominio}
            onChange={e => set('subdominio', e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
          />
          <span className="px-4 py-3 text-xs text-gris-500 bg-gris-50 border-l border-gris-200 whitespace-nowrap font-medium">
            .tudominio.com
          </span>
        </div>
        {error && (
          <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1.5">
            <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3 shrink-0" aria-hidden="true">
              <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.2"/>
              <path d="M6 4v2.5M6 8h.01" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            {error}
          </p>
        )}
      </Campo>

      {datos.subdominio && valido && (
        <div className="p-4 bg-violet-50 rounded-tarjeta border border-violet-100 flex items-center gap-3">
          <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4 text-violet-500 shrink-0" aria-hidden="true">
            <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M6.5 10.5l2.5 2.5L14 7.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <div>
            <p className="text-[11px] text-violet-500 font-semibold mb-0.5">Tu URL quedará así</p>
            <p className="text-[13px] font-bold text-violet-900 font-mono">https://{datos.subdominio}.tudominio.com</p>
          </div>
        </div>
      )}

      <p className="text-xs text-gris-400 leading-relaxed">
        Esta será la dirección permanente de tu CRM. Elige algo que represente a tu negocio — no se puede cambiar después.
      </p>
    </div>
  )
}

/* ── Pantalla de éxito ──────────────────────────────────── */
function Exito({ datos, password }) {
  const [copiado, setCopiado] = useState(false)

  const copiar = () => {
    navigator.clipboard.writeText(password).then(() => {
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    }).catch(() => {})
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-6 font-sans">
      <div className="w-full max-w-sm animate-slide-up">

        {/* Icon */}
        <div className="flex justify-center mb-7">
          <span className="relative w-16 h-16 rounded-2xl bg-violet-600 flex items-center justify-center shadow-lg">
            <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 text-white" aria-hidden="true">
              <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-extrabold text-gris-900 tracking-tight mb-2">
            ¡Todo listo{datos.razonSocial ? `, ${datos.razonSocial}` : ''}!
          </h2>
          <p className="text-sm text-gris-500">
            Tu cuenta está lista. Guarda estos datos de acceso ahora — los necesitarás para ingresar.
          </p>
        </div>

        {/* Credential card */}
        {password && (
          <div className="mb-5 rounded-2xl overflow-hidden border border-gris-100">
            <div className="px-5 pt-5 pb-4" style={{ background: '#0b0b14' }}>
              <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-5">
                Acceso inicial
              </p>
              <div className="space-y-4">
                <div>
                  <p className="text-[11px] text-white/35 mb-1 font-medium">Correo</p>
                  <p className="text-sm font-semibold text-white">{datos.email}</p>
                </div>
                <div className="pt-4 border-t border-white/[0.07]">
                  <p className="text-[11px] text-white/35 mb-2 font-medium">Contraseña temporal</p>
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-base font-mono font-bold text-violet-400 tracking-wider break-all">{password}</p>
                    <button
                      onClick={copiar}
                      className={`shrink-0 px-3 py-1.5 text-[11px] font-bold rounded-lg transition-all ${
                        copiado
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-white/[0.08] hover:bg-white/[0.14] text-white/60'
                      }`}
                    >
                      {copiado ? '✓ Copiado' : 'Copiar'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-5 py-3 bg-amber-50 border-t border-amber-100 flex items-center gap-2">
              <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 text-amber-500 shrink-0" aria-hidden="true">
                <path d="M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2zm0 3v3.5m0 2h.01" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
              </svg>
              <p className="text-[11px] text-amber-700 font-medium">Se te pedirá cambiarla al primer ingreso.</p>
            </div>
          </div>
        )}

        {/* Summary */}
        <div className="bg-gris-50 rounded-xl border border-gris-100 p-5 mb-5">
          <p className="text-[10px] font-bold text-gris-400 uppercase tracking-widest mb-4">Resumen de tu cuenta</p>
          <div className="space-y-3">
            {[
              ['Negocio',        datos.razonSocial],
              ['Administrador',  datos.nombreAdmin],
              ['URL',            datos.subdominio ? `${datos.subdominio}.tudominio.com` : null],
              ['País',           PAISES.find(p => p.code === datos.pais)?.label],
            ].filter(([, v]) => v).map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-4">
                <span className="text-xs text-gris-400 shrink-0">{k}</span>
                <span className="text-xs font-semibold text-gris-800 text-right truncate">{v}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-gris-400">
          Recibirás un correo con instrucciones de acceso.
        </p>
      </div>
    </div>
  )
}

/* ── Campo ──────────────────────────────────────────────── */
function Campo({ label, required, children }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gris-500 mb-2 tracking-wide">
        {label}
        {required && <span className="text-error ml-0.5">*</span>}
      </label>
      {children}
    </div>
  )
}
