import { MapPin, Clock, Phone } from 'lucide-react'
import ScrollReveal from './ScrollReveal.jsx'

export default function MapSection() {
  return (
    <section id="map" className="relative py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-[1fr_1fr] gap-10 items-stretch">
        <ScrollReveal>
          <div className="rounded-[2rem] overflow-hidden shadow-glass h-full min-h-[360px]">
            <iframe
              title="Dent-O-Heal Clinic Location, Tagore Garden, New Delhi"
              src="https://www.google.com/maps?q=Tagore+Garden,+New+Delhi&output=embed"
              className="w-full h-full min-h-[360px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="flex flex-col justify-center">
          <span className="text-xs font-semibold tracking-[0.2em] text-gold-deep uppercase">
            Visit Us
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-emerald-deep mt-3">
            Find us in <span className="italic text-gold-deep">Tagore Garden.</span>
          </h2>

          <div className="mt-9 space-y-5">
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-emerald-soft/60">
              <MapPin size={20} className="text-emerald-deep mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-emerald-deep">Address</p>
                <p className="text-sm text-ink/60 mt-1">
                  Dent-O-Heal Dental Clinic, Tagore Garden, New Delhi, Delhi 110027
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-emerald-soft/60">
              <Clock size={20} className="text-emerald-deep mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-emerald-deep">Working Hours</p>
                <p className="text-sm text-ink/60 mt-1">
                  Mon – Sat: 10:00 AM – 8:00 PM &nbsp;·&nbsp; Sun: By appointment
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-emerald-soft/60">
              <Phone size={20} className="text-emerald-deep mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-emerald-deep">Phone</p>
                <a href="tel:+919876543210" className="text-sm text-ink/60 mt-1 hover:text-emerald-deep transition-colors">
                  +91 98765 43210
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
