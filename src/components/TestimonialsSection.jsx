import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import ScrollReveal from './ScrollReveal.jsx'

const REVIEWS = [
  {
    name: 'Ritika Anand',
    text: 'I was terrified of the dentist for years. Dr. Sidhu and her team changed that completely — my root canal was genuinely painless.',
    rating: 5,
    source: 'Google Review',
  },
  {
    name: 'Karanveer Bedi',
    text: 'Got my implants done here after consulting three other clinics. The precision and honesty about cost and timelines won me over.',
    rating: 5,
    source: 'Google Review',
  },
  {
    name: 'Simran Kaur',
    text: 'My daughter actually looks forward to her dental visits now. The kids dentistry experience here is wonderfully gentle.',
    rating: 5,
    source: 'Google Review',
  },
  {
    name: 'Aditya Malhotra',
    text: 'Clean, modern clinic with zero waiting time. The smile design consultation alone was worth the visit.',
    rating: 5,
    source: 'Google Review',
  },
]

export default function TestimonialsSection() {
  return (
    <section id="reviews" className="relative py-24 md:py-32 bg-emerald-soft/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <ScrollReveal className="max-w-2xl mx-auto text-center">
          <span className="text-xs font-semibold tracking-[0.2em] text-gold-deep uppercase">
            Patient Stories
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-emerald-deep mt-3">
            Loved across <span className="italic text-gold-deep">Tagore Garden.</span>
          </h2>
          <div className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white shadow-card">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={15} className="text-gold fill-gold" />
              ))}
            </div>
            <span className="text-sm font-semibold text-emerald-deep">4.9 · 600+ Google Reviews</span>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {REVIEWS.map((r, i) => (
            <ScrollReveal key={r.name} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                className="h-full bg-white rounded-3xl p-6 shadow-card hover:shadow-card-hover transition-shadow relative"
              >
                <Quote size={28} className="text-gold/40" />
                <p className="text-sm text-ink/70 mt-3 leading-relaxed">{r.text}</p>
                <div className="mt-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-emerald-deep">{r.name}</p>
                    <p className="text-xs text-ink/45">{r.source}</p>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(r.rating)].map((_, i) => (
                      <Star key={i} size={12} className="text-gold fill-gold" />
                    ))}
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
