import { motion } from 'framer-motion'
import { FaStar, FaGoogle } from 'react-icons/fa'
import siteConfig from '../siteConfig'

const reviews = [
  {
    name: 'Yamilka Contreras',
    text: 'La atención es buenísima desde cuando entras en la recepción hasta con la doctora. Todos son súper amables y te explican hasta lo último.',
    rating: 5,
  },
  {
    name: 'Lu Ari',
    text: 'Excelente atención médica y servicio al cliente!',
    rating: 5,
  },
  {
    name: 'Michelle Pérez',
    text: 'Muy profesionales y el ambiente es muy agradable. Recomendados al 100%.',
    rating: 5,
  },
  {
    name: 'María González',
    text: 'Excelente servicio, me encantó la atención y los resultados. Sin duda volveré.',
    rating: 5,
  },
]

export default function Reviews() {
  return (
    <section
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
            Testimonios
          </span>
          <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-bold text-navy-900">
            Nuestros pacientes{' '}
            <span className="text-sky-500">nos recomiendan</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <FaGoogle className="text-2xl text-sky-500" />
            <span className="text-gray-600 text-lg">
              {siteConfig.google.rating} estrellas — {siteConfig.google.reviews} opiniones en Google
            </span>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex text-sky-400 gap-0.5 mb-3">
                {[...Array(review.rating)].map((_, j) => (
                  <FaStar key={j} className="text-sm" />
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed text-sm italic mb-4">
                "{review.text}"
              </p>
              <div className="pt-3 border-t border-gray-100">
                <span className="font-semibold text-navy-900 text-sm">{review.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
