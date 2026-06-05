import { useState } from 'react'
import { motion } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    quote: 'Mega Beam Steels delivered 500 metric tons of HRC ahead of schedule. Their logistics team is world-class and the quality is consistently ISO-certified.',
    name: 'Rajiv Sharma',
    company: 'IndoBuild Infrastructure Ltd.',
    country: '🇮🇳 India',
    rating: 5,
  },
  {
    quote: 'We sourced Grade 316 stainless for our offshore platform. The material certificates and traceability were impeccable — no delays, no defects.',
    name: 'Lars Eriksson',
    company: 'NordSea Offshore AB',
    country: '🇸🇪 Sweden',
    rating: 5,
  },
  {
    quote: 'Outstanding service from quote to delivery. Competitive pricing on cold-rolled coils and excellent communication through the export process.',
    name: "Michael O'Brien",
    company: 'Celtic Steel & Fabrication',
    country: '🇮🇪 Ireland',
    rating: 5,
  },
  {
    quote: 'Three years of consistent partnership. Their TMT bars meet IS:1786 standards every single time. Mega Beam is our go-to for structural steel.',
    name: 'Priya Venkatesh',
    company: 'SkyArch Builders',
    country: '🇮🇳 India',
    rating: 5,
  },
  {
    quote: 'From inquiry to FOB shipment in 12 days. Their export documentation team handled everything flawlessly including the letter of credit.',
    name: 'Ahmed Al-Rashid',
    company: 'Gulf Construction Group',
    country: '🇦🇪 UAE',
    rating: 5,
  },
  {
    quote: 'Mega Beam provided custom-cut mild steel plates within tolerance specs we specified. Impressive precision and a transparent pricing model.',
    name: 'Tobias Müller',
    company: 'Müller Maschinenbau GmbH',
    country: '🇩🇪 Germany',
    rating: 5,
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={13} className={i < rating ? 'text-accent-1 fill-accent-1' : 'text-stroke'} />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [active, setActive] = useState(0)

  const prev = () => setActive((p) => (p - 1 + testimonials.length) % testimonials.length)
  const next = () => setActive((p) => (p + 1) % testimonials.length)

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-bg overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">Client Testimonials</span>
          </div>
          <h2 className="text-4xl md:text-6xl text-text-primary" style={{ fontFamily: 'var(--font-display)' }}>
            TRUSTED BY <span className="gold-text italic pr-2">INDUSTRY LEADERS</span>
          </h2>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => {
            const offset = (i - active + testimonials.length) % testimonials.length
            const isActive = offset === 0
            const isVisible = isActive || offset === 1 || offset === testimonials.length - 1 || offset === 2

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                onClick={() => setActive(i)}
                className={`relative rounded-2xl p-6 border transition-all cursor-pointer ${
                  isActive
                    ? 'border-accent-1 bg-surface-2 scale-[1.02]'
                    : 'border-stroke bg-surface hover:border-accent-1/50'
                }`}
                style={{ opacity: isVisible ? 1 : 0.3 }}
              >
                <div className="mb-4">
                  <Quote size={24} className="text-accent-1 opacity-60" />
                </div>
                <p className="text-sm text-muted leading-relaxed mb-6 italic">"{t.quote}"</p>
                <StarRating rating={t.rating} />
                <div className="mt-4 pt-4 border-t border-stroke flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center text-[#0a0a0a] font-bold text-sm shrink-0">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text-primary">{t.name}</p>
                    <p className="text-xs text-muted">{t.company}</p>
                    <p className="text-xs text-muted mt-0.5">{t.country}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-stroke flex items-center justify-center text-muted hover:border-accent-1 hover:text-text-primary transition-all"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`transition-all rounded-full ${
                  active === i ? 'w-6 h-2 bg-accent-1' : 'w-2 h-2 bg-stroke hover:bg-muted'
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-stroke flex items-center justify-center text-muted hover:border-accent-1 hover:text-text-primary transition-all"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
