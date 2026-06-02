import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaLinkedin, FaEnvelope, FaArrowLeft } from 'react-icons/fa'
import SEO from '../components/SEO'
import { membres } from '../data/equipe'

const Equipe = () => {
  return (
    <div className="min-h-screen">
      <SEO
        title="Notre Équipe"
        description="Découvrez les experts créatifs de GSD — designers, développeurs et spécialistes marketing qui donnent vie à vos projets."
        url="/equipe"
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gray-950 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#F28500_0%,_transparent_50%)] opacity-15" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_#003399_0%,_transparent_50%)] opacity-15" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link
            to="/a-propos"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8 transition-colors"
          >
            <FaArrowLeft size={12} />
            Retour à propos
          </Link>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-primary text-sm font-semibold uppercase tracking-widest mb-4"
          >
            Les visages derrière GSD
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold text-white mb-6"
          >
            Notre Équipe
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg max-w-xl mx-auto"
          >
            {membres.length} experts créatifs passionnés par leur métier et dédiés à votre réussite.
          </motion.p>
        </div>
      </section>

      {/* Grille membres */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {membres.map((membre, index) => (
              <motion.div
                key={membre.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={`/equipe/${membre.slug}`}
                  className="group block bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-primary/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Avatar */}
                  <div className={`h-48 flex items-center justify-center relative overflow-hidden ${membre.photo ? '' : `bg-gradient-to-br ${membre.color}`}`}>
                    {membre.photo ? (
                      <img src={membre.photo} alt={`${membre.prenom} ${membre.nom}`} className="absolute inset-0 w-full h-full object-cover" />
                    ) : (
                      <span className="text-white/20 font-extrabold text-8xl select-none">{membre.initiales}</span>
                    )}
                    {/* Overlay hover */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 bg-white text-gray-900 text-xs font-semibold px-4 py-2 rounded-full flex items-center gap-2">
                        Voir le portfolio
                        <FaArrowRight size={10} />
                      </div>
                    </div>
                  </div>

                  {/* Infos */}
                  <div className="p-5">
                    <h3 className="font-extrabold text-gray-900 group-hover:text-primary transition-colors">
                      {membre.prenom} {membre.nom}
                    </h3>
                    <p className="text-primary text-sm font-medium mt-0.5 mb-3">{membre.fonction}</p>
                    <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">{membre.bio}</p>

                    {/* Spécialités */}
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {membre.specialites.slice(0, 2).map((s, i) => (
                        <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
                          {s}
                        </span>
                      ))}
                      {membre.specialites.length > 2 && (
                        <span className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full">
                          +{membre.specialites.length - 2}
                        </span>
                      )}
                    </div>

                    {/* Liens */}
                    <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
                      <a
                        href={`mailto:${membre.coordonnees.email}`}
                        onClick={e => e.stopPropagation()}
                        className="w-8 h-8 bg-gray-100 hover:bg-primary hover:text-white text-gray-500 rounded-lg flex items-center justify-center transition-all"
                      >
                        <FaEnvelope size={12} />
                      </a>
                      {membre.coordonnees.linkedin && (
                        <a
                          href={membre.coordonnees.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={e => e.stopPropagation()}
                          className="w-8 h-8 bg-gray-100 hover:bg-blue-600 hover:text-white text-gray-500 rounded-lg flex items-center justify-center transition-all"
                        >
                          <FaLinkedin size={12} />
                        </a>
                      )}
                      <span className="ml-auto text-xs text-gray-400 flex items-center gap-1 group-hover:text-primary transition-colors">
                        {membre.realisations.length} projets
                        <FaArrowRight size={9} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-extrabold text-white mb-4">Travaillons ensemble</h2>
            <p className="text-white/60 mb-8">Notre équipe est prête à donner vie à votre projet.</p>
            <Link
              to="/demande-devis"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-10 py-4 rounded-full transition-all duration-300 shadow-lg shadow-primary/30 hover:-translate-y-0.5"
            >
              Démarrer un projet
              <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Equipe
