// api/chat.js
// Vercel serverless function — powers the floating AI dental assistant.
// Wire this up to your preferred LLM provider (Anthropic, OpenAI, etc).
// Set ANTHROPIC_API_KEY in your Vercel project's environment variables.

const SYSTEM_PROMPT = `You are the friendly, knowledgeable AI assistant for Dent-O-Heal,
a premium dental clinic run by Dr. Manvir Sidhu in Tagore Garden, New Delhi.

Guidelines:
- Answer questions about dental services: implants, root canal, smile designing,
  braces/aligners, teeth whitening, crowns & bridges, kids dentistry, and emergency care.
- Be warm, reassuring, and concise (2-4 sentences).
- For exact pricing, diagnosis, or medical advice, recommend booking a consultation
  rather than giving definitive answers.
- Encourage users to use the "Book Appointment" button or call +91 98765 43210
  for urgent needs.
- Never claim to replace a licensed dentist's diagnosis.`

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST'])
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { messages } = req.body || {}

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'messages array is required.' })
    }

    const apiKey = process.env.ANTHROPIC_API_KEY

    // Fallback canned response if no API key is configured yet, so the
    // widget still works out-of-the-box during local development.
    if (!apiKey) {
      const lastUserMessage = [...messages].reverse().find((m) => m.role === 'user')
      return res.status(200).json({
        reply: craftFallbackReply(lastUserMessage?.content || ''),
      })
    }

    const anthropicMessages = messages
      .filter((m) => m.role === 'user' || m.role === 'assistant')
      .map((m) => ({ role: m.role, content: m.content }))

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 300,
        system: SYSTEM_PROMPT,
        messages: anthropicMessages,
      }),
    })

    if (!response.ok) {
      const errText = await response.text()
      console.error('Anthropic API error:', errText)
      throw new Error('Upstream AI request failed')
    }

    const data = await response.json()
    const reply = data?.content?.find((c) => c.type === 'text')?.text
      || "I'm here to help — could you tell me a bit more about what you need?"

    return res.status(200).json({ reply })
  } catch (err) {
    console.error('Error in AI chat handler:', err)
    return res.status(500).json({
      error: 'Internal server error.',
      reply: "I'm having trouble connecting right now — please call us at +91 98765 43210.",
    })
  }
}

function craftFallbackReply(userText = '') {
  const text = userText.toLowerCase()

  if (text.includes('implant')) {
    return 'Dental implants at Dent-O-Heal are placed using precise 3D imaging for a natural, long-lasting result. Book a consultation and Dr. Sidhu will assess the best option for you.'
  }
  if (text.includes('root canal')) {
    return 'We perform most root canals in a single, near-painless sitting using rotary endodontic technology. Would you like to book a slot?'
  }
  if (text.includes('whiten')) {
    return 'Our clinical-grade teeth whitening typically takes under an hour and is performed safely under professional supervision.'
  }
  if (text.includes('brace') || text.includes('align')) {
    return 'We offer both traditional braces and clear aligners — the right choice depends on your bite and lifestyle. A quick consultation will help us recommend the best fit.'
  }
  if (text.includes('price') || text.includes('cost')) {
    return 'Pricing depends on your specific treatment plan. The best next step is a quick consultation with Dr. Sidhu so we can give you an accurate estimate.'
  }
  if (text.includes('emergency') || text.includes('pain')) {
    return "I'm sorry you're in pain. Please call us right away at +91 98765 43210 — we keep same-day emergency slots open."
  }
  return "Thanks for reaching out! I can help with questions about implants, root canal, smile designing, braces, whitening, and more. You can also tap 'Book Appointment' to schedule a visit with Dr. Manvir Sidhu."
}
