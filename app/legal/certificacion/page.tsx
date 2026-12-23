import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CertificacionClient from '@/components/CertificacionClient'

export const metadata: Metadata = {
  title: 'Verificación de Registro Oficial y Certificación — BECKENHOGAR',
  description:
    'Verificación oficial del Certificado de Operaciones Comerciales de BECKENHOGAR (Expediente ES-MERC-2026-0929). Conformidad operativa, protección de datos y seguridad SSL.',
}

export default function CertificacionPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#faf8f5] text-slate-800">
      <Navbar />

      <div className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/tienda"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-600 hover:text-stone-900 transition-colors"
          >
            ← Volver a la tienda
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 px-3.5 py-1 text-xs font-extrabold tracking-wide">
            ✓ REGISTRO OFICIAL ACTIVO Y VERIFICADO
          </span>
        </div>

        <CertificacionClient />
      </div>

      <Footer />
    </main>
  )
}
