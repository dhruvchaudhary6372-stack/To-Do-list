import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Settings2, ChevronDown, ChevronUp } from 'lucide-react'
import { useCurrency } from '../context/CurrencyContext'

interface ProductCardProps {
  badge: string
  badgeColor: 'gold' | 'default'
  title: string
  description: string
  basePriceUSD: number
  priceUnit: string
  features: string[]
  highlighted?: boolean
  icon: React.ReactNode
}

function ProductCard({ badge, badgeColor, title, description, basePriceUSD, priceUnit, features, highlighted, icon }: ProductCardProps) {
  const { formatPrice, currency } = useCurrency()
  const [customizerOpen, setCustomizerOpen] = useState(false)
  const [weight, setWeight] = useState(1)
  const [length, setLength] = useState(6)
  const [width, setWidth] = useState(1000)

  const totalUSD = basePriceUSD * weight
  const formattedUnit = formatPrice(basePriceUSD)
  const formattedTotal = formatPrice(totalUSD)

  const currencyLabel =
    currency === 'INR' ? 'INR — Indian Rupees' :
    currency === 'EUR' ? 'EUR — Euros' :
    'USD — US Dollars'

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className={`relative rounded-2xl p-8 transition-all group flex flex-col ${
        highlighted
          ? 'bg-surface-2 border-2 border-accent-1 hover:scale-[1.01]'
          : 'bg-surface-2 border border-stroke hover:border-accent-1'
      }`}
    >
      {/* Badge */}
      <div
        className={`inline-flex items-center rounded-full px-3 py-1 text-[10px] tracking-widest uppercase mb-6 ${
          badgeColor === 'gold'
            ? 'gold-gradient text-[#0a0a0a] font-semibold'
            : 'border border-stroke text-muted'
        }`}
      >
        {badge}
      </div>

      {/* Icon */}
      <div className="mb-6 text-accent-2">{icon}</div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-text-primary mb-2">{title}</h3>
      <p className="text-xs text-muted mb-6">{description}</p>

      {/* Price */}
      <div className="flex items-baseline gap-2 mb-1">
        <span className="text-4xl text-text-primary" style={{ fontFamily: 'var(--font-display)' }}>
          {formattedUnit}
        </span>
        <span className="text-sm text-muted">{priceUnit}</span>
      </div>
      <p className="text-[10px] text-muted mb-6 tracking-wider">{currencyLabel}</p>

      {/* Features */}
      <ul className="space-y-3 mb-6 flex-1">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-sm text-muted">
            <span className="w-1 h-1 rounded-full bg-accent-1 shrink-0" />
            {feature}
          </li>
        ))}
      </ul>

      {/* Customize Button */}
      <button
        onClick={() => setCustomizerOpen(!customizerOpen)}
        className="flex items-center justify-between w-full border border-stroke rounded-xl px-4 py-3 text-sm text-muted hover:border-accent-1 hover:text-text-primary transition-all mb-4"
      >
        <span className="flex items-center gap-2"><Settings2 size={14} /> Customize Your Order</span>
        {customizerOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      {/* Customizer Panel */}
      <AnimatePresence>
        {customizerOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden mb-4"
          >
            <div className="bg-surface rounded-xl p-4 border border-stroke space-y-4">
              <div>
                <label className="text-[10px] text-muted uppercase tracking-widest block mb-1.5">
                  Weight (Metric Tons)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={1}
                    max={500}
                    value={weight}
                    onChange={(e) => setWeight(Number(e.target.value))}
                    className="flex-1 accent-yellow-500"
                  />
                  <span className="text-sm text-text-primary w-16 text-right">{weight} MT</span>
                </div>
              </div>

              <div>
                <label className="text-[10px] text-muted uppercase tracking-widest block mb-1.5">
                  Length / Height (meters)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={1}
                    max={24}
                    value={length}
                    onChange={(e) => setLength(Number(e.target.value))}
                    className="flex-1 accent-yellow-500"
                  />
                  <span className="text-sm text-text-primary w-16 text-right">{length} m</span>
                </div>
              </div>

              <div>
                <label className="text-[10px] text-muted uppercase tracking-widest block mb-1.5">
                  Width (mm)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={100}
                    max={2000}
                    step={50}
                    value={width}
                    onChange={(e) => setWidth(Number(e.target.value))}
                    className="flex-1 accent-yellow-500"
                  />
                  <span className="text-sm text-text-primary w-16 text-right">{width} mm</span>
                </div>
              </div>

              <div className="rounded-lg gold-gradient p-px">
                <div className="rounded-lg bg-surface-2 px-4 py-3 flex items-center justify-between">
                  <span className="text-xs text-muted">Estimated Total</span>
                  <span className="text-xl font-bold text-text-primary" style={{ fontFamily: 'var(--font-display)' }}>
                    {formattedTotal}
                  </span>
                </div>
              </div>
              <p className="text-[10px] text-muted text-center">
                Based on {weight} MT × {formattedUnit}/MT · Dimensions: {length}m × {width}mm
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <a
        href="mailto:sales@megabeamsteels.com"
        className={`w-full flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all ${
          highlighted
            ? 'gold-gradient text-[#0a0a0a] hover:scale-105'
            : 'border border-stroke text-text-primary hover:border-accent-1 hover:shadow-[0_0_20px_rgba(192,151,58,0.15)]'
        }`}
      >
        Get Quote <ArrowRight size={14} />
      </a>
    </motion.div>
  )
}

/* SVG Icons */
const CoilIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="24" cy="24" rx="18" ry="10" stroke="#8A8A8A" strokeWidth="1.5" />
    <ellipse cx="24" cy="24" rx="12" ry="6" stroke="#8A8A8A" strokeWidth="1" opacity="0.6" />
    <ellipse cx="24" cy="24" rx="6" ry="3" stroke="#8A8A8A" strokeWidth="0.8" opacity="0.3" />
    <path d="M6 24v6c0 5.5 8 10 18 10s18-4.5 18-10v-6" stroke="#C0973A" strokeWidth="1" opacity="0.5" />
  </svg>
)

const ColdRollIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="16" stroke="#8A8A8A" strokeWidth="1.5" />
    <circle cx="24" cy="24" r="10" stroke="#8A8A8A" strokeWidth="1" opacity="0.6" />
    <circle cx="24" cy="24" r="4" fill="#C0973A" opacity="0.4" />
    <path d="M24 8v32M8 24h32" stroke="#8A8A8A" strokeWidth="0.5" opacity="0.3" />
  </svg>
)

const TMTIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="14" width="4" height="28" rx="1" stroke="#8A8A8A" strokeWidth="1.5" />
    <rect x="16" y="10" width="4" height="32" rx="1" stroke="#8A8A8A" strokeWidth="1.5" />
    <rect x="24" y="12" width="4" height="30" rx="1" stroke="#8A8A8A" strokeWidth="1.5" />
    <rect x="32" y="8" width="4" height="34" rx="1" stroke="#C0973A" strokeWidth="1.5" opacity="0.6" />
    <rect x="40" y="16" width="4" height="26" rx="1" stroke="#8A8A8A" strokeWidth="1" opacity="0.4" />
  </svg>
)

export default function Products() {
  const { currency, region } = useCurrency()

  const currencyBanner =
    currency === 'INR' ? { flag: '🇮🇳', label: 'Showing prices in Indian Rupees (₹)', color: '#FF9933' } :
    currency === 'EUR' ? { flag: '🇪🇺', label: 'Showing prices in Euros (€)', color: '#003399' } :
    { flag: '🇺🇸', label: 'Showing prices in US Dollars ($)', color: '#C0973A' }

  return (
    <section id="products" className="py-20 md:py-28" style={{ backgroundColor: 'hsl(0 0% 7%)' }}>
      <div className="max-w-[1300px] mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">Products & Pricing</span>
          </div>
          <h2
            className="text-4xl md:text-6xl text-text-primary"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            OUR <span className="gold-text italic pr-2">PRODUCT RANGE</span>
          </h2>
        </motion.div>

        {/* Currency Banner */}
        <motion.div
          key={currency}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-3 mb-10 rounded-xl border border-stroke px-5 py-3 bg-surface w-fit"
        >
          <span className="text-xl">{currencyBanner.flag}</span>
          <span className="text-sm text-muted">{currencyBanner.label}</span>
          {region && (
            <span className="text-xs border border-stroke rounded-full px-2 py-0.5 text-muted">
              Region: {region}
            </span>
          )}
          <span className="text-xs text-muted ml-2 italic">
            (Select a country in "Our Reach" to change currency)
          </span>
        </motion.div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ProductCard
            badge="FLAGSHIP PRODUCT"
            badgeColor="gold"
            title="Mega Stainless Steel Premium"
            description="Premium grade stainless steel for demanding industrial applications"
            basePriceUSD={1800}
            priceUnit="/metric ton"
            features={[
              'Corrosion resistant',
              'Grade 304/316',
              'Surface finish: 2B/BA',
              'Available in coils & sheets',
            ]}
            icon={<CoilIcon />}
          />

          <ProductCard
            badge="MOST POPULAR"
            badgeColor="gold"
            title="Cold Rolled Coil Global Range"
            description="Industry-standard cold rolled coils for global manufacturing"
            basePriceUSD={900}
            priceUnit="/metric ton"
            features={[
              'Cold rolled finish',
              'Thickness 0.3–3.0mm',
              'Width up to 1650mm',
              'ASTM/JIS certified',
            ]}
            highlighted
            icon={<ColdRollIcon />}
          />

          <ProductCard
            badge="CONSTRUCTION GRADE"
            badgeColor="default"
            title="TMT Bars / HRC Sheets / Mild Steel"
            description="Structural steel solutions for construction and infrastructure"
            basePriceUSD={480}
            priceUnit="/metric ton"
            features={[
              'Fe-500/500D TMT',
              'Hot Rolled Coil HRC',
              'IS:1786 certified',
              'Bulk orders welcome',
            ]}
            icon={<TMTIcon />}
          />
        </div>

        {/* Disclaimer */}
        <p className="text-xs text-muted text-center mt-6">
          All prices are indicative. Contact our regional office for volume discounts and delivery terms.
          Exchange rates: 1 USD ≈ ₹83.5 · 1 USD ≈ €0.92
        </p>
      </div>
    </section>
  )
}
