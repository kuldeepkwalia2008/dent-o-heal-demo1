import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'

const LINKS = [
  { label: 'Doctor', href: '#doctor' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#appointment' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div
        className={`mx-auto max-w-7xl px-5 md:px-8 flex items-center justify-between rounded-full transition-all duration-500 ${
          scrolled ? 'glass shadow-glass py-2' : 'py-1'
        }`}
      >
        <a href="#home" className="flex items-center gap-2.5 group">
          <span className="w-9 h-9 rounded-full bg-emerald-gradient flex items-center justify-center shadow-gold shrink-0">
            <span className="font-display text-cream text-sm font-semibold">D</span>
          </span>
          <span className="font-display text-lg md:text-xl text-emerald-deep tracking-tight">
            Dent-O-Heal
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-ink/70 hover:text-emerald-deep font-medium transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:+919876543210"
            className="flex items-center gap-1.5 text-sm font-medium text-emerald-deep hover:text-gold-deep transition-colors"
          >
            <Phone size={15} /> Call Now
          </a>
          <a
            href="#appointment"
            className="px-5 py-2.5 rounded-full bg-emerald-gradient text-cream text-sm font-semibold shadow-gold hover:scale-105 active:scale-95 transition-transform"
          >
            Book Appointment
          </a>
        </div>

        <button
          className="lg:hidden p-2 text-emerald-deep"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:hidden mx-4 mt-2 rounded-3xl glass shadow-glass overflow-hidden"
          >
            <div className="flex flex-col p-5 gap-4">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-ink/80 font-medium"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#appointment"
                onClick={() => setOpen(false)}
                className="px-5 py-3 rounded-full bg-emerald-gradient text-cream text-sm font-semibold text-center"
              >
                Book Appointment
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
