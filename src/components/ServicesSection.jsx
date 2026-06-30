import { motion } from 'framer-motion'
import {
  Bone,
  Activity,
  Sparkles,
  AlignCenter,
  SmilePlus,
  Layers,
  Baby,
  Siren,
} from 'lucide-react'
import ScrollReveal from './ScrollReveal.jsx'

const SERVICES = [
  {
    icon: Bone,
    title: 'Dental Implants',
    desc: 'Titanium-precision implants that restore bite strength and natural appearance for life.',
  },
  {
    icon: Activity,
    title: 'Root Canal Therapy',
    desc: 'Single-sitting, near-painless root canals using rotary endodontic technology.',
  },
  {
    icon: SmilePlus,
    title: 'Smile Designing',
    desc: 'Digitally planned makeovers combining veneers, contouring and whitening.',
  },
  {
    icon: AlignCenter,
    title: 'Braces & Aligners',
    desc: 'Traditional braces and clear aligners tailored to your bite and lifestyle.',
  },
  {
    icon: Sparkles,
    title: 'Teeth Whitening',
    desc: 'Clinical-grade whitening for a brighter smile in under an hour.',
  },
  {
    icon: Layers,
    title: 'Crowns & Bridges',
    desc: 'Porcelain and zirconia restorations crafted for strength and a natural look.',
  },
  {
    icon: Baby,
    title: 'Kids Dentistry',
    desc: 'Gentle, friendly paediatric care that keeps little smiles healthy and happy.',
  },
  {
    icon: Siren,
    title: 'Emergency Dental Care',
    desc: 'Same-day relief for dental trauma, severe pain, and urgent breakages.',
  },
]

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <ScrollReveal className="max-w-2xl">
          <span className="text-xs font-semibold tracking-[0.2em] text-gold-deep uppercase">
            Our Services
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-emerald-deep mt-3">
            Comprehensive care, <span className="italic text-gold-deep">one studio.</span>
          </h2>
          <p className="mt-4 text-ink/60 leading-relaxed">
            From everyday preventive visits to advanced restorative work,
            every treatment at Dent-O-Heal follows the same standard of
            precision and comfort.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((s, i) => (
            <ScrollReveal key={s.title} delay={(i % 4) * 0.08}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group relative h-full rounded-3xl bg-white p-7 shadow-card hover:shadow-card-hover transition-shadow overflow-hidden"
              >
                <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-emerald-soft opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-soft text-emerald-deep group-hover:bg-emerald-gradient group-hover:text-cream transition-colors duration-300">
                    <s.icon size={22} />
                  </span>
                  <h3 className="font-display text-lg text-emerald-deep mt-5">{s.title}</h3>
                  <p className="text-sm text-ink/55 mt-2 leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
