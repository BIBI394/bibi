import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  FaPalette, FaLaptopCode, FaBullhorn, FaPrint,
  FaCheck, FaArrowRight, FaVideo, FaMobileAlt
} from 'react-icons/fa'
import SEO from '../components/SEO'

const services = [
  {
    icon: FaPalette,
    title: 'Design Graphique',
    id: 'design-graphique',
    description: 'Nous créons des identités visuelles fortes et mémorables qui reflètent l\'essence de votre marque.',
    color: 'from-orange-500 to-orange-400',
    features: ['Logos & Identité visuelle', 'Charte graphique complète', 'Supports de communication', 'Packaging produit'],
    price: 'À partir de 150 000 FCFA'
  },
  {
    icon: FaLaptopCode,
    title: 'Web Design & Dev',
    id: 'developpement',
    description: 'Des sites web modernes, rapides et responsive qui convertissent vos visiteurs en clients.',
    color: 'from-blue-600 to-blue-500',
    features: ['Sites vitrine & landing pages', 'E-commerce', 'Applications web', 'Maintenance & hébergement'],
    price: 'À partir de 500 000 FCFA'
  },
  {
    icon: FaBullhorn,
    title: 'Marketing Digital',
    id: 'marketing-digital',
    description: 'Stratégies digitales sur mesure pour booster votre visibilité et générer des leads qualifiés.',
    color: 'from-purple-600 to-purple-500',
    features: ['Stratégie réseaux sociaux', 'Campagnes publicitaires', 'SEO & référencement', 'Email marketing'],
    price: 'À partir de 200 000 FCFA'
  },
  {
    icon: FaPrint,
    title: 'Imprimerie & Print',
    id: 'imprimerie',
    description: 'Des supports imprimés de haute qualité pour renforcer votre présence physique.',
    color: 'from-green-600 to-green-500',
    features: ['Flyers & Brochures', 'Cartes de visite', 'Affiches & Banners', 'Kakémonos & Roll-up'],
    price: 'À partir de 50 000 FCFA'
  },
  {
    icon: FaVideo,
    title: 'Multimédia & Vidéo',
    id: 'multimedia',
    description: 'Production audiovisuelle professionnelle pour captiver votre audience.',
    color: 'from-red-600 to-red-500',
    features: ['Vidéos promotionnelles', 'Motion design', 'Montage vidéo', 'Photographie pro'],
    price: 'À partir de 300 000 FCFA'
  },
  {
    icon: FaMobileAlt,
    title: 'Applications Mobiles',
    id: 'applications-mobiles',
    description: 'Développement d\'applications iOS et Android performantes et intuitives.',
    color: 'from-teal-600 to-teal-500',
    features: ['Apps iOS & Android', 'UI/UX Design', 'Intégration API', 'Support & maintenance'],
    price: 'À partir de 1 500 000 FCFA'
  }
]

const steps = [
  { number: '01', title: 'Brief & Analyse', description: 'Nous écoutons vos besoins et analysons votre marché pour définir la meilleure stratégie.' },
  { number: '02', title: 'Conception', description: 'Notre équipe créative développe des concepts uniques adaptés à votre identité.' },
  { number: '03', title: 'Révisions', description: 'Nous affinons ensemble jusqu\'à ce que le résultat corresponde parfaitement à vos attentes.' },
  { number: '04', title: 'Livraison', description: 'Livraison des fichiers finaux dans tous les formats nécessaires, prêts à l\'emploi.' }
]

const Services = () => {
  return (
    <div className="min-h-screen">
      <SEO
        title="Nos Services"
        description="Design graphique, web design, marketing digital, imprimerie, multimédia et applications mobiles. Des solutions créatives complètes pour votre marque."
        url="/services"
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gray-950 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_#F28500_0%,_transparent_50%)] opacity-15" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_#003399_0%,_transparent_50%)] opacity-15" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-primary text-sm font-semibold uppercase tracking-widest mb-4"
          >
            Ce que nous proposons
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold text-white mb-6"
          >
            Nos Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg max-w-2xl mx-auto"
          >
            Des solutions créatives et digitales complètes pour propulser votre marque au niveau supérieur.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={index}
                  id={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                >
                  {/* Top gradient bar */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-100 transition-opacity`} />

                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg`}>
                    <Icon className="text-white text-2xl" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">{service.description}</p>

                  <ul className="space-y-2 mb-8">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                        <FaCheck className="text-primary flex-shrink-0 text-xs" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                    <span className="text-sm font-semibold text-primary">{service.price}</span>
                    <Link
                      to="/demande-devis"
                      className="flex items-center gap-1 text-sm font-semibold text-gray-900 hover:text-primary transition-colors group/link"
                    >
                      Devis gratuit
                      <FaArrowRight className="text-xs group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Comment on travaille</span>
            <h2 className="text-4xl font-extrabold text-gray-900 mt-2">Notre processus</h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-primary/20 via-primary to-primary/20" />

            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative text-center"
              >
                <div className="w-20 h-20 bg-white border-2 border-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/10 relative z-10">
                  <span className="text-primary font-extrabold text-lg">{step.number}</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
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
            <h2 className="text-4xl font-extrabold text-white mb-4">Un projet en tête ?</h2>
            <p className="text-white/60 mb-8">Obtenez un devis personnalisé et gratuit en moins de 24h.</p>
            <Link
              to="/demande-devis"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-10 py-4 rounded-full transition-all duration-300 shadow-lg shadow-primary/30 hover:-translate-y-0.5"
            >
              Demander un devis gratuit
              <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  )
}

export default Services
