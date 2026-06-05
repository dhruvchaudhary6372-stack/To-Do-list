import { motion } from 'framer-motion'

const milestones = [
  {
    year: '1994',
    title: 'Founded in Mumbai',
    description: 'Mega Beam Steels begins operations in Mumbai, India. First 500-ton shipment delivered to local infrastructure projects.',
  },
  {
    year: '2001',
    title: 'Middle East & Southeast Asia',
    description: 'Expanded operations to the Middle East and Southeast Asian markets, establishing key trade partnerships.',
  },
  {
    year: '2008',
    title: 'ISO Certified, 1,000 MT/Month',
    description: 'Achieved ISO 9001:2008 certification. Monthly volume crossed the 1,000 metric ton milestone.',
  },
  {
    year: '2015',
    title: 'Europe & North America',
    description: 'Entered European and North American markets with dedicated regional offices and distribution centers.',
  },
  {
    year: '2019',
    title: '15 Countries Strong',
    description: 'Global footprint reached 15 countries across six continents. Established as a trusted international steel merchant.',
  },
  {
    year: '2024',
    title: '30 Years of Excellence',
    description: 'Annual volume reaches 5,600 metric tons. Three decades of delivering strength, precision, and endurance.',
  },
]

export default function Timeline() {
  return (
    <section id="about" className="bg-bg py-20 md:py-28 overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left - Large decorative text */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4 flex flex-col justify-start"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">Our History</span>
            </div>
            <div
              className="text-[80px] md:text-[120px] leading-[0.85] text-stroke/40 select-none"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              SINCE
              <br />
              <span className="gold-text">1994</span>
            </div>
            <p className="text-sm text-muted mt-6 leading-relaxed max-w-xs">
              Three decades of forging global steel partnerships, delivering certified quality across continents.
            </p>
          </motion.div>

          {/* Right - Timeline */}
          <div className="lg:col-span-8">
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-[60px] md:left-[80px] top-0 bottom-0 w-px bg-stroke" />

              <div className="space-y-12">
                {milestones.map((milestone, i) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    className="flex gap-6 md:gap-8 items-start"
                  >
                    {/* Year */}
                    <div
                      className="text-xl md:text-2xl text-accent-1 w-[50px] md:w-[70px] shrink-0 text-right"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {milestone.year}
                    </div>

                    {/* Dot on line */}
                    <div className="relative shrink-0 flex items-center justify-center w-[20px]">
                      <div className="w-3 h-3 rounded-full bg-accent-1 relative z-10" />
                      <div className="absolute w-6 h-6 rounded-full border border-accent-1/30" />
                    </div>

                    {/* Content */}
                    <div className="pb-2">
                      <h3 className="text-lg font-semibold text-text-primary mb-1">
                        {milestone.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
