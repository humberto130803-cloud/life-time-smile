import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import siteConfig from '../siteConfig'

export default function WhatsAppButton() {
  const [tooltip, setTooltip] = useState(false)
  const primary = siteConfig.locations.find(l => l.primary)

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {tooltip && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.9 }}
            className="absolute bottom-full right-0 mb-3 bg-white text-navy-900 text-sm font-medium px-4 py-2 rounded-xl shadow-lg whitespace-nowrap"
          >
            ¿Necesitas una cita? Escríbenos
          </motion.div>
        )}
      </AnimatePresence>
      <motion.a
        href={primary.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setTooltip(true)}
        onMouseLeave={() => setTooltip(false)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg shadow-green-500/30 transition-colors"
        aria-label="Contactar por WhatsApp"
      >
        <FaWhatsapp className="text-2xl" />
      </motion.a>
    </div>
  )
}
