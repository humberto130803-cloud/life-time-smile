import { motion } from 'framer-motion'
import { FaWhatsapp, FaCheckCircle } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Promos() {
  const primary = siteConfig.locations.find(l => l.primary)

  return (
    <section
      id="ofertas"
      className="py-20 md:py-28 relative overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1920&q=80"
          alt="Tratamiento dental"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy-950/92" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-sky-500/20 text-sky-300 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Ofertas Especiales
          </span>
          <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Precios que te harán{' '}
            <span className="text-sky-400">sonreír</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {siteConfig.promos.map((promo, i) => (
            <motion.div
              key={promo.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-7 border border-white/10 flex flex-col"
            >
              <div className="flex items-center gap-2 mb-3">
                <FaCheckCircle className="text-sky-400" />
                <span className="text-sky-300 text-xs font-bold uppercase tracking-wider">
                  {promo.highlight}
                </span>
              </div>
              <h3 className="font-[var(--font-heading)] text-xl font-bold text-white mb-2">
                {promo.title}
              </h3>
              <div className="mb-4">
                <span className="text-4xl md:text-5xl font-extrabold text-sky-400 font-[var(--font-heading)]">
                  {promo.price}
                </span>
                {promo.unit && (
                  <span className="text-white/60 text-sm ml-1">{promo.unit}</span>
                )}
              </div>
              <p className="text-white/70 text-sm leading-relaxed mb-6 flex-1">
                {promo.details}
              </p>
              <a
                href={primary.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-semibold py-3 rounded-full text-sm transition-all"
              >
                <FaWhatsapp />
                Consultar
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
