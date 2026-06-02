import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { FaWhatsapp, FaTimes } from 'react-icons/fa'

// Remplace par le vrai numéro WhatsApp de GSD (format international sans +)
const WHATSAPP_NUMBER = '241074075793'
const WHATSAPP_MESSAGE = 'Bonjour, je souhaite avoir des informations sur vos services.'

const getWhatsAppUrl = () => {
  const encoded = encodeURIComponent(WHATSAPP_MESSAGE)
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`
}

const WhatsAppButton = () => {
  const [showTooltip, setShowTooltip] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  const url = getWhatsAppUrl()

  return (
    <div className="fixed bottom-24 right-6 z-50 flex flex-col items-end gap-3">

      {/* Tooltip bulle */}
      <AnimatePresence>
        {showTooltip && !dismissed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ type: 'spring', damping: 20 }}
            className="relative bg-white rounded-2xl shadow-xl border border-gray-100 p-4 max-w-[220px]"
          >
            {/* Fermer la bulle */}
            <button
              onClick={(e) => { e.preventDefault(); setDismissed(true) }}
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <FaTimes size={10} />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <FaWhatsapp className="text-white text-sm" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-900">GSD</p>
                <p className="text-xs text-green-500 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full inline-block" />
                  En ligne
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">
              Bonjour 👋 Comment pouvons-nous vous aider ?
            </p>
            {/* Flèche */}
            <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-r border-b border-gray-100 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bouton principal */}
      <motion.a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', damping: 15, delay: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg shadow-green-500/40 flex items-center justify-center transition-colors"
        aria-label="Nous contacter sur WhatsApp"
      >
        <FaWhatsapp size={26} />
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20" />
      </motion.a>
    </div>
  )
}

export default WhatsAppButton
