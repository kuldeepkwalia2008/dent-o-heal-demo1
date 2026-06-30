import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import ScrollReveal from './ScrollReveal.jsx'

const SERVICES = [
  'Dental Implants',
  'Root Canal',
  'Smile Designing',
  'Braces / Aligners',
  'Teeth Whitening',
  'Crowns & Bridges',
  'Kids Dentistry',
  'Emergency Care',
]

const initialForm = { name: '', phone: '', email: '', service: SERVICES[0], message: '' }

export default function AppointmentForm() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('success')
      setForm(initialForm)
    } catch (err) {
      console.error('Appointment submission error:', err)
      setStatus('error')
    }
  }

  return (
    <section id="appointment" className="relative py-24 md:py-32 bg-emerald-gradient overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.06] [background:radial-gradient(circle_at_20%_20%,white,transparent_45%)]" />
      <div className="max-w-5xl mx-auto px-5 md:px-8 relative">
        <ScrollReveal className="text-center max-w-xl mx-auto">
          <span className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
            Book Your Visit
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-cream mt-3">
            Reserve your appointment
          </h2>
          <p className="mt-4 text-cream/70 leading-relaxed">
            Tell us a little about what you need — our team will confirm your
            slot within a few hours.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.15} className="mt-12">
          <form
            onSubmit={handleSubmit}
            className="glass-dark rounded-[2rem] p-6 sm:p-10 shadow-glass grid sm:grid-cols-2 gap-5"
          >
            <div className="sm:col-span-1">
              <label className="text-xs font-medium text-cream/70 mb-1.5 block">Full Name</label>
              <input
                required
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-xl bg-white/95 text-ink placeholder:text-ink/40 outline-none focus:ring-2 focus:ring-gold text-sm"
              />
            </div>
            <div className="sm:col-span-1">
              <label className="text-xs font-medium text-cream/70 mb-1.5 block">Phone Number</label>
              <input
                required
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="w-full px-4 py-3 rounded-xl bg-white/95 text-ink placeholder:text-ink/40 outline-none focus:ring-2 focus:ring-gold text-sm"
              />
            </div>
            <div className="sm:col-span-1">
              <label className="text-xs font-medium text-cream/70 mb-1.5 block">Email (optional)</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-white/95 text-ink placeholder:text-ink/40 outline-none focus:ring-2 focus:ring-gold text-sm"
              />
            </div>
            <div className="sm:col-span-1">
              <label className="text-xs font-medium text-cream/70 mb-1.5 block">Service Needed</label>
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white/95 text-ink outline-none focus:ring-2 focus:ring-gold text-sm"
              >
                {SERVICES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-medium text-cream/70 mb-1.5 block">Message (optional)</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={3}
                placeholder="Tell us about your concern or preferred time..."
                className="w-full px-4 py-3 rounded-xl bg-white/95 text-ink placeholder:text-ink/40 outline-none focus:ring-2 focus:ring-gold text-sm resize-none"
              />
            </div>

            <div className="sm:col-span-2 flex flex-col items-center gap-3 mt-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gold-light text-emerald-deep font-semibold shadow-gold hover:bg-gold transition-colors disabled:opacity-70 w-full sm:w-auto justify-center"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> Submitting...
                  </>
                ) : (
                  <>
                    <Send size={18} /> Request Appointment
                  </>
                )}
              </motion.button>

              {status === 'success' && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-cream/90 text-sm"
                >
                  <CheckCircle2 size={16} className="text-gold" />
                  Request received — our team will call you shortly.
                </motion.p>
              )}
              {status === 'error' && (
                <p className="text-sm text-rose-200">
                  Something went wrong. Please call us directly at +91 98765 43210.
                </p>
              )}
            </div>
          </form>
        </ScrollReveal>
      </div>
    </section>
  )
}
