'use client'

import { useEffect, useRef, useState } from 'react'

interface Testimonial {
  id: number
  stars: number
  quote: string
  author: string
  city: string
  product: string
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    stars: 5,
    quote:
      'El horno pirolítico y el mobiliario han transformado por completo nuestra cocina. Acabados impecables y una atención al cliente de primer nivel.',
    author: 'Alejandro & Elena V.',
    city: 'Madrid',
    product: 'Cocina & Electrodomésticos',
  },
  {
    id: 2,
    stars: 5,
    quote:
      'El conjunto de baño y la estufa superaron con creces nuestras expectativas. Materiales de primera calidad y entrega rápida con seguro.',
    author: 'Carmen B.',
    city: 'Barcelona',
    product: 'Baño & Climatización',
  },
  {
    id: 3,
    stars: 5,
    quote:
      'Piezas elegantes y robustas que aportan un toque único a nuestro hogar. La tramitación del pedido y la entrega fueron perfectas.',
    author: 'Javier M.',
    city: 'Valencia',
    product: 'Mobiliario de Hogar',
  },
  {
    id: 4,
    stars: 5,
    quote:
      'Pedí un palet de pellets y llegó puntual, bien paletizado y sin humedad. Excelente poder calorífico y muy poca ceniza. Repetiré seguro.',
    author: 'Francisco R.',
    city: 'Zaragoza',
    product: 'Pellets de Madera',
  },
  {
    id: 5,
    stars: 5,
    quote:
      'Atención por WhatsApp rapidísima antes de comprar. Me aconsejaron el modelo ideal de lavadora y el envío fue más rápido de lo previsto.',
    author: 'Lucía G.',
    city: 'Sevilla',
    product: 'Electrodomésticos',
  },
  {
    id: 6,
    stars: 5,
    quote:
      'La estufa de pellets calienta todo el salón en minutos. Embalaje muy protegido y relación calidad-precio difícil de igualar.',
    author: 'Miguel Ángel T.',
    city: 'Bilbao',
    product: 'Estufas de Pellets',
  },
  {
    id: 7,
    stars: 5,
    quote:
      'Todo llegó en perfecto estado y tal como aparecía en las fotos. Da gusto comprar en una tienda seria y con seguimiento continuo.',
    author: 'Sofía P.',
    city: 'Málaga',
    product: 'Hogar & Decoración',
  },
  {
    id: 8,
    stars: 5,
    quote:
      'Compramos una placa de inducción y el frigorífico para la reforma del piso. El equipo resolvió todas nuestras dudas con total transparencia.',
    author: 'David & Marta L.',
    city: 'Murcia',
    product: 'Reforma & Cocina',
  },
  {
    id: 9,
    stars: 5,
    quote:
      'Segunda compra que realizo con ellos y vuelve a ser un diez. Envío asegurado, trato cercano y productos originales de gran calidad.',
    author: 'Isabel S.',
    city: 'Alicante',
    product: 'Cliente Recurrente',
  },
  {
    id: 10,
    stars: 5,
    quote:
      'El palet de Naturpellet vino impecable y el precio es muy competitivo. La entrega a domicilio con descarga resultó comodísima.',
    author: 'Carlos H.',
    city: 'Valladolid',
    product: 'Calefacción & Pellets',
  },
]

export default function TestimonialsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartX = useRef<number | null>(null)

  const total = TESTIMONIALS.length

  const goNext = () => setActiveIndex((prev) => (prev + 1) % total)
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total)

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total)
    }, 4500)
    return () => clearInterval(timer)
  }, [isPaused, total])

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
    setIsPaused(true)
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX
      if (diff > 45) goNext()
      else if (diff < -45) goPrev()
    }
    touchStartX.current = null
    setIsPaused(false)
  }

  return (
    <section
      className="testimonials-section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">Opiniones verificadas de nuestros clientes</p>
          <h2>La experiencia BECKENHOGAR</h2>
        </div>
        <span className="text-xs font-semibold tracking-wider text-stone-500 tabular-nums">
          {activeIndex + 1} / {total}
        </span>
      </div>

      <div className="relative max-w-3xl mx-auto">
        {/* Carousel Viewport */}
        <div
          className="overflow-hidden rounded-2xl"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {TESTIMONIALS.map((item) => (
              <div key={item.id} className="w-full shrink-0 px-1 sm:px-2">
                <div className="testimonial-card text-center py-8 px-6 sm:py-10 sm:px-12 rounded-2xl border border-stone-200/80 bg-white shadow-sm">
                  <div className="stars text-amber-500 text-lg tracking-widest mb-4">
                    {'★'.repeat(item.stars)}
                  </div>
                  <p className="text-sm sm:text-base text-stone-700 leading-relaxed italic max-w-xl mx-auto mb-5">
                    « {item.quote} »
                  </p>
                  <div className="flex flex-col items-center gap-1">
                    <strong className="text-sm text-stone-900">
                      — {item.author}, {item.city}
                    </strong>
                    <span className="text-[11px] uppercase tracking-wider text-stone-500 font-medium">
                      ✓ Compra verificada · {item.product}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Previous / Next Controls */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Opinión anterior"
          className="absolute left-0 sm:-left-5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-white text-stone-800 border border-stone-200 shadow-md flex items-center justify-center text-xl leading-none cursor-pointer transition hover:scale-105 active:scale-95"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Siguiente opinión"
          className="absolute right-0 sm:-right-5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-white text-stone-800 border border-stone-200 shadow-md flex items-center justify-center text-xl leading-none cursor-pointer transition hover:scale-105 active:scale-95"
        >
          ›
        </button>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-5">
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Ver opinión ${idx + 1} de ${total}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer border-0 ${
                idx === activeIndex
                  ? 'w-6 bg-stone-900'
                  : 'w-2 bg-stone-300 hover:bg-stone-500'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
