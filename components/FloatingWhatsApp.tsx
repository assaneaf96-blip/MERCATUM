'use client'

import { useEffect, useState } from 'react'
import { DEFAULT_SETTINGS, getSiteSettings, saveSiteSettings } from '@/lib/store'
import { fetchSettingsFromDb } from '@/lib/supabaseService'

/**
 * Floating WhatsApp contact button rendered globally across all site pages.
 */
export default function FloatingWhatsApp() {
  const [contactPhone, setContactPhone] = useState(DEFAULT_SETTINGS.contactPhone)

  useEffect(() => {
    const syncFromLocal = () => {
      const current = getSiteSettings()
      if (current.contactPhone) {
        setContactPhone(current.contactPhone)
      }
    }

    syncFromLocal()

    fetchSettingsFromDb()
      .then((remote) => {
        if (remote) {
          saveSiteSettings(remote)
          if (remote.contactPhone) {
            setContactPhone(remote.contactPhone)
          }
        }
      })
      .catch(() => {})

    window.addEventListener('storage', syncFromLocal)
    window.addEventListener('mercatum:settings_updated', syncFromLocal)
    return () => {
      window.removeEventListener('storage', syncFromLocal)
      window.removeEventListener('mercatum:settings_updated', syncFromLocal)
    }
  }, [])

  const whatsappPhone = (contactPhone || '+34691349840').replace(/[^0-9]/g, '')
  const message = encodeURIComponent(
    'Hola, me gustaría obtener más información sobre los productos de BECKENHOGAR.'
  )

  return (
    <a
      href={`https://wa.me/${whatsappPhone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      title="Contactar por WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 group focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
    >
      <svg className="w-8 h-8 fill-current drop-shadow" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.983.536 1.776.793 2.791.793 3.182 0 5.768-2.587 5.768-5.766.001-3.183-2.585-5.779-5.768-5.779zm3.435 8.163c-.144.404-.836.774-1.17.822-.311.045-.71.074-2.146-.521-1.838-.761-3.003-2.646-3.094-2.768-.092-.122-.746-.992-.746-1.892 0-.9.472-1.343.64-1.526.168-.184.368-.23.491-.23.123 0 .245.001.353.007.114.006.267-.043.418.32.155.372.531 1.297.577 1.39.046.092.077.2.015.323-.061.123-.092.2-.184.308-.092.107-.193.24-.276.323-.092.093-.188.194-.081.378.107.184.475.784 1.02 1.268.703.626 1.295.82 1.479.912.184.092.291.077.4-.046.107-.123.46-.537.583-.721.123-.184.246-.153.414-.092.169.061 1.074.507 1.258.599.184.092.307.138.353.215.046.077.046.446-.098.85z" />
        <path d="M12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.662 1.436 5.18L2 22l4.981-1.399C8.423 21.498 10.155 22 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.2c-1.63 0-3.15-.47-4.44-1.28l-.32-.2-2.96.83.84-2.88-.21-.33C4.1 14.98 3.6 13.53 3.6 12c0-4.63 3.77-8.4 8.4-8.4 4.63 0 8.4 3.77 8.4 8.4 0 4.63-3.77 8.4-8.4 8.4z" />
      </svg>
    </a>
  )
}
