import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="py-20 md:py-28 relative overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1920&q=80"
          alt="Sonrisa perfecta"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 to-navy-900/90" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
            Tu mejor sonrisa{' '}
            <span className="text-sky-400">comienza hoy</span>
          </h2>
          <p className="mt-5 text-white/80 text-lg max-w-xl mx-auto">
            Agenda tu cita en cualquiera de nuestras sucursales. Te esperamos con los mejores precios.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            {siteConfig.locations.map((loc) => (
              <a
                key={loc.id}
                href={loc.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-bold px-8 py-4 rounded-full text-lg transition-all hover:shadow-lg hover:shadow-sky-500/30"
              >
                <FaWhatsapp className="text-xl" />
                {loc.name}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
