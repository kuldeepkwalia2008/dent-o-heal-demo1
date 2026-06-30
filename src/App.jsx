import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import SmileDivider from './components/SmileDivider.jsx'
import DoctorSection from './components/DoctorSection.jsx'
import ServicesSection from './components/ServicesSection.jsx'
import GallerySection from './components/GallerySection.jsx'
import TestimonialsSection from './components/TestimonialsSection.jsx'
import FacilitiesSection from './components/FacilitiesSection.jsx'
import AppointmentForm from './components/AppointmentForm.jsx'
import MapSection from './components/MapSection.jsx'
import FAQSection from './components/FAQSection.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import AIChat from './components/AIChat.jsx'
import LoadingScreen from './components/LoadingScreen.jsx'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <LoadingScreen show={loading} />
      <Navbar />
      <main>
        <Hero />
        <SmileDivider />
        <DoctorSection />
        <ServicesSection />
        <SmileDivider flip />
        <GallerySection />
        <TestimonialsSection />
        <FacilitiesSection />
        <AppointmentForm />
        <MapSection />
        <FAQSection />
      </main>
      <Footer />
      <WhatsAppButton />
      <AIChat />
    </>
  )
}
