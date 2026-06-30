import { motion } from 'framer-motion'
import { GraduationCap, Award, HeartHandshake, Clock } from 'lucide-react'
import ScrollReveal from './ScrollReveal.jsx'
import { useAnimatedCounter } from '../hooks/useAnimatedCounter.js'

const STATS = [
  { label: 'Years of Practice', value: 15, suffix: '+' },
  { label: 'Smiles Designed', value: 12000, suffix: '+' },
  { label: 'Implants Placed', value: 3200, suffix: '+' },
  { label: 'Patient Rating', value: 49, suffix: '/50', isDecimal: true },
]

const QUALIFICATIONS = [
  'BDS — Maulana Azad Institute of Dental Sciences',
  'MDS, Prosthodontics & Implantology',
  'Fellowship in Aesthetic & Cosmetic Dentistry',
  'Certified Invisalign & Clear Aligner Provider',
]

const TRUST_POINTS = [
  {
    icon: HeartHandshake,
    title: 'Gentle, Listening-First Care',
    desc: 'Every plan begins with understanding your concerns, not just your X-rays.',
  },
  {
    icon: Award,
    title: 'Precision Backed by Training',
    desc: 'Advanced implant and aesthetic credentials from leading institutions.',
  },
  {
    icon: Clock,
    title: 'Respect for Your Time',
    desc: 'Punctual scheduling and same-day emergency slots whenever possible.',
  },
]

function StatCard({ stat }) {
  const { ref, value } = useAnimatedCounter(stat.value)
  const display = stat.isDecimal ? (value / 10).toFixed(1) : value.toLocaleString()
  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-3xl md:text-4xl text-emerald-deep">
        {display}
        <span className="text-gold">{stat.suffix}</span>
      </p>
      <p className="text-xs md:text-sm text-ink/55 mt-1 font-medium">{stat.label}</p>
    </div>
  )
}

export default function DoctorSection() {
  return (
    <section id="doctor" className="relative py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-[0.85fr_1.15fr] gap-16 items-start">
        <ScrollReveal>
          <div className="relative">
            <div className="rounded-[2.25rem] overflow-hidden shadow-glass aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1000&auto=format&fit=crop"
                alt="Dr. Manvir Sidhu, lead dentist at Dent-O-Heal"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-8 left-6 right-6 glass rounded-3xl shadow-glass p-5 flex items-center gap-3"
            >
              <span className="w-11 h-11 rounded-full bg-emerald-gradient flex items-center justify-center shrink-0">
                <GraduationCap size={20} className="text-cream" />
              </span>
              <div>
                <p className="text-sm font-semibold text-emerald-deep">MDS, Prosthodontics</p>
                <p className="text-xs text-ink/55">Implant & Aesthetic Specialist</p>
              </div>
            </motion.div>
          </div>
        </ScrollReveal>

        <div className="pt-4 lg:pt-8">
          <ScrollReveal>
            <span className="text-xs font-semibold tracking-[0.2em] text-gold-deep uppercase">
              Meet Your Dentist
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-emerald-deep mt-3 leading-tight">
              Dr. Manvir Sidhu
            </h2>
            <p className="mt-5 text-ink/65 leading-relaxed max-w-xl">
              With over fifteen years of practice, Dr. Manvir Sidhu has built
              Dent-O-Heal into one of Tagore Garden's most trusted addresses
              for restorative and cosmetic dentistry — known as much for
              clinical precision as for the calm she brings to every chair-side
              conversation.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-6 py-7 border-y border-ink/10">
            {STATS.map((s) => (
              <StatCard key={s.label} stat={s} />
            ))}
          </ScrollReveal>

          <ScrollReveal delay={0.15} className="mt-9">
            <h3 className="font-display text-xl text-emerald-deep mb-4">Qualifications</h3>
            <ul className="space-y-3">
              {QUALIFICATIONS.map((q) => (
                <li key={q} className="flex items-start gap-3 text-sm text-ink/70">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                  {q}
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <div className="mt-10 grid sm:grid-cols-3 gap-5">
            {TRUST_POINTS.map((t, i) => (
              <ScrollReveal key={t.title} delay={0.1 + i * 0.08}>
                <div className="rounded-2xl bg-emerald-soft/60 p-5 h-full hover:bg-emerald-soft transition-colors">
                  <t.icon size={20} className="text-emerald-deep mb-3" />
                  <p className="font-semibold text-sm text-emerald-deep">{t.title}</p>
                  <p className="text-xs text-ink/55 mt-1.5 leading-relaxed">{t.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
