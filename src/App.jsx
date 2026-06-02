import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import WhatsAppButton from './components/WhatsAppButton'
import Home from './pages/Home'
import Services from './pages/Services'
import About from './pages/About'
import Portfolio from './pages/Portfolio'
import Contact from './pages/Contact'
import DevisForm from './pages/DevisForm'
import FAQ from './pages/FAQ'
import Equipe from './pages/Equipe'
import MembrePortfolio from './pages/MembrePortfolio'
import NotFound from './pages/NotFound'

function App() {
  return (
    <HelmetProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/a-propos" element={<About />} />
              <Route path="/realisations" element={<Portfolio />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/equipe" element={<Equipe />} />
              <Route path="/equipe/:slug" element={<MembrePortfolio />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/demande-devis" element={<DevisForm />} />
              <Route path="/404" element={<NotFound />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <ScrollToTop />
          <WhatsAppButton />
        </div>
      </Router>
    </HelmetProvider>
  )
}

export default App
