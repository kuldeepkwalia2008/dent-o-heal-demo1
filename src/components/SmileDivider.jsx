import { motion } from 'framer-motion'

/**
 * The signature visual element of the site: a gold "smile arc" rule
 * that separates major sections — referencing the clinic's craft of
 * smile design instead of a generic divider line.
 */
export default function SmileDivider({ flip = false, tone = 'gold' }) {
  const stroke = tone === 'gold' ? '#C9A66B' : '#FAFAF6'
  return (
    <div className={`smile-divider ${flip ? 'rotate-180' : ''}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <motion.path
          d="M0,10 Q600,70 1200,10"
          fill="none"
          stroke={stroke}
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  )
}
