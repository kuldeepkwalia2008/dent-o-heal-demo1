import { Instagram, Facebook, Phone, Mail, MapPin } from 'lucide-react'

const LINKS = [
  { label: 'Doctor', href: '#doctor' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
]

export default function Footer() {
  return (
    <footer className="relative bg-emerald-deep pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-gold-light/20 flex items-center justify-center border border-gold/40">
              <span className="font-display text-gold text-sm font-semibold">D</span>
            </span>
            <span className="font-display text-lg text-cream">Dent-O-Heal</span>
          </div>
          <p className="text-cream/55 text-sm mt-4 leading-relaxed">
            Premium dental care by Dr. Manvir Sidhu in Tagore Garden, New Delhi.
          </p>
          <div className="flex gap-3 mt-5">
            <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-cream/70 hover:bg-gold hover:text-emerald-deep transition-colors">
              <Instagram size={16} />
            </a>
            <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-cream/70 hover:bg-gold hover:text-emerald-deep transition-colors">
              <Facebook size={16} />
            </a>
          </div>
        </div>

        <div>
          <p className="text-cream font-display text-base mb-4">Explore</p>
          <ul className="space-y-2.5">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-cream/55 hover:text-gold transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-cream font-display text-base mb-4">Services</p>
          <ul className="space-y-2.5 text-sm text-cream/55">
            <li>Dental Implants</li>
            <li>Root Canal Therapy</li>
            <li>Smile Designing</li>
            <li>Braces &amp; Aligners</li>
          </ul>
        </div>

        <div>
          <p className="text-cream font-display text-base mb-4">Contact</p>
          <ul className="space-y-3 text-sm text-cream/55">
            <li className="flex items-center gap-2.5">
              <Phone size={15} className="text-gold shrink-0" /> +91 98765 43210
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={15} className="text-gold shrink-0" /> hello@dentoheal.in
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin size={15} className="text-gold shrink-0 mt-0.5" /> Tagore Garden, New Delhi, 110027
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-8 mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-cream/40">
          © {new Date().getFullYear()} Dent-O-Heal Dental Clinic. All rights reserved.
        </p>
        <p className="text-xs text-cream/40">Designed with care for healthier smiles.</p>
      </div>
    </footer>
  )
}
