import { motion } from 'framer-motion'
import { FaChild, FaCheckCircle } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const highlights = [
  'Cuidado desde el primer diente',
  'Consulta personalizada',
  'Educación bucal para padres e hijos',
  'Consejos para una higiene bucal adecuada',
]

export default function Team() {
  return (
    <section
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
            Nuestro Equipo
          </span>
          <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-bold text-navy-900">
            Especialistas de{' '}
            <span className="text-sky-500">confianza</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-gray-100"
          >
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-24 h-24 rounded-full bg-sky-50 flex items-center justify-center flex-shrink-0">
                <FaChild className="text-4xl text-sky-500" />
              </div>
              <div className="text-center md:text-left">
                <h3 className="font-[var(--font-heading)] text-2xl font-bold text-navy-900">
                  Dr. Eivar Franco
                </h3>
                <p className="text-sky-600 font-medium mt-1">Odontopediatra</p>
                <p className="text-gray-600 mt-3 leading-relaxed">
                  Especialista en salud dental infantil. Brinda una atención cálida y personalizada
                  para que los más pequeños tengan una experiencia positiva en el consultorio.
                </p>
                <ul className="mt-4 space-y-2">
                  {highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm text-gray-600">
                      <FaCheckCircle className="text-sky-400 flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
