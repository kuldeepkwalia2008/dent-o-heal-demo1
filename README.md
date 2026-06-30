# Dent-O-Heal — Dr. Manvir Sidhu Dental Clinic

A premium, modern, luxury website for **Dent-O-Heal**, Dr. Manvir Sidhu's dental
clinic in Tagore Garden, New Delhi. Built with React, Vite, Tailwind CSS, and
Framer Motion, featuring glassmorphism, scroll-reveal animations, animated
counters, an appointment booking system, and a floating AI dental assistant.

## ✨ Features

- **Hero Section** — bold headline, Book Appointment & Call Now CTAs
- **Doctor Profile** — credentials, animated stat counters, trust pillars
- **Services Grid** — implants, root canal, smile design, braces, whitening, crowns, kids dentistry, emergency care
- **Before & After Gallery** — interactive hover/tap comparisons
- **Patient Testimonials** — Google Reviews-styled cards
- **Clinic Facilities** — equipment & comfort highlights
- **Appointment Form** — posts to `/api/leads`
- **Google Map Embed** — clinic location in Tagore Garden
- **FAQ Accordion**
- **Floating WhatsApp Button**
- **Floating AI Dental Assistant** — chats via `/api/chat`
- Fully responsive, SEO-optimized, accessible, reduced-motion aware

## 🎨 Design System

| Token | Value |
|---|---|
| Cream | `#FAF8F3` |
| Emerald Deep | `#0B3D2E` |
| Emerald | `#146B4A` |
| Soft Gold | `#C9A66B` |
| Ink | `#0E2019` |

- **Display font:** Fraunces (serif, editorial)
- **Body font:** Inter
- **Signature element:** the gold "smile-arc" divider between major sections

## 🛠 Tech Stack

- React 18 + Vite 5
- Tailwind CSS 3
- Framer Motion 11
- Lucide React icons
- Vercel Serverless Functions (`/api`)

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`.

### Build for production

```bash
npm run build
npm run preview
```

## 🔌 Backend Setup

### `/api/leads.js`
Receives appointment form submissions (`name`, `phone`, `email`, `service`,
`message`). Currently logs the lead — wire it up to your CRM, database, or
notification service (see comments in the file).

### `/api/chat.js`
Powers the floating AI assistant. Set `ANTHROPIC_API_KEY` in your environment
to enable live AI responses (uses the Anthropic Messages API). Without a key,
it gracefully falls back to built-in canned responses so the widget still
works locally.

Copy `.env.example` to `.env` and fill in your keys:

```bash
cp .env.example .env
```

## 📦 Deployment (Vercel)

This project is pre-configured for Vercel with `vercel.json`:

```bash
vercel
```

Set the `ANTHROPIC_API_KEY` environment variable in your Vercel project
settings for the AI assistant to use live responses.

## 📁 Project Structure

```
dent-o-heal/
├── api/
│   ├── leads.js          # Appointment form handler
│   └── chat.js           # AI assistant handler
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── SmileDivider.jsx
│   │   ├── DoctorSection.jsx
│   │   ├── ServicesSection.jsx
│   │   ├── GallerySection.jsx
│   │   ├── TestimonialsSection.jsx
│   │   ├── FacilitiesSection.jsx
│   │   ├── AppointmentForm.jsx
│   │   ├── MapSection.jsx
│   │   ├── FAQSection.jsx
│   │   ├── Footer.jsx
│   │   ├── WhatsAppButton.jsx
│   │   ├── AIChat.jsx
│   │   ├── LoadingScreen.jsx
│   │   └── ScrollReveal.jsx
│   ├── hooks/
│   │   └── useAnimatedCounter.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
└── README.md
```

## 📞 Clinic Info

- **Address:** Tagore Garden, New Delhi, Delhi 110027
- **Phone:** +91 98765 43210
- **Hours:** Mon–Sat 10 AM–8 PM · Sun by appointment

---

Built with care for healthier smiles. 🦷
