import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { FaChevronDown, FaArrowRight } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

const faqs = [
  {
    category: 'Général',
    items: [
      {
        question: 'Quels sont vos délais de réalisation ?',
        answer: 'Les délais varient selon la complexité du projet. En moyenne, comptez 2-3 semaines pour un logo, 4-6 semaines pour un site web, et 1-2 semaines pour des supports print.'
      },
      {
        question: 'Proposez-vous des révisions ?',
        answer: 'Oui, nous incluons 2 à 3 révisions dans nos forfaits selon le type de projet. Des révisions supplémentaires peuvent être ajoutées si nécessaire.'
      },
      {
        question: 'Acceptez-vous les paiements échelonnés ?',
        answer: 'Oui, pour les projets importants, nous proposons un paiement en plusieurs fois : acompte au démarrage, paiement intermédiaire et solde à la livraison.'
      },
    ]
  },
  {
    category: 'Tarifs & Devis',
    items: [
      {
        question: 'Quels sont vos tarifs ?',
        answer: 'Nos tarifs dépendent de la nature et de l\'ampleur du projet. Contactez-nous pour un devis personnalisé gratuit adapté à vos besoins et votre budget.'
      },
      {
        question: 'Le devis est-il vraiment gratuit ?',
        answer: 'Absolument. L\'établissement du devis est totalement gratuit et sans engagement. Nous prenons le temps d\'analyser votre besoin avant de vous proposer une offre adaptée.'
      },
    ]
  },
  {
    category: 'Livraison & Fichiers',
    items: [
      {
        question: 'Fournissez-vous les fichiers sources ?',
        answer: 'Oui, à la fin du projet, vous recevez tous les fichiers sources dans les formats appropriés (AI, PSD, PDF, etc.) ainsi que les versions finales optimisées.'
      },
      {
        question: 'Proposez-vous un service de maintenance ?',
        answer: 'Oui, pour les sites web et applications, nous proposons des contrats de maintenance mensuels incluant mises à jour, sauvegardes et support technique.'
      },
    ]
  },
  {
    category: 'Collaboration',
    items: [
      {
        question: 'Travaillez-vous avec des clients internationaux ?',
        answer: 'Absolument ! Nous travaillons avec des clients partout dans le monde. Nos échanges se font principalement en ligne via email, visioconférence et outils collaboratifs.'
      },
      {
        question: 'Comment se déroule le processus de création ?',
        answer: 'Notre processus comprend : 1) Brief et analyse des besoins, 2) Recherche et concepts, 3) Présentation des propositions, 4) Révisions, 5) Livraison finale.'
      },
    ]
  },
]

const FAQItem = ({ faq, index }) => {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="border border-gray-100 rounded-2xl overflow-hidden bg-white"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full px-6 py-5 flex justify-between items-center hover:bg-gray-50 transition-colors text-left gap-4"
      >
        <span className="font-semibold text-gray-900 text-sm leading-snug">{faq.question}</span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0"
        >
          <FaChevronDown className={`text-sm transition-colors ${open ? 'text-primary' : 'text-gray-400'}`} />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 text-gray-500 text-sm leading-relaxed border-t border-gray-100 pt-4">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

const FAQ = () => {
  return (
    <div className="min-h-screen">
      <SEO
        title="FAQ"
        description="Toutes les réponses à vos questions sur nos services, délais, tarifs, révisions et processus de travail chez GSD."
        url="/faq"
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gray-950 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#F28500_0%,_transparent_50%)] opacity-15" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_#003399_0%,_transparent_50%)] opacity-15" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-primary text-sm font-semibold uppercase tracking-widest mb-4"
          >
            On répond à vos questions
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold text-white mb-6"
          >
            Questions Fréquentes
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg max-w-xl mx-auto"
          >
            Tout ce que vous devez savoir avant de démarrer votre projet avec nous.
          </motion.p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {faqs.map((group, gi) => (
              <div key={gi}>
                <h2 className="text-xs font-bold uppercase tracking-widest text-primary mb-4">{group.category}</h2>
                <div className="space-y-3">
                  {group.items.map((faq, i) => (
                    <FAQItem key={i} faq={faq} index={i} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 bg-gray-950 rounded-3xl p-10 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#F28500_0%,_transparent_60%)] opacity-10" />
            <div className="relative">
              <p className="text-white/60 text-sm mb-2">Vous n'avez pas trouvé votre réponse ?</p>
              <h3 className="text-2xl font-extrabold text-white mb-6">Contactez-nous directement</h3>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 shadow-lg shadow-primary/30 hover:-translate-y-0.5"
                >
                  Nous contacter
                  <FaArrowRight size={12} />
                </Link>
                <Link
                  to="/demande-devis"
                  className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300"
                >
                  Demander un devis
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default FAQ
