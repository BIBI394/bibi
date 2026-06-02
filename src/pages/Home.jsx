import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaVideo, FaMobileAlt, FaCode, FaPrint, FaArrowRight, FaQuoteLeft, FaStar, FaPlay } from 'react-icons/fa'
import SEO from '../components/SEO'

const Home = () => {
  const services = [
    {
      icon: FaVideo,
      title: 'Multimédia',
      description: 'Production vidéo, animation, montage professionnel',
      slug: 'multimedia'
    },
    {
      icon: FaMobileAlt,
      title: 'Marketing Digital',
      description: 'Stratégie digitale, SEO, réseaux sociaux, publicité en ligne',
      slug: 'marketing-digital'
    },
    {
      icon: FaCode,
      title: 'Développement',
      description: 'Sites web, applications mobiles, solutions sur mesure',
      slug: 'developpement'
    },
    {
      icon: FaPrint,
      title: 'Imprimerie',
      description: 'Impression offset, numérique, supports publicitaires',
      slug: 'imprimerie'
    }
  ]

  const stats = [
    { number: '500+', label: 'Projets réalisés' },
    { number: '200+', label: 'Clients satisfaits' },
    { number: '10+', label: 'Années d\'expérience' },
    { number: '15', label: 'Experts créatifs' }
  ]

  const testimonials = [
    {
      name: 'Marie Dupont',
      company: 'CEO, TechStart',
      text: 'GSD a transformé notre vision en réalité. Leur expertise en design et développement est exceptionnelle.',
      rating: 5
    },
    {
      name: 'Jean Martin',
      company: 'Directeur Marketing, InnovCorp',
      text: 'Une équipe professionnelle et créative. Nos campagnes digitales ont connu un succès remarquable.',
      rating: 5
    },
    {
      name: 'Sophie Laurent',
      company: 'Fondatrice, EcoShop',
      text: 'Excellent travail sur notre identité visuelle. Ils ont su capturer l\'essence de notre marque.',
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen">
      <SEO
        title="Accueil"
        description="GSD — Agence créative & digitale à Libreville. Multimédia, Développement web, Marketing digital et Imprimerie. 500+ projets réalisés."
        url="/"
      />
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gray-950">

        {/* Background pattern */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#F28500_0%,_transparent_50%)] opacity-20" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_#003399_0%,_transparent_50%)] opacity-20" />
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left Content */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/80 text-sm px-4 py-2 rounded-full mb-8"
              >
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Agence créative & digitale
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6"
              >
                Donnez vie à
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-300">
                  vos idées
                </span>
                créatives
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg text-white/70 mb-10 max-w-lg leading-relaxed"
              >
                Multimédia, Développement web, Marketing digital et Imprimerie.
                Votre partenaire créatif pour transformer votre vision en réalité.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap gap-4 mb-16"
              >
                <Link
                  to="/demande-devis"
                  className="group flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5"
                >
                  Démarrer un projet
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/realisations"
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300"
                >
                  <FaPlay size={12} />
                  Voir nos travaux
                </Link>
              </motion.div>

              {/* Stats inline */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex gap-8"
              >
                {[
                  { number: '500+', label: 'Projets' },
                  { number: '200+', label: 'Clients' },
                  { number: '10+', label: 'Années' },
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-2xl font-extrabold text-white">{stat.number}</div>
                    <div className="text-xs text-white/50 uppercase tracking-wider">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block relative"
            >
              {/* Main card */}
              <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 shadow-2xl">
                <div className="grid grid-cols-2 gap-4">
                  {services.map((service, i) => {
                    const Icon = service.icon
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 + i * 0.1 }}
                      >
                        <Link
                          to={`/services#${service.slug}`}
                          className="bg-white/10 hover:bg-white/20 border border-white/10 hover:border-primary/50 rounded-2xl p-5 cursor-pointer transition-all group block"
                        >
                          <div className="text-primary text-2xl mb-3 group-hover:scale-110 transition-transform">
                            <Icon />
                          </div>
                          <h3 className="text-white font-semibold text-sm mb-1">{service.title}</h3>
                          <p className="text-white/50 text-xs leading-relaxed">{service.description}</p>
                        </Link>
                      </motion.div>
                    )
                  })}
                </div>

                {/* Floating badge */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                  className="absolute -top-5 -right-5 bg-primary text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg shadow-primary/40"
                >
                  ✦ Agence créative
                </motion.div>

                {/* Floating client badge */}
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 1 }}
                  className="absolute -bottom-5 -left-5 bg-white text-gray-900 text-xs font-semibold px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2"
                >
                  <div className="flex -space-x-2">
                    {['#F28500', '#003399', '#003D7A'].map((color, i) => (
                      <div key={i} className="w-6 h-6 rounded-full border-2 border-white" style={{ backgroundColor: color }} />
                    ))}
                  </div>
                  <span>200+ clients satisfaits</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent" />
        </motion.div>
      </section>

      
      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Ce que nous faisons</span>
            <h2 className="text-4xl font-extrabold mt-2 mb-4 text-gray-900">Nos Services</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Des solutions complètes pour votre communication visuelle et digitale</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group p-6 rounded-2xl border border-gray-100 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <Icon className="text-primary group-hover:text-white text-xl transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-gray-900">{service.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6"
              >
                <div className="text-5xl font-extrabold text-primary mb-2">{stat.number}</div>
                <div className="text-white/60 text-sm uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Témoignages</span>
            <h2 className="text-4xl font-extrabold mt-2 mb-4 text-gray-900">Ce que disent nos clients</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-sm" />
                  ))}
                </div>
                <FaQuoteLeft className="text-primary/20 text-4xl mb-4" />
                <p className="text-gray-600 mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-sm">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{testimonial.name}</p>
                    <p className="text-xs text-gray-500">{testimonial.company}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gray-950 rounded-3xl p-12 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#F28500_0%,_transparent_60%)] opacity-10" />
            <div className="relative">
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">Prêt à commencer ?</span>
              <h2 className="text-4xl font-extrabold text-white mt-3 mb-4">Démarrons votre projet</h2>
              <p className="text-white/60 mb-8 max-w-lg mx-auto">
                Contactez-nous dès aujourd'hui pour discuter de vos besoins et obtenir un devis gratuit.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link
                  to="/demande-devis"
                  className="group flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 shadow-lg shadow-primary/30 hover:-translate-y-0.5"
                >
                  Demander un devis
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/contact"
                  className="flex items-center gap-2 border border-white/20 hover:border-white/40 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300"
                >
                  Nous contacter
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home