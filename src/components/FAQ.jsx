import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiChevronDown } from 'react-icons/hi'

const faqs = [
  {
    q: '¿Cuánto cuesta la ortodoncia?',
    a: 'Nuestro plan de ortodoncia es de $40 mensuales sin abono inicial. La evaluación previa cuesta $35 e incluye consulta, limpieza dental y radiografía panorámica.',
  },
  {
    q: '¿En cuántas cuotas puedo pagar los implantes?',
    a: 'Ofrecemos financiamiento disponible a 10 meses para implantes dentales. El precio es de $999 con facilidades de pago.',
  },
  {
    q: '¿Atienden niños?',
    a: 'Sí, contamos con el Dr. Eivar Franco, especialista en odontopediatría. La consulta para niños incluye limpieza dental desde $35.',
  },
  {
    q: '¿Cuáles son sus horarios?',
    a: 'Atendemos de lunes a viernes de 10:00 AM a 7:00 PM y sábados de 9:00 AM a 3:00 PM. Domingos cerrado.',
  },
  {
    q: '¿Tienen sucursales?',
    a: 'Sí, contamos con 2 sucursales: Plaza Signature en Brisas del Golf (Consultorio #36, Piso 2) y Plaza Belén en Tocumen (Local 2).',
  },
  {
    q: '¿Qué incluye la evaluación de ortodoncia?',
    a: 'Por $35 incluye consulta con el especialista, limpieza dental completa y radiografía panorámica para evaluar tu caso.',
  },
]

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="border-b border-gray-200 last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-5 text-left"
      >
        <span className="font-semibold text-navy-900 pr-4">{faq.q}</span>
        <HiChevronDown
          className={`text-xl text-sky-500 flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-gray-600 leading-relaxed">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  return (
    <section className="py-20 md:py-28 bg-ice-dark overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-sky-100 text-sky-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Preguntas Frecuentes
          </span>
          <h2 className="font-[var(--font-heading)] text-3xl sm:text-4xl font-bold text-navy-900">
            ¿Tienes <span className="text-sky-500">dudas</span>?
          </h2>
        </motion.div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 px-6 md:px-8">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
