import { motion } from 'framer-motion'
import { Microscope, Wind, ScanLine, Sparkle } from 'lucide-react'
import ScrollReveal from './ScrollReveal.jsx'

const FACILITIES = [
  {
    icon: ScanLine,
    title: 'Digital 3D Imaging',
    desc: 'CBCT and intraoral scanning for precise, minimally invasive diagnosis.',
  },
  {
    icon: Wind,
    title: 'Sterile, Air-Filtered Suites',
    desc: 'Hospital-grade sterilisation protocols and HEPA-filtered treatment rooms.',
  },
  {
    icon: Microscope,
    title: 'Advanced Endodontic Lab',
    desc: 'Rotary systems and apex locators for single-sitting root canals.',
  },
  {
    icon: Sparkle,
    title: 'Comfort-First Design',
    desc: 'Calming interiors, noise-cancelling headphones, and sedation options.',
  },
]

export default function FacilitiesSection() {
  return (
    <section id="facilities" className="relative py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-[0.9fr_1.1fr] gap-14 items-center">
        <ScrollReveal>
          <div className="relative rounded-[2.25rem] overflow-hidden shadow-glass aspect-[4/3]">
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1100&auto=format&fit=crop"
              alt="Modern dental treatment room at Dent-O-Heal clinic"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/40 via-transparent to-transparent" />
          </div>
        </ScrollReveal>

        <div>
          <ScrollReveal>
            <span className="text-xs font-semibold tracking-[0.2em] text-gold-deep uppercase">
              Clinic Facilities
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-emerald-deep mt-3">
              Built for <span className="italic text-gold-deep">precision</span> and calm.
            </h2>
            <p className="mt-4 text-ink/60 leading-relaxed max-w-lg">
              Every corner of Dent-O-Heal is designed around two things:
              clinical accuracy and patient comfort.
            </p>
          </ScrollReveal>

          <div className="mt-10 grid sm:grid-cols-2 gap-5">
            {FACILITIES.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl p-5 shadow-card hover:shadow-card-hover transition-shadow h-full"
                >
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-emerald-soft text-emerald-deep">
                    <f.icon size={20} />
                  </span>
                  <p className="font-display text-base text-emerald-deep mt-4">{f.title}</p>
                  <p className="text-xs text-ink/55 mt-1.5 leading-relaxed">{f.desc}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
