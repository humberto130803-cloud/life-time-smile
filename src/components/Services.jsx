import { motion } from 'framer-motion'
import { FaTeethOpen, FaSyringe, FaTooth, FaChild, FaCut, FaStethoscope, FaHeartbeat, FaSmile } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const iconMap = {
  ortodoncia: FaTeethOpen,
  implantes: FaSyringe,
  estetica: FaTooth,
  odontopediatria: FaChild,
  protesis: FaSmile,
  cirugia: FaCut,
  general: FaStethoscope,
  periodoncia: FaHeartbeat,
}

export default function Services() {
  return (
    <section
      id="servicios"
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
            Nuestros Servicios
          </span>
          <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-bold text-navy-900">
            Todo lo que tu sonrisa{' '}
            <span className="text-sky-500">necesita</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">
            Disponibles en nuestras 2 sucursales: Brisas del Golf y Tocumen.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.id] || FaTooth
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:shadow-sky-500/8 transition-all duration-300 border border-gray-100 hover:border-sky-200"
              >
                <div className="w-12 h-12 rounded-xl bg-sky-50 group-hover:bg-sky-500 flex items-center justify-center mb-4 transition-colors duration-300">
                  <Icon className="text-xl text-sky-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-[var(--font-heading)] text-lg font-bold text-navy-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
