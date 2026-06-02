import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaLightbulb, FaHandshake, FaTrophy, FaClock } from 'react-icons/fa'
import SEO from '../components/SEO'
import { membres } from '../data/equipe'

const values = [
  { icon: FaLightbulb, title: 'Créativité', description: 'Chaque projet est une nouvelle opportunité d\'innover et de surprendre.' },
  { icon: FaTrophy, title: 'Excellence', description: 'Nous ne livrons que ce dont nous sommes fiers. La qualité n\'est pas négociable.' },
  { icon: FaHandshake, title: 'Collaboration', description: 'Votre succès est notre succès. Nous travaillons main dans la main avec vous.' },
  { icon: FaClock, title: 'Ponctualité', description: 'Les délais sont sacrés. Nous livrons toujours dans les temps convenus.' },
]

const timeline = [
  { year: '2014', title: 'Fondation', description: 'Création de GSD avec une vision : démocratiser le design professionnel en Afrique.' },
  { year: '2016', title: 'Expansion', description: 'Ouverture du pôle web et développement. L\'équipe passe à 5 personnes.' },
  { year: '2019', title: 'Croissance', description: '100 clients accompagnés. Lancement du service marketing digital.' },
  { year: '2022', title: 'Rayonnement', description: 'Présence dans 5 pays africains. Plus de 300 projets réalisés.' },
  { year: '2024', title: 'Aujourd\'hui', description: '500+ projets, 200+ clients satisfaits, une équipe de 15 experts créatifs.' },
]

const About = () => {
  return (
    <div className="min-h-screen">
      <SEO
        title="À propos"
        description="Depuis 2014, GSD accompagne les entreprises africaines dans leur transformation créative et digitale. Découvrez notre histoire, notre équipe et nos valeurs."
        url="/a-propos"
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gray-950 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#F28500_0%,_transparent_50%)] opacity-15" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_#003399_0%,_transparent_50%)] opacity-15" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-block text-primary text-sm font-semibold uppercase tracking-widest mb-4"
              >
                Notre histoire
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight"
              >
                L'agence qui donne
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-300"> vie à vos idées</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-white/60 text-lg leading-relaxed mb-8"
              >
                Depuis 2014, Graphic Side Designer accompagne les entreprises africaines dans leur transformation créative et digitale. Nous croyons que chaque marque mérite une identité visuelle à la hauteur de ses ambitions.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 shadow-lg shadow-primary/30 hover:-translate-y-0.5"
                >
                  Travaillons ensemble
                  <FaArrowRight />
                </Link>
              </motion.div>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { number: '500+', label: 'Projets réalisés', color: 'border-primary/30' },
                { number: '200+', label: 'Clients satisfaits', color: 'border-blue-500/30' },
                { number: '10+', label: 'Années d\'expérience', color: 'border-purple-500/30' },
                { number: '15', label: 'Experts créatifs', color: 'border-teal-500/30' },
              ].map((stat, i) => (
                <div key={i} className={`bg-white/5 border ${stat.color} rounded-2xl p-6 text-center backdrop-blur-sm`}>
                  <div className="text-4xl font-extrabold text-white mb-1">{stat.number}</div>
                  <div className="text-white/50 text-sm">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">Notre raison d'être</span>
              <h2 className="text-4xl font-extrabold text-gray-900 mt-2 mb-6">Notre Mission</h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                Chez GSD, nous croyons que le design est un levier de croissance puissant. Notre mission est de rendre le design professionnel accessible à toutes les entreprises, des startups aux grandes structures.
              </p>
              <p className="text-gray-500 leading-relaxed">
                Nous combinons créativité, technologie et stratégie pour créer des expériences visuelles qui marquent les esprits et génèrent des résultats concrets.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <div key={index} className="p-6 bg-gray-50 rounded-2xl hover:bg-primary/5 transition-colors group">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                      <Icon className="text-primary group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">{value.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{value.description}</p>
                  </div>
                )
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Notre parcours</span>
            <h2 className="text-4xl font-extrabold text-gray-900 mt-2">10 ans d'histoire</h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/50 to-transparent" />
            <div className="space-y-10">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-8 items-start pl-4"
                >
                  <div className="relative flex-shrink-0">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/30 relative z-10">
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl p-6 flex-1 shadow-sm border border-gray-100">
                    <span className="text-primary font-extrabold text-lg">{item.year}</span>
                    <h3 className="font-bold text-gray-900 mt-1 mb-2">{item.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Les visages derrière GSD</span>
            <h2 className="text-4xl font-extrabold text-gray-900 mt-2">Notre Équipe</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {membres.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={`/equipe/${member.slug}`}
                  className="group block text-center"
                >
                        <div className={`w-24 h-24 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-105 group-hover:shadow-xl group-hover:ring-2 group-hover:ring-primary/40 transition-all duration-300 overflow-hidden ${member.photo ? '' : `bg-gradient-to-br ${member.color}`}`}>
                          {member.photo ? (
                            <img src={member.photo} alt={`${member.prenom} ${member.nom}`} className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-white font-extrabold text-2xl">{member.initiales}</span>
                          )}
                        </div>
                  <h3 className="font-bold text-gray-900 group-hover:text-primary transition-colors">{member.prenom} {member.nom}</h3>
                  <p className="text-primary text-sm font-medium mt-1">{member.fonction}</p>
                  <p className="text-xs text-gray-400 mt-2 group-hover:text-primary/70 transition-colors">
                    Voir le portfolio →
                  </p>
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
            <h2 className="text-4xl font-extrabold text-white mb-4">Rejoignez nos clients satisfaits</h2>
            <p className="text-white/60 mb-8">Démarrons ensemble votre prochain projet créatif.</p>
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

export default About
