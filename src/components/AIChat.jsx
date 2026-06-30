import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircleHeart, X, Send, Sparkles } from 'lucide-react'

const GREETING = {
  role: 'assistant',
  text: "Hi! I'm Dent-O-Heal's AI assistant. Ask me about treatments, pricing ranges, or how to book a visit with Dr. Manvir Sidhu.",
}

export default function AIChat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([GREETING])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, open])

  const sendMessage = async (e) => {
    e.preventDefault()
    const text = input.trim()
    if (!text || loading) return

    const nextMessages = [...messages, { role: 'user', text }]
    setMessages(nextMessages)
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({ role: m.role, content: m.text })),
        }),
      })
      if (!res.ok) throw new Error('Chat request failed')
      const data = await res.json()
      setMessages((m) => [...m, { role: 'assistant', text: data.reply || "I'm here to help — could you rephrase that?" }])
    } catch (err) {
      console.error('AI chat error:', err)
      setMessages((m) => [
        ...m,
        { role: 'assistant', text: "I'm having trouble connecting right now — please call us at +91 98765 43210 or use the Book Appointment button." },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 200, damping: 14 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen((v) => !v)}
        aria-label="Open AI dental assistant"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-emerald-gradient shadow-gold flex items-center justify-center text-cream"
      >
        {open ? <X size={22} /> : <MessageCircleHeart size={22} />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed bottom-24 right-6 z-40 w-[90vw] max-w-sm h-[28rem] rounded-3xl glass shadow-glass flex flex-col overflow-hidden"
          >
            <div className="bg-emerald-gradient px-5 py-4 flex items-center gap-2.5">
              <Sparkles size={16} className="text-gold" />
              <div>
                <p className="text-sm font-semibold text-cream">Dent-O-Heal Assistant</p>
                <p className="text-[11px] text-cream/60">Usually replies instantly</p>
              </div>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    m.role === 'user'
                      ? 'ml-auto bg-emerald-gradient text-cream rounded-br-sm'
                      : 'bg-white/90 text-ink/80 rounded-bl-sm shadow-card'
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {loading && (
                <div className="bg-white/90 text-ink/60 text-sm px-4 py-2.5 rounded-2xl rounded-bl-sm w-fit shadow-card">
                  <span className="inline-flex gap-1">
                    <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity }}>•</motion.span>
                    <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: 0.15 }}>•</motion.span>
                    <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: 0.3 }}>•</motion.span>
                  </span>
                </div>
              )}
            </div>

            <form onSubmit={sendMessage} className="p-3 border-t border-white/40 flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about treatments, pricing..."
                className="flex-1 px-4 py-2.5 rounded-full bg-white/90 text-sm text-ink outline-none focus:ring-2 focus:ring-gold"
              />
              <button
                type="submit"
                disabled={loading}
                aria-label="Send message"
                className="w-10 h-10 rounded-full bg-emerald-gradient flex items-center justify-center text-cream shrink-0 disabled:opacity-60"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
