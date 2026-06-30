import { motion } from 'framer-motion'
import { Phone, CalendarCheck, Star, ShieldCheck } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-36 md:pt-44 pb-24 md:pb-32 overflow-hidden bg-cream"
    >
      {/* Ambient background shapes */}
      <div className="absolute -top-32 -right-32 w-[28rem] h-[28rem] rounded-full bg-emerald-soft blur-3xl opacity-70" />
      <div className="absolute top-1/3 -left-40 w-96 h-96 rounded-full bg-gold-light/30 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass shadow-card mb-7"
          >
            <Star size={14} className="text-gold fill-gold" />
            <span className="text-xs font-semibold tracking-wide text-emerald-deep">
              Tagore Garden's Trusted Dental Studio
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-[2.6rem] leading-[1.08] sm:text-6xl md:text-[4rem] md:leading-[1.05] text-emerald-deep tracking-tight"
          >
            Dentistry, <span className="shimmer-text italic">crafted</span>
            <br className="hidden sm:block" /> like fine jewellery.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22 }}
            className="mt-6 text-lg text-ink/65 max-w-xl leading-relaxed"
          >
            At Dent-O-Heal, Dr. Manvir Sidhu blends advanced clinical precision
            with an unhurried, personal touch — so every smile leaving Tagore
            Garden carries a little more confidence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#appointment"
              className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-emerald-gradient text-cream font-semibold shadow-gold hover:shadow-lg hover:scale-[1.03] active:scale-95 transition-all"
            >
              <CalendarCheck size={18} />
              Book Appointment
            </a>
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full glass shadow-card text-emerald-deep font-semibold hover:bg-white/80 hover:scale-[1.03] active:scale-95 transition-all"
            >
              <Phone size={18} />
              Call Now
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 flex items-center gap-6 flex-wrap"
          >
            <div className="flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="text-gold fill-gold" />
              ))}
              <span className="ml-2 text-sm font-semibold text-ink/70">
                4.9/5 on Google · 600+ reviews
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-sm font-medium text-ink/60">
              <ShieldCheck size={16} className="text-emerald" />
              15+ years of clinical excellence
            </div>
          </motion.div>
        </div>

        {/* Floating image / card composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="relative h-[420px] sm:h-[480px] lg:h-[560px]"
        >
          <div className="absolute inset-0 rounded-[2.5rem] bg-emerald-gradient overflow-hidden shadow-glass">
            <div className="absolute inset-0 opacity-20 [background:radial-gradient(circle_at_30%_20%,white,transparent_55%)]" />
            <img
              src="https://images.unsplash.com/photo-1606811951341-3e8e6740d1b8?q=80&w=1200&auto=format&fit=crop"
              alt="Dr. Manvir Sidhu consulting a patient at Dent-O-Heal clinic"
              className="w-full h-full object-cover mix-blend-luminosity opacity-90"
              loading="eager"
            />
          </div>

          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-6 top-10 sm:-left-10 sm:top-14 w-44 sm:w-52 glass rounded-3xl shadow-glass p-4"
          >
            <p className="text-xs text-emerald-deep/70 font-medium">Patients Treated</p>
            <p className="font-display text-2xl text-emerald-deep mt-0.5">12,000+</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute -right-4 bottom-10 sm:-right-8 sm:bottom-16 w-48 sm:w-56 glass rounded-3xl shadow-glass p-4"
          >
            <div className="flex items-center gap-2">
              <span className="w-9 h-9 rounded-full bg-gold-light/60 flex items-center justify-center">
                <ShieldCheck size={18} className="text-gold-deep" />
              </span>
              <div>
                <p className="text-xs text-emerald-deep/70 font-medium">Painless Protocols</p>
                <p className="text-sm font-semibold text-emerald-deep">Sedation Available</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
