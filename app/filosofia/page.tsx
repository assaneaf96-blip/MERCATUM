import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Nuestra Filosofía — BECKENHOGAR',
  description:
    'Filosofía & Arte de Vivir de BECKENHOGAR. La armonía entre su espacio y usted.',
}

export default function FilosofiaPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900">
      <Navbar />

      <div className="flex-1">
        {/* Manifesto */}
        <section className="manifesto">
          <p className="eyebrow">BECKENHOGAR · El Equilibrio Perfecto</p>
          <h2>
            La armonía entre
            <br />
            <em>su espacio y usted.</em>
          </h2>
          <p>
            Su hogar es su refugio y el corazón de su descanso. En BECKENHOGAR aunamos el diseño
            más refinado con la máxima exigencia de calidad para celebrar el arte de vivir en toda
            su plenitud.
          </p>
          <Link className="text-link" href="/tienda">
            Explorar todas nuestras colecciones <span>↗</span>
          </Link>
        </section>

        {/* Atelier / Story Section */}
        <section id="histoire" className="story">
          <div className="story-image">
            <img
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1100&q=85"
              alt="Interior refinado y arte de vivir"
            />
          </div>
          <div className="story-copy">
            <p className="eyebrow">Filosofía &amp; Arte de Vivir</p>
            <h2>
              Dos universos inseparables,
              <br />
              <em>una misma búsqueda de armonía.</em>
            </h2>
            <p>
              Cuidar de su entorno y de su descanso diario forman parte de una misma dedicación.
              Desde mobiliario de carácter concebido para perdurar hasta equipamiento técnico
              pensado para hacer la vida más confortable, cada pieza es seleccionada con pasión para
              enriquecer su día a día.
            </p>
            <Link className="button outline" href="/tienda">
              Descubrir todas nuestras colecciones <span>↗</span>
            </Link>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  )
}
