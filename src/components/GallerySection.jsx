import { useState } from 'react'
import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal.jsx'

const CASES = [
  {
    title: 'Smile Makeover',
    before: 'https://images.unsplash.com/photo-1581585095852-aa9bcf7e3022?q=80&w=500&auto=format&fit=crop',
    after: 'https://images.unsplash.com/photo-1581585095684-29bb2d57e9d4?q=80&w=500&auto=format&fit=crop',
  },
  {
    title: 'Full Mouth Implants',
    before: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=500&auto=format&fit=crop',
    after: 'https://images.unsplash.com/photo-1601412436009-d964bd02edbc?q=80&w=500&auto=format&fit=crop',
  },
  {
    title: 'Alignment & Whitening',
    before: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=500&auto=format&fit=crop',
    after: 'https://images.unsplash.com/photo-1581585333675-acf8a09c0c43?q=80&w=500&auto=format&fit=crop',
  },
]

function CaseCard({ item }) {
  const [showAfter, setShowAfter] = useState(false)
  return (
    <div
      className="group relative rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow aspect-[4/5] cursor-pointer"
      onMouseEnter={() => setShowAfter(true)}
      onMouseLeave={() => setShowAfter(false)}
      onClick={() => setShowAfter((v) => !v)}
    >
      <motion.img
        key={showAfter ? 'after' : 'before'}
        src={showAfter ? item.after : item.before}
        alt={`${item.title} ${showAfter ? 'after' : 'before'} treatment at Dent-O-Heal`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/80 via-transparent to-transparent" />
      <div className="absolute top-4 left-4 px-3 py-1 rounded-full glass text-xs font-semibold text-emerald-deep">
        {showAfter ? 'After' : 'Before'}
      </div>
      <div className="absolute bottom-4 left-4 right-4">
        <p className="font-display text-cream text-lg">{item.title}</p>
        <p className="text-cream/70 text-xs mt-1">Tap or hover to compare</p>
      </div>
    </div>
  )
}

export default function GallerySection() {
  return (
    <section id="gallery" className="relative py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <ScrollReveal className="max-w-2xl">
          <span className="text-xs font-semibold tracking-[0.2em] text-gold-deep uppercase">
            Transformations
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-emerald-deep mt-3">
            Before &amp; <span className="italic text-gold-deep">After.</span>
          </h2>
          <p className="mt-4 text-ink/60 leading-relaxed">
            Real results from real patients at Dent-O-Heal — hover or tap any
            card to reveal the transformation.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CASES.map((c, i) => (
            <ScrollReveal key={c.title} delay={i * 0.1}>
              <CaseCard item={c} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
