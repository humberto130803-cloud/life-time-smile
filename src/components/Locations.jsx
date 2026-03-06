import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhone, FaWhatsapp, FaClock } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function Locations() {
  return (
    <section
      id="sucursales"
      className="py-20 md:py-28 overflow-hidden isolate"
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
            Sucursales
          </span>
          <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-bold text-navy-900">
            2 ubicaciones para{' '}
            <span className="text-sky-500">servirte</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {siteConfig.locations.map((loc, i) => (
            <motion.div
              key={loc.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
            >
              <div className="bg-navy-900 px-6 py-4 flex items-center justify-between">
                <h3 className="font-[var(--font-heading)] text-xl font-bold text-white">
                  {loc.name}
                </h3>
                {loc.primary && (
                  <span className="text-xs bg-sky-500 text-white px-3 py-1 rounded-full font-semibold">
                    Principal
                  </span>
                )}
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-sky-500 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-600 text-sm">{loc.address}</p>
                </div>
                <div className="flex items-center gap-3">
                  <FaPhone className="text-sky-500 flex-shrink-0" />
                  <p className="text-gray-600 text-sm">{loc.phone}</p>
                </div>
                <div className="flex items-center gap-3">
                  <FaWhatsapp className="text-sky-500 flex-shrink-0" />
                  <p className="text-gray-600 text-sm">{loc.whatsapp}</p>
                </div>
                <div className="flex items-start gap-3">
                  <FaClock className="text-sky-500 mt-0.5 flex-shrink-0" />
                  <div className="text-gray-600 text-sm">
                    <p>{siteConfig.hours.weekdays}</p>
                    <p>{siteConfig.hours.saturday}</p>
                    <p className="text-gray-400">{siteConfig.hours.sunday}</p>
                  </div>
                </div>

                <a
                  href={loc.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-semibold py-3 rounded-full text-sm transition-all mt-2 w-full"
                >
                  <FaWhatsapp className="text-lg" />
                  WhatsApp — {loc.name}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
