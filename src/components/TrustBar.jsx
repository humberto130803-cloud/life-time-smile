import { motion } from 'framer-motion'
import { FaUserMd, FaTooth, FaMapMarkerAlt, FaStar } from 'react-icons/fa'

const stats = [
  { icon: FaMapMarkerAlt, value: '2', label: 'Sucursales' },
  { icon: FaTooth, value: '7+', label: 'Especialidades' },
  { icon: FaUserMd, value: '10K+', label: 'Seguidores' },
  { icon: FaStar, value: '5.0', label: 'Google Rating' },
]

export default function TrustBar() {
  return (
    <section className="relative -mt-16 z-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-xl shadow-navy-900/5 p-6 md:p-8 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="text-center"
            >
              <stat.icon className="text-2xl text-sky-500 mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-bold text-navy-900 font-[var(--font-heading)]">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
