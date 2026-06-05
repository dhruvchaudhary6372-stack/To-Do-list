import { useState } from 'react'
import { motion } from 'framer-motion'
import WorldMap from './WorldMap'
import { useCurrency } from '../context/CurrencyContext'

const EUROPEAN_COUNTRIES = new Set([
  'Germany', 'France', 'Italy', 'Spain', 'United Kingdom',
  'Russia', 'Turkey',
])

const countries = [
  { flag: '🇺🇸', name: 'United States' },
  { flag: '🇨🇳', name: 'China' },
  { flag: '🇩🇪', name: 'Germany' },
  { flag: '🇯🇵', name: 'Japan' },
  { flag: '🇬🇧', name: 'United Kingdom' },
  { flag: '🇮🇳', name: 'India' },
  { flag: '🇫🇷', name: 'France' },
  { flag: '🇮🇹', name: 'Italy' },
  { flag: '🇷🇺', name: 'Russia' },
  { flag: '🇧🇷', name: 'Brazil' },
  { flag: '🇨🇦', name: 'Canada' },
  { flag: '🇦🇺', name: 'Australia' },
  { flag: '🇲🇽', name: 'Mexico' },
  { flag: '🇪🇸', name: 'Spain' },
  { flag: '🇰🇷', name: 'South Korea' },
  { flag: '🇹🇷', name: 'Turkey' },
  { flag: '🇮🇩', name: 'Indonesia' },
]

function getCurrencyLabel(name: string | null) {
  if (!name) return null
  if (name === 'India') return { symbol: '₹', label: 'INR', color: '#FF9933' }
  if (EUROPEAN_COUNTRIES.has(name)) return { symbol: '€', label: 'EUR', color: '#4169E1' }
  return { symbol: '$', label: 'USD', color: '#C0973A' }
}

export default function GlobalOffices() {
  const [selected, setSelected] = useState<string | null>('India')
  const { setCurrencyByCountry } = useCurrency()

  const handleSelect = (name: string) => {
    const next = name === selected ? null : name
    setSelected(next)
    setCurrencyByCountry(next)
  }

  const currencyInfo = getCurrencyLabel(selected)

  return (
    <section id="reach" className="bg-bg py-20 md:py-28">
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
            <span className="text-xs text-muted uppercase tracking-[0.3em]">Our Reach</span>
          </div>
          <h2
            className="text-4xl md:text-6xl text-text-primary mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            OPERATIONS ACROSS{' '}
            <span className="gold-text italic">15+ NATIONS</span>
          </h2>
          <p className="text-sm text-muted max-w-xl leading-relaxed">
            Click on any country to explore our local offices and see prices in your local currency.
          </p>

          {/* Currency Indicator */}
          {currencyInfo && (
            <motion.div
              key={selected}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 mt-4 rounded-full px-4 py-2 border border-stroke bg-surface text-sm"
            >
              <span className="text-xl" style={{ color: currencyInfo.color }}>{currencyInfo.symbol}</span>
              <span className="text-text-primary font-semibold">{currencyInfo.label}</span>
              <span className="text-muted">— Prices shown for {selected}</span>
            </motion.div>
          )}
        </motion.div>

        {/* World Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-10"
        >
          <WorldMap />
        </motion.div>

        {/* Country Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3"
        >
          {countries.map((country) => {
            const ci = getCurrencyLabel(country.name)
            return (
              <button
                key={country.name}
                onClick={() => handleSelect(country.name)}
                className={`rounded-full px-4 py-2 text-sm transition-all border relative ${
                  selected === country.name
                    ? 'border-accent-1 text-text-primary bg-surface-2'
                    : 'border-stroke text-muted bg-surface hover:border-accent-1 hover:text-text-primary'
                }`}
              >
                {country.flag} {country.name}
                {ci && (
                  <span
                    className="ml-1 text-[10px] opacity-60"
                    style={{ color: selected === country.name ? ci.color : 'inherit' }}
                  >
                    {ci.symbol}
                  </span>
                )}
              </button>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
