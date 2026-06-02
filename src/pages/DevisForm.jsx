import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { FaCheckCircle, FaArrowRight, FaArrowLeft } from 'react-icons/fa'
import SEO from '../components/SEO'
import api from '../services/api'

const steps = [
  { id: 1, label: 'Votre projet' },
  { id: 2, label: 'Vos coordonnées' },
  { id: 3, label: 'Confirmation' },
]

const DevisForm = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [serverError, setServerError] = useState('')
  const [formData, setFormData] = useState({
    service: '', budget: '', description: '',
    name: '', email: '', phone: '', company: ''
  })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' })
  }

  const validateStep1 = () => {
    const e = {}
    if (!formData.service) e.service = 'Veuillez choisir un service'
    if (!formData.description.trim()) e.description = 'Décrivez votre projet'
    return e
  }

  const validateStep2 = () => {
    const e = {}
    if (!formData.name.trim()) e.name = 'Requis'
    if (!formData.email.trim()) e.email = 'Requis'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = 'Email invalide'
    return e
  }

  const next = () => {
    const errs = currentStep === 1 ? validateStep1() : {}
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setErrors({})
    setCurrentStep(s => s + 1)
  }

  const prev = () => setCurrentStep(s => s - 1)

  const handleSubmit = async () => {
    const errs = validateStep2()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    setIsLoading(true)
    setServerError('')

    try {
      await api.post('/devis', formData)
      setSubmitted(true)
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

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl border text-sm transition-all outline-none focus:ring-2 focus:ring-primary/30 ${
      errors[field] ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50 focus:border-primary focus:bg-white'
    }`

  const services = [
    { value: 'design-graphique', label: 'Design Graphique', icon: '🎨' },
    { value: 'web-design', label: 'Web Design & Dev', icon: '💻' },
    { value: 'marketing', label: 'Marketing Digital', icon: '📣' },
    { value: 'print', label: 'Imprimerie & Print', icon: '🖨️' },
    { value: 'multimedia', label: 'Multimédia & Vidéo', icon: '🎬' },
    { value: 'mobile', label: 'Application Mobile', icon: '📱' },
  ]

  const budgets = [
    { value: 'moins-100k', label: '< 100 000 FCFA' },
    { value: '100k-500k', label: '100 000 – 500 000 FCFA' },
    { value: '500k-1m', label: '500 000 – 1 000 000 FCFA' },
    { value: 'plus-1m', label: '> 1 000 000 FCFA' },
  ]

  return (
    <div className="min-h-screen">
      <SEO
        title="Demande de Devis"
        description="Obtenez un devis personnalisé et gratuit en moins de 24h. Décrivez votre projet et recevez une offre adaptée à vos besoins et votre budget."
        url="/demande-devis"
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gray-950 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#F28500_0%,_transparent_50%)] opacity-15" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-primary text-sm font-semibold uppercase tracking-widest mb-4"
          >
            Gratuit & sans engagement
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold text-white mb-6"
          >
            Demande de Devis
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg max-w-xl mx-auto"
          >
            Répondez à quelques questions et recevez votre devis personnalisé sous 24h.
          </motion.p>
        </div>
      </section>

      {/* Form */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">

          {!submitted ? (
            <>
              {/* Stepper */}
              <div className="flex items-center justify-between mb-12">
                {steps.map((step, i) => (
                  <div key={step.id} className="flex items-center flex-1">
                    <div className="flex flex-col items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                        currentStep > step.id
                          ? 'bg-primary text-white'
                          : currentStep === step.id
                            ? 'bg-primary text-white shadow-lg shadow-primary/30'
                            : 'bg-gray-200 text-gray-400'
                      }`}>
                        {currentStep > step.id ? <FaCheckCircle /> : step.id}
                      </div>
                      <span className={`text-xs mt-2 font-medium whitespace-nowrap ${
                        currentStep >= step.id ? 'text-primary' : 'text-gray-400'
                      }`}>{step.label}</span>
                    </div>
                    {i < steps.length - 1 && (
                      <div className={`flex-1 h-px mx-3 mb-5 transition-all ${
                        currentStep > step.id ? 'bg-primary' : 'bg-gray-200'
                      }`} />
                    )}
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                <AnimatePresence mode="wait">

                  {/* Step 1 */}
                  {currentStep === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div>
                        <h2 className="text-xl font-extrabold text-gray-900 mb-1">Votre projet</h2>
                        <p className="text-gray-400 text-sm">Dites-nous ce dont vous avez besoin</p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">Service souhaité *</label>
                        <div className="grid grid-cols-2 gap-3">
                          {services.map(s => (
                            <button
                              key={s.value}
                              type="button"
                              onClick={() => { setFormData({ ...formData, service: s.value }); setErrors({ ...errors, service: '' }) }}
                              className={`flex items-center gap-3 p-3 rounded-xl border text-sm font-medium transition-all text-left ${
                                formData.service === s.value
                                  ? 'border-primary bg-primary/5 text-primary'
                                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
                              }`}
                            >
                              <span className="text-xl">{s.icon}</span>
                              {s.label}
                            </button>
                          ))}
                        </div>
                        {errors.service && <p className="text-red-500 text-xs mt-2">{errors.service}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Budget estimé</label>
                        <div className="grid grid-cols-2 gap-3">
                          {budgets.map(b => (
                            <button
                              key={b.value}
                              type="button"
                              onClick={() => setFormData({ ...formData, budget: b.value })}
                              className={`p-3 rounded-xl border text-sm font-medium transition-all ${
                                formData.budget === b.value
                                  ? 'border-primary bg-primary/5 text-primary'
                                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
                              }`}
                            >
                              {b.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Description du projet *</label>
                        <textarea
                          name="description"
                          value={formData.description}
                          onChange={handleChange}
                          rows="4"
                          className={inputClass('description')}
                          placeholder="Décrivez votre projet, vos objectifs, vos délais..."
                        />
                        {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
                      </div>

                      <button onClick={next} className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold py-4 rounded-xl transition-all hover:-translate-y-0.5 shadow-lg shadow-primary/20">
                        Continuer
                        <FaArrowRight size={14} />
                      </button>
                    </motion.div>
                  )}

                  {/* Step 2 */}
                  {currentStep === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-5"
                    >
                      <div>
                        <h2 className="text-xl font-extrabold text-gray-900 mb-1">Vos coordonnées</h2>
                        <p className="text-gray-400 text-sm">Pour vous envoyer votre devis personnalisé</p>
                      </div>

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
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">Téléphone</label>
                          <input name="phone" value={formData.phone} onChange={handleChange} className={inputClass('phone')} placeholder="+241 XX XX XX XX" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1.5">Entreprise</label>
                          <input name="company" value={formData.company} onChange={handleChange} className={inputClass('company')} placeholder="Nom de votre société" />
                        </div>
                      </div>

                      <div className="flex gap-3 pt-2">
                        <button onClick={prev} className="flex items-center gap-2 px-6 py-4 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 font-medium text-sm transition-all">
                          <FaArrowLeft size={12} />
                          Retour
                        </button>
                        <button onClick={handleSubmit} disabled={isLoading} className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-semibold py-4 rounded-xl transition-all hover:-translate-y-0.5 shadow-lg shadow-primary/20 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0">
                          {isLoading ? 'Envoi en cours...' : 'Envoyer ma demande'}
                          {!isLoading && <FaArrowRight size={14} />}
                        </button>
                      </div>
                      {serverError && <p className="text-center text-sm text-red-500 mt-2">{serverError}</p>}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl shadow-sm border border-gray-100 p-12 text-center"
            >
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaCheckCircle className="text-green-500 text-4xl" />
              </div>
              <h2 className="text-2xl font-extrabold text-gray-900 mb-3">Demande envoyée !</h2>
              <p className="text-gray-500 mb-2">Merci <span className="font-semibold text-gray-900">{formData.name}</span> pour votre confiance.</p>
              <p className="text-gray-500 text-sm">Vous recevrez votre devis personnalisé à <span className="font-semibold text-primary">{formData.email}</span> dans les 24 heures.</p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  )
}

export default DevisForm
