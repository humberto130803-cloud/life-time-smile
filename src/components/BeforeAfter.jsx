import { useState } from 'react'
import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function BeforeAfter() {
  const [showAfter, setShowAfter] = useState(false)
  const item = siteConfig.beforeAfter[0]

  return (
    <section
      id="resultados"
      className="py-20 md:py-28 bg-ice-dark overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-sky-100 text-sky-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Caso Real
          </span>
          <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-bold text-navy-900">
            Resultados que{' '}
            <span className="text-sky-500">transforman</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">
            Mira la transformación real de uno de nuestros pacientes con implantes dentales.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <div
            className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 cursor-pointer"
            onClick={() => setShowAfter(!showAfter)}
            onMouseEnter={() => setShowAfter(true)}
            onMouseLeave={() => setShowAfter(false)}
          >
            <div className="aspect-[16/10] overflow-hidden relative">
              <img
                src={showAfter ? item.after : item.before}
                alt={`${item.label} — ${showAfter ? 'Después' : 'Antes'}`}
                className="w-full h-full object-cover transition-all duration-500"
              />
              <div className={`absolute top-4 left-4 px-4 py-1.5 rounded-full text-sm font-bold text-white ${showAfter ? 'bg-green-500' : 'bg-navy-800'}`}>
                {showAfter ? 'Después' : 'Antes'}
              </div>
              <div className="absolute bottom-4 right-4 px-4 py-1.5 rounded-full text-sm bg-black/50 text-white">
                Toca para ver {showAfter ? 'antes' : 'después'}
              </div>
            </div>
            <div className="p-5 text-center">
              <span className="font-[var(--font-heading)] font-bold text-navy-900">{item.label}</span>
              <span className="text-gray-500 text-sm ml-2">— Financiamiento disponible a 10 meses</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
