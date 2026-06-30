// api/leads.js
// Vercel serverless function — handles appointment / lead form submissions.
// Replace the storage logic with your CRM, database, or email provider of choice.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST'])
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { name, phone, email, service, message } = req.body || {}

    if (!name || !phone) {
      return res.status(400).json({ error: 'Name and phone are required.' })
    }

    const lead = {
      name: String(name).trim(),
      phone: String(phone).trim(),
      email: email ? String(email).trim() : null,
      service: service || 'General Consultation',
      message: message ? String(message).trim() : null,
      source: 'website-appointment-form',
      createdAt: new Date().toISOString(),
    }

    // TODO: persist `lead` to your database (e.g. Supabase, Firebase, Airtable)
    // or send it via email / SMS / WhatsApp Business API / CRM webhook.
    // Example (pseudo-code):
    //
    // await fetch(process.env.CRM_WEBHOOK_URL, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(lead),
    // })

    console.log('New appointment lead received:', lead)

    return res.status(200).json({
      success: true,
      message: 'Appointment request received. Our team will contact you shortly.',
    })
  } catch (err) {
    console.error('Error processing lead submission:', err)
    return res.status(500).json({ error: 'Internal server error.' })
  }
}
