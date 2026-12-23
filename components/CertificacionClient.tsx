'use client'

import { useEffect, useState } from 'react'
import { DEFAULT_SETTINGS, getSiteSettings, saveSiteSettings, type SiteSettings } from '@/lib/store'
import { fetchSettingsFromDb } from '@/lib/supabaseService'

const TRUST_SEALS = [
  { icon: '🛡️', label: 'GDPR Compliance', bg: 'bg-[#1e3a8a]' },
  { icon: '🔒', label: '100% SECURE SSL', bg: 'bg-[#d97706]' },
  { icon: '⭐', label: 'TRUSTED SHOPS GUARANTEE', bg: 'bg-[#0f172a]' },
  { icon: '🤝', label: 'CONFIANZA ONLINE', bg: 'bg-[#7c3aed]' },
]

export default function CertificacionClient() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS)

  useEffect(() => {
    setSettings(getSiteSettings())
    fetchSettingsFromDb()
      .then((remote) => {
        if (remote) {
          setSettings(remote)
          saveSiteSettings(remote)
        }
      })
      .catch(() => {})

    const handleUpdate = () => setSettings(getSiteSettings())
    window.addEventListener('storage', handleUpdate)
    window.addEventListener('mercatum:settings_updated', handleUpdate)
    return () => {
      window.removeEventListener('storage', handleUpdate)
      window.removeEventListener('mercatum:settings_updated', handleUpdate)
    }
  }, [])

  const siteName = settings.siteName?.trim() || 'BECKENHOGAR'
  const legalCompanyName = settings.legalCompanyName?.trim() || '[Razón social]'
  const legalCif = settings.legalCif?.trim() || '[CIF/NIF]'
  const legalDuns = settings.legalDuns?.trim() || '[Número D-U-N-S]'
  const legalForm = settings.legalForm?.trim() || '[Forma jurídica]'
  const legalRegistry = settings.legalRegistry?.trim() || '[N.º de expediente / Hoja registral]'
  const legalConstitutionDate =
    settings.legalConstitutionDate?.trim() || '[Fecha de constitución]'
  const legalLastUpdateDate = settings.legalLastUpdateDate?.trim() || '[Fecha último cambio]'
  const legalAddress =
    settings.legalAddress?.trim() || settings.contactAddress?.trim() || '[Domicilio fiscal]'
  const legalEmail = settings.contactEmail?.trim() || 'contacto@beckenhogar.com'

  const registrationFields = [
    { label: 'NOMBRE COMERCIAL', value: siteName, bold: true },
    { label: 'RAZÓN SOCIAL', value: legalCompanyName, bold: true },
    { label: 'FORMA JURÍDICA', value: legalForm, bold: true },
    { label: 'CIF / NIF', value: legalCif, bold: true },
    { label: 'NÚMERO D-U-N-S', value: legalDuns, bold: true },
    { label: 'SITIO WEB OFICIAL', value: 'www.beckenhogar.com', highlight: true },
    { label: 'DOMICILIO FISCAL', value: legalAddress },
    { label: 'CORREO ARCO & CONTACTO', value: legalEmail },
    { label: 'FECHA DE CONSTITUCIÓN', value: legalConstitutionDate, bold: true },
    { label: 'FECHA ÚLTIMO CAMBIO', value: legalLastUpdateDate, bold: true },
  ]

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
      <div className="px-6 sm:px-8 py-6 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-purple-100 text-purple-800 px-3 py-1 text-[11px] font-bold uppercase tracking-wider mb-2">
            Acreditación Oficial de Conformidad
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-serif tracking-tight">
            CERTIFICADO DE OPERACIONES COMERCIALES
          </h1>
          <p className="mt-1 text-sm text-slate-600 font-medium">
            Verificación pública del registro oficial · Transparencia Mercantil y Privacidad Digital
          </p>
        </div>

        <a
          href="/legal/certificado-operaciones-comerciales.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 text-xs font-bold shadow-sm transition-colors"
        >
          <span>📄</span>
          <span>Descargar PDF Oficial</span>
        </a>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              N.º DE EXPEDIENTE REGISTRADO
            </span>
            <span className="mt-0.5 block text-xl font-extrabold text-slate-900 font-mono">
              {legalRegistry}
            </span>
          </div>
          <div className="sm:text-right">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              ESTADO DE REGISTRO
            </span>
            <span className="mt-1 inline-block rounded-full bg-green-100 text-green-800 px-3 py-1 text-xs font-extrabold">
              ✓ ACTIVO / VERIFICADO
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {registrationFields.map((field) => (
            <div key={field.label} className="rounded-xl bg-white p-4 border border-slate-200">
              <strong className="block text-[11px] font-bold uppercase tracking-wide text-slate-500 mb-1">
                {field.label}
              </strong>
              <span
                className={`text-sm break-words ${
                  field.highlight
                    ? 'text-blue-600 font-bold'
                    : field.bold
                      ? 'text-slate-900 font-bold'
                      : 'text-slate-800 font-medium'
                }`}
              >
                {field.value}
              </span>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 sm:p-6 space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 mb-2">
              Declaración de Conformidad y Cumplimiento Legal
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed mb-3">
              Por medio del presente registro público, se verifica que la plataforma digital{' '}
              <strong>{siteName}</strong> cumple los protocolos normativos aplicables a las operaciones
              comerciales en línea en España y la Unión Europea:
            </p>
            <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
              <li>
                <strong>Protección de Datos Personales:</strong> Cumplimiento de la normativa vigente sobre
                tratamiento y seguridad de los datos de carácter personal (RGPD / LOPDGDD), garantizando
                los derechos ARCO.
              </li>
              <li>
                <strong>Seguridad de Transacciones:</strong> Uso de protocolos de cifrado SSL/TLS y canales
                verificados para proteger la confidencialidad en cada pedido.
              </li>
              <li>
                <strong>Transparencia y Garantía Legal:</strong> Información clara al consumidor, derecho de
                desistimiento y garantía legal mínima de 3 años conforme a la Directiva Europea de Consumo.
              </li>
            </ul>
          </div>

          <div className="pt-3 border-t border-slate-200">
            <h3 className="text-sm font-bold text-slate-900 mb-1">Constancia de Validez</h3>
            <p className="text-sm text-slate-600">
              El titular del dominio <strong>www.beckenhogar.com</strong> asume la titularidad de los
              servicios comercializados y la conformidad operativa frente a los usuarios durante todo el
              período de vigencia del certificado.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 text-center">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">
            Sellos Digitales y Verificación de Registro
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {TRUST_SEALS.map((seal) => (
              <div
                key={seal.label}
                className={`${seal.bg} text-white px-4 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-2`}
              >
                <span>{seal.icon}</span>
                <span>{seal.label}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-500 break-all">
            URL de verificación oficial:{' '}
            <span className="font-semibold text-blue-600">
              https://www.beckenhogar.com/legal/certificacion
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}
