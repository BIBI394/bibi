import { motion } from 'framer-motion'
import { useState } from 'react'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaCheckCircle, FaWhatsapp, FaFacebook, FaInstagram } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import api from '../services/api'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [serverError, setServerError] = useState('')

  const validate = () => {
    const e = {}
    if (!formData.name.trim()) e.name = 'Requis'
    if (!formData.email.trim()) e.email = 'Requis'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = 'Email invalide'
    if (!formData.subject.trim()) e.subject = 'Requis'
    if (!formData.message.trim()) e.message = 'Requis'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    setIsLoading(true)
    setServerError('')

    try {
      await api.post('/contact', formData)
      setIsSubmitted(true)
      setTimeout(() => {
        setIsSubmitted(false)
        setFormData({ name: '', email: '', subject: '', message: '' })
      }, 5000)
    } catch (err) {
      if (err.response?.status === 422) {
        const apiErrors = err.response.data.errors || {}
        setErrors(Object.fromEntries(Object.entries(apiErrors).map(([k, v]) => [k, v[0]])))
      } else {
        setServerError('Une erreur est survenue. Veuillez réessayer.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' })
  }

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl border text-sm transition-all outline-none focus:ring-2 focus:ring-primary/30 ${
      errors[field] ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50 focus:border-primary focus:bg-white'
    }`

  return (
    <div className="min-h-screen">
      <SEO
        title="Contact"
        description="Contactez l'équipe GSD pour discuter de votre projet. Réponse sous 24h. Email, téléphone, WhatsApp — nous sommes disponibles pour vous."
        url="/contact"
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gray-950 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_#F28500_0%,_transparent_50%)] opacity-15" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-primary text-sm font-semibold uppercase tracking-widest mb-4"
          >
            On est là pour vous
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold text-white mb-6"
          >
            Contactez-nous
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg max-w-xl mx-auto"
          >
            Une question, un projet ? Nous répondons sous 24h.
          </motion.p>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">

            {/* Left info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-6"
            >
              <div>
                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Parlons de votre projet</h2>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Que vous ayez un projet précis ou juste une idée, notre équipe est disponible pour vous accompagner.
                </p>
              </div>

              {[
                { icon: FaEnvelope, label: 'Email', value: 'contact@gsd.com', href: 'mailto:contact@gsd.com' },
                { icon: FaPhone, label: 'Téléphone', value: '+241 XX XX XX XX', href: 'tel:+241000000' },
                { icon: FaWhatsapp, label: 'WhatsApp', value: '+241 XX XX XX XX', href: 'https://wa.me/241000000' },
                { icon: FaMapMarkerAlt, label: 'Adresse', value: 'Libreville, Gabon', href: null },
              ].map((item, i) => {
                const Icon = item.icon
                const content = (
                  <div key={i} className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-gray-100 hover:border-primary/30 hover:shadow-md transition-all group">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                      <Icon className="text-primary group-hover:text-white transition-colors text-sm" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{item.label}</p>
                      <p className="text-gray-900 font-semibold text-sm mt-0.5">{item.value}</p>
                    </div>
                  </div>
                )
                return item.href ? <a href={item.href} key={i}>{content}</a> : <div key={i}>{content}</div>
              })}

              {/* Social */}
              <div className="pt-2">
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-3">Réseaux sociaux</p>
                <div className="flex gap-3">
                  {[
                    { icon: FaFacebook, href: '#', color: 'hover:bg-blue-600' },
                    { icon: FaInstagram, href: '#', color: 'hover:bg-pink-600' },
                    { icon: FaWhatsapp, href: '#', color: 'hover:bg-green-600' },
                  ].map((s, i) => {
                    const Icon = s.icon
                    return (
                      <a key={i} href={s.href} className={`w-10 h-10 bg-gray-100 ${s.color} hover:text-white text-gray-600 rounded-xl flex items-center justify-center transition-all`}>
                        <Icon size={16} />
                      </a>
                    )
                  })}
                </div>
              </div>

              {/* Horaires */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-3">Horaires</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Lun – Ven</span>
                    <span className="font-semibold text-gray-900">8h – 18h</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Samedi</span>
                    <span className="font-semibold text-gray-900">9h – 13h</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Dimanche</span>
                    <span className="font-semibold text-gray-400">Fermé</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                      <FaCheckCircle className="text-green-500 text-3xl" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Message envoyé !</h3>
                    <p className="text-gray-500 text-sm">Nous vous répondrons dans les 24 heures.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Nom complet *</label>
                        <input name="name" value={formData.name} onChange={handleChange} className={inputClass('name')} placeholder="Jean Dupont" />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Email *</label>
                        <input name="email" type="email" value={formData.email} onChange={handleChange} className={inputClass('email')} placeholder="jean@exemple.com" />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Sujet *</label>
                      <input name="subject" value={formData.subject} onChange={handleChange} className={inputClass('subject')} placeholder="Objet de votre message" />
                      {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Message *</label>
                      <textarea name="message" value={formData.message} onChange={handleChange} rows="6" className={inputClass('message')} placeholder="Décrivez votre besoin..." />
                      {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                    </div>
                    <button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-4 rounded-xl transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-primary/20 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0" disabled={isLoading}>
                      {isLoading ? 'Envoi en cours...' : 'Envoyer le message'}
                    </button>
                    {serverError && <p className="text-center text-sm text-red-500">{serverError}</p>}
                    <p className="text-center text-xs text-gray-400">
                      Besoin d'un devis ?{' '}
                      <Link to="/demande-devis" className="text-primary hover:underline font-medium">Cliquez ici</Link>
                    </p>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Google Maps */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden border border-gray-100 shadow-sm"
          >
            <div className="bg-white px-6 py-4 border-b border-gray-100 flex items-center gap-3">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                <FaMapMarkerAlt className="text-primary text-sm" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">Graphic Side Designers</p>
                <p className="text-gray-400 text-xs">Libreville, Gabon</p>
              </div>
            </div>
            <iframe
              title="Localisation GSD — Libreville, Gabon"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127641.85!2d9.4!3d0.39!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x107f3b7b7b7b7b7b%3A0x0!2sLibreville%2C+Gabon!5e0!3m2!1sfr!2sfr!4v1"
              width="100%"
              height="380"
              style={{ border: 0, display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Contact
