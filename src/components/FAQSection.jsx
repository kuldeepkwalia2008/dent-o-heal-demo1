import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import ScrollReveal from './ScrollReveal.jsx'

const FAQS = [
  {
    q: 'Is the treatment painful?',
    a: 'Most procedures at Dent-O-Heal, including root canals and extractions, are performed with modern anaesthesia and minimally invasive techniques designed to keep discomfort minimal.',
  },
  {
    q: 'Do you accept walk-ins for emergencies?',
    a: 'Yes — we keep same-day slots open for dental emergencies such as severe pain, swelling, or trauma. Call ahead so we can prepare for your arrival.',
  },
  {
    q: 'How long does a smile design consultation take?',
    a: 'An initial consultation, including digital scans and a discussion of options, typically takes 45–60 minutes.',
  },
  {
    q: 'Do you offer EMI or payment plans for implants?',
    a: 'Yes, flexible payment plans are available for implants and full-mouth rehabilitation cases. Our front desk can walk you through the options.',
  },
  {
    q: 'Is the clinic suitable for children?',
    a: 'Absolutely. Our paediatric dentistry approach is built around comfort and trust, with a calm environment designed specifically for younger patients.',
  },
]

export default function FAQSection() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="relative py-24 md:py-32 bg-cream">
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        <ScrollReveal className="text-center">
          <span className="text-xs font-semibold tracking-[0.2em] text-gold-deep uppercase">
            Questions
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-emerald-deep mt-3">
            Frequently asked
          </h2>
        </ScrollReveal>

        <div className="mt-12 space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <ScrollReveal key={f.q} delay={i * 0.05}>
                <div className="rounded-2xl bg-white shadow-card overflow-hidden">
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-base md:text-lg text-emerald-deep">{f.q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="shrink-0 w-8 h-8 rounded-full bg-emerald-soft flex items-center justify-center text-emerald-deep"
                    >
                      <Plus size={16} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="px-6 pb-5 text-sm text-ink/60 leading-relaxed">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
