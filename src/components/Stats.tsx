import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { BarChart2, Globe, CalendarDays, MapPin } from 'lucide-react'

interface StatItemProps {
  icon: React.ReactNode
  value: number
  suffix: string
  label: string
  delay: number
}

function useCountUp(target: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return
    let startTime: number | null = null
    let raf: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))

      if (progress < 1) {
        raf = requestAnimationFrame(animate)
      }
    }

    raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [target, duration, start])

  return count
}

function StatItem({ icon, value, suffix, label, delay }: StatItemProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const count = useCountUp(value, 2000, isInView)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay }}
      className="bg-bg px-8 py-10"
    >
      <div className="text-accent-1 mb-4">{icon}</div>
      <div className="w-8 h-[1px] bg-accent-1 mb-4" />
      <div
        className="text-5xl md:text-6xl text-text-primary mb-2"
        style={{ fontFamily: 'var(--font-display)', fontVariantNumeric: 'tabular-nums' }}
      >
        {isInView ? (
          <>
            {value >= 1000
              ? count.toLocaleString()
              : count}
            {suffix}
          </>
        ) : (
          <>0{suffix}</>
        )}
      </div>
      <p className="text-xs text-muted tracking-widest uppercase mt-2">{label}</p>
    </motion.div>
  )
}

const stats = [
  { icon: <BarChart2 size={28} strokeWidth={1.5} />, value: 300, suffix: ' MT', label: 'Monthly Sales Volume' },
  { icon: <Globe size={28} strokeWidth={1.5} />, value: 5600, suffix: ' MT', label: 'Annual Production' },
  { icon: <CalendarDays size={28} strokeWidth={1.5} />, value: 30, suffix: '+', label: 'Years Industry Experience' },
  { icon: <MapPin size={28} strokeWidth={1.5} />, value: 15, suffix: '+', label: 'Countries Global Presence' },
]

export default function Stats() {
  return (
    <section className="bg-bg py-20">
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-stroke rounded-xl overflow-hidden">
          {stats.map((stat, i) => (
            <StatItem key={stat.label} {...stat} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}
