import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaHome } from 'react-icons/fa'

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#F28500_0%,_transparent_50%)] opacity-10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_#003399_0%,_transparent_50%)] opacity-10" />

      <div className="relative text-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-[10rem] md:text-[14rem] font-extrabold leading-none text-transparent bg-clip-text bg-gradient-to-br from-primary to-orange-300 select-none">
            404
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-2xl md:text-3xl font-extrabold text-white mb-3">
            Page introuvable
          </h1>
          <p className="text-white/50 mb-10 max-w-md mx-auto text-sm leading-relaxed">
            La page que vous cherchez n'existe pas ou a été déplacée. Retournez à l'accueil pour continuer.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 shadow-lg shadow-primary/30 hover:-translate-y-0.5"
            >
              <FaHome size={14} />
              Retour à l'accueil
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300"
            >
              Nous contacter
              <FaArrowRight size={12} />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default NotFound
