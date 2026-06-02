import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { FaTimes, FaArrowRight, FaExternalLinkAlt } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

const categories = ['Tous', 'Multimédia', 'Développement', 'Marketing Digital', 'Imprimerie']

const projects = [
  { id: 1, title: 'Vidéo Promotionnelle TechCorp', category: 'Multimédia', bg: 'bg-orange-500', initials: 'TC', description: 'Production d\'une vidéo promotionnelle pour une startup tech gabonaise.' },
  { id: 2, title: 'Site E-commerce Fashion', category: 'Développement', bg: 'bg-blue-600', initials: 'FS', description: 'Boutique en ligne moderne avec système de paiement intégré.' },
  { id: 3, title: 'Brochure Immobilière', category: 'Imprimerie', bg: 'bg-green-600', initials: 'BI', description: 'Brochure 16 pages pour un promoteur immobilier de luxe.' },
  { id: 4, title: 'Campagne Réseaux Sociaux', category: 'Marketing Digital', bg: 'bg-teal-600', initials: 'RS', description: 'Stratégie et gestion des réseaux sociaux pour une marque locale.' },
  { id: 5, title: 'Motion Design Startup', category: 'Multimédia', bg: 'bg-purple-600', initials: 'MS', description: 'Animation motion design pour la présentation d\'une startup.' },
  { id: 6, title: 'Application Mobile Fitness', category: 'Développement', bg: 'bg-red-500', initials: 'AF', description: 'Développement d\'une application de coaching sportif iOS & Android.' },
  { id: 7, title: 'Flyers & Affiches Événement', category: 'Imprimerie', bg: 'bg-pink-600', initials: 'FA', description: 'Conception et impression de supports pour un événement d\'entreprise.' },
  { id: 8, title: 'Campagne SEO & Publicité', category: 'Marketing Digital', bg: 'bg-amber-600', initials: 'SP', description: 'Référencement naturel et campagnes publicitaires Google Ads.' },
  { id: 9, title: 'Reportage Photo & Vidéo ONG', category: 'Multimédia', bg: 'bg-indigo-600', initials: 'OG', description: 'Reportage photo et vidéo pour une ONG environnementale.' },
]

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('Tous')
  const [selectedProject, setSelectedProject] = useState(null)

  const filtered = activeFilter === 'Tous'
    ? projects
    : projects.filter(p => p.category === activeFilter)

  const counts = categories.reduce((acc, cat) => {
    acc[cat] = cat === 'Tous' ? projects.length : projects.filter(p => p.category === cat).length
    return acc
  }, {})

  return (
    <div className="min-h-screen">
      <SEO
        title="Nos Réalisations"
        description="Découvrez nos 500+ projets réalisés : branding, web design, print, logos. Des créations pour des clients qui nous font confiance."
        url="/realisations"
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gray-950 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_#F28500_0%,_transparent_50%)] opacity-15" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-primary text-sm font-semibold uppercase tracking-widest mb-4"
          >
            Notre portfolio
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold text-white mb-6"
          >
            Nos Réalisations
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg max-w-xl mx-auto"
          >
            {projects.length} projets réalisés pour des clients qui nous font confiance.
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-20 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 py-4 overflow-x-auto scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  activeFilter === cat
                    ? 'bg-primary text-white shadow-md shadow-primary/30'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                  activeFilter === cat ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {counts[cat]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filtered.map((project) => (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => setSelectedProject(project)}
                  className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 hover:-translate-y-1"
                >
                  {/* Visual */}
                  <div className={`${project.bg} h-52 flex items-center justify-center relative overflow-hidden`}>
                    <span className="text-white/20 font-extrabold text-8xl select-none">{project.initials}</span>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white text-gray-900 text-sm font-semibold px-4 py-2 rounded-full flex items-center gap-2">
                        <FaExternalLinkAlt size={12} />
                        Voir le projet
                      </div>
                    </div>
                  </div>

                  <div className="p-5">
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">{project.category}</span>
                    <h3 className="font-bold text-gray-900 mt-1">{project.title}</h3>
                    <p className="text-gray-500 text-sm mt-2 leading-relaxed">{project.description}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={e => e.stopPropagation()}
              className="bg-white rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl"
            >
              <div className={`${selectedProject.bg} h-64 flex items-center justify-center relative`}>
                <span className="text-white/20 font-extrabold text-9xl select-none">{selectedProject.initials}</span>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-8 h-8 bg-black/30 hover:bg-black/50 text-white rounded-full flex items-center justify-center transition-colors"
                >
                  <FaTimes size={14} />
                </button>
              </div>
              <div className="p-8">
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">{selectedProject.category}</span>
                <h2 className="text-2xl font-extrabold text-gray-900 mt-1 mb-3">{selectedProject.title}</h2>
                <p className="text-gray-500 leading-relaxed mb-6">{selectedProject.description}</p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-3 rounded-full transition-all"
                >
                  Projet similaire ?
                  <FaArrowRight size={12} />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-extrabold text-white mb-4">Votre projet sera le prochain</h2>
            <p className="text-white/60 mb-8">Rejoignez nos 200+ clients satisfaits.</p>
            <Link
              to="/demande-devis"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-10 py-4 rounded-full transition-all duration-300 shadow-lg shadow-primary/30 hover:-translate-y-0.5"
            >
              Démarrer mon projet
              <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  )
}

export default Portfolio
