import { motion, AnimatePresence } from 'framer-motion'
import { useParams, Link, Navigate } from 'react-router-dom'
import { useState } from 'react'
import { FaArrowLeft, FaEnvelope, FaLinkedin, FaTimes, FaChevronLeft, FaChevronRight, FaExternalLinkAlt } from 'react-icons/fa'
import SEO from '../components/SEO'
import { membres } from '../data/equipe'

const typeColors = {
  'Branding':       'bg-orange-100 text-orange-600',
  'Logo':           'bg-yellow-100 text-yellow-600',
  'Web Design':     'bg-blue-100 text-blue-600',
  'UI/UX':          'bg-purple-100 text-purple-600',
  'Application web':'bg-indigo-100 text-indigo-600',
  'Back-end':       'bg-gray-100 text-gray-600',
  'Site web':       'bg-teal-100 text-teal-600',
  'Marketing':      'bg-green-100 text-green-600',
  'Social Media':   'bg-pink-100 text-pink-600',
  'SEO':            'bg-cyan-100 text-cyan-600',
}

const MembrePortfolio = () => {
  const { slug } = useParams()
  const membre = membres.find(m => m.slug === slug)
  const [lightbox, setLightbox] = useState(null) // index de la réalisation ouverte

  if (!membre) return <Navigate to="/equipe" replace />

  const prev = () => setLightbox(i => (i > 0 ? i - 1 : membre.realisations.length - 1))
  const next = () => setLightbox(i => (i < membre.realisations.length - 1 ? i + 1 : 0))

  return (
    <div className="min-h-screen">
      <SEO
        title={`${membre.prenom} ${membre.nom} — ${membre.fonction}`}
        description={membre.bio}
        url={`/equipe/${membre.slug}`}
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gray-950 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#F28500_0%,_transparent_50%)] opacity-15" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_#003399_0%,_transparent_50%)] opacity-15" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Retour */}
          <Link
            to="/a-propos"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-10 transition-colors"
          >
            <FaArrowLeft size={12} />
            Retour à propos
          </Link>

          <div className="flex flex-col md:flex-row items-start gap-10">
            {/* Avatar */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`w-40 h-40 md:w-52 md:h-52 rounded-3xl flex items-center justify-center shadow-2xl flex-shrink-0 overflow-hidden ${membre.photo ? '' : `bg-gradient-to-br ${membre.color}`}`}
            >
              {membre.photo ? (
                <img src={membre.photo} alt={`${membre.prenom} ${membre.nom}`} className="w-full h-full object-cover" />
              ) : (
                <span className="text-white/30 font-extrabold text-6xl select-none">{membre.initiales}</span>
              )}
            </motion.div>

            {/* Infos */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex-1"
            >
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">{membre.fonction}</span>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-1 mb-4">
                {membre.prenom} {membre.nom}
              </h1>
              <p className="text-white/60 text-lg leading-relaxed max-w-2xl mb-6">{membre.bio}</p>

              {/* Liens */}
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${membre.coordonnees.email}`}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all"
                >
                  <FaEnvelope size={12} />
                  {membre.coordonnees.email}
                </a>
                {membre.coordonnees.linkedin && (
                  <a
                    href={membre.coordonnees.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-blue-600/20 hover:bg-blue-600/40 border border-blue-500/30 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all"
                  >
                    <FaLinkedin size={12} />
                    LinkedIn
                  </a>
                )}
                {membre.portfolio && (
                  <a
                    href={membre.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all"
                  >
                    <FaExternalLinkAlt size={12} />
                    Voir portfolio
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Spécialités */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mr-2">Spécialités</span>
            {membre.specialites.map((s, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full"
              >
                {s}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Réalisations */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Portfolio</span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-1">
              Réalisations — {membre.realisations.length} projets
            </h2>
          </motion.div>

          {/* Grille 3 col desktop / 2 tablette / 1 mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {membre.realisations.map((real, index) => (
              <motion.div
                key={real.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setLightbox(index)}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-primary/30 hover:shadow-xl transition-all duration-300 cursor-pointer hover:-translate-y-1"
              >
                {/* Visuel placeholder */}
                <div className={`bg-gradient-to-br ${membre.color} h-48 flex items-center justify-center relative overflow-hidden`}>
                  {real.image_url ? (
                    <img src={real.image_url} alt={real.titre} className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-center px-4">
                      <div className="text-white/20 font-extrabold text-6xl mb-2">{membre.initiales}</div>
                      <p className="text-white/40 text-xs">Portfolio en cours de constitution</p>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 bg-white text-gray-900 text-xs font-semibold px-4 py-2 rounded-full flex items-center gap-2">
                      <FaExternalLinkAlt size={10} />
                      Voir le détail
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${typeColors[real.type] || 'bg-gray-100 text-gray-600'}`}>
                      {real.type}
                    </span>
                    <span className="text-xs text-gray-400">{real.date}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 group-hover:text-primary transition-colors">{real.titre}</h3>
                  <p className="text-gray-500 text-sm mt-1 leading-relaxed line-clamp-2">{real.description}</p>
                  {real.client && (
                    <p className="text-xs text-gray-400 mt-3">Client : <span className="font-medium text-gray-600">{real.client}</span></p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={e => e.stopPropagation()}
              className="bg-white rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl"
            >
              {/* Image */}
              <div className={`bg-gradient-to-br ${membre.color} h-64 flex items-center justify-center relative`}>
                {membre.realisations[lightbox].image_url ? (
                  <img src={membre.realisations[lightbox].image_url} alt={membre.realisations[lightbox].titre} className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center">
                    <div className="text-white/20 font-extrabold text-8xl">{membre.initiales}</div>
                    <p className="text-white/40 text-xs mt-2">Portfolio en cours de constitution</p>
                  </div>
                )}

                {/* Fermer */}
                <button
                  onClick={() => setLightbox(null)}
                  className="absolute top-4 right-4 w-8 h-8 bg-black/30 hover:bg-black/50 text-white rounded-full flex items-center justify-center transition-colors"
                >
                  <FaTimes size={14} />
                </button>

                {/* Navigation */}
                {membre.realisations.length > 1 && (
                  <>
                    <button
                      onClick={(e) => { e.stopPropagation(); prev() }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/30 hover:bg-black/50 text-white rounded-full flex items-center justify-center transition-colors"
                    >
                      <FaChevronLeft size={12} />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); next() }}
                      className="absolute right-14 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/30 hover:bg-black/50 text-white rounded-full flex items-center justify-center transition-colors"
                    >
                      <FaChevronRight size={12} />
                    </button>
                  </>
                )}

                {/* Compteur */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/40 text-white text-xs px-3 py-1 rounded-full">
                  {lightbox + 1} / {membre.realisations.length}
                </div>
              </div>

              {/* Contenu */}
              <div className="p-8">
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${typeColors[membre.realisations[lightbox].type] || 'bg-gray-100 text-gray-600'}`}>
                    {membre.realisations[lightbox].type}
                  </span>
                  <span className="text-xs text-gray-400">{membre.realisations[lightbox].date}</span>
                </div>
                <h2 className="text-xl font-extrabold text-gray-900 mb-2">{membre.realisations[lightbox].titre}</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{membre.realisations[lightbox].description}</p>
                {membre.realisations[lightbox].client && (
                  <p className="text-xs text-gray-400">Client : <span className="font-semibold text-gray-700">{membre.realisations[lightbox].client}</span></p>
                )}
                {membre.realisations[lightbox].lien_externe && (
                  <a
                    href={membre.realisations[lightbox].lien_externe}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 text-primary text-sm font-semibold hover:underline"
                  >
                    Voir le projet <FaExternalLinkAlt size={10} />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default MembrePortfolio
