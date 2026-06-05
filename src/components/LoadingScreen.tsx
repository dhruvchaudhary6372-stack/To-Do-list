import { useEffect, useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface LoadingScreenProps {
  onComplete: () => void
}

const words = ['STRENGTH', 'PRECISION', 'ENDURANCE', 'STEEL']

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [count, setCount] = useState(0)
  const [wordIndex, setWordIndex] = useState(0)
  const startTimeRef = useRef<number | null>(null)
  const rafRef = useRef<number>(0)
  const duration = 2800

  const animate = useCallback((timestamp: number) => {
    if (!startTimeRef.current) startTimeRef.current = timestamp
    const elapsed = timestamp - startTimeRef.current
    const progress = Math.min(elapsed / duration, 1)
    setCount(Math.floor(progress * 100))

    if (progress < 1) {
      rafRef.current = requestAnimationFrame(animate)
    } else {
      setTimeout(onComplete, 400)
    }
  }, [onComplete])

  useEffect(() => {
    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [animate])

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length)
    }, 700)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col justify-between"
      style={{ backgroundColor: '#0a0a0a' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Top Row */}
      <div className="flex justify-between items-start px-8 pt-8">
        <motion.span
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-xs tracking-[0.5em] text-muted uppercase"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          MEGA BEAM STEELS
        </motion.span>
        <motion.span
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xs tracking-[0.5em] text-muted uppercase"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          EST. 1994
        </motion.span>
      </div>

      {/* Center Words */}
      <div className="flex-1 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.span
            key={wordIndex}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 0.7 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-7xl md:text-9xl font-display text-text-primary/70 select-none"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {words[wordIndex]}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Bottom */}
      <div className="px-8 pb-8">
        <div className="flex justify-end mb-4">
          <span
            className="text-8xl font-display tabular-nums text-text-primary select-none"
            style={{ fontFamily: 'var(--font-display)', fontVariantNumeric: 'tabular-nums' }}
          >
            {String(count).padStart(3, '0')}
          </span>
        </div>
        <div className="h-[2px] w-full rounded-full" style={{ backgroundColor: 'hsl(0 0% 13%)' }}>
          <div
            className="h-full gold-gradient rounded-full transition-transform duration-75"
            style={{
              transform: `scaleX(${count / 100})`,
              transformOrigin: 'left',
              boxShadow: '0 0 12px rgba(192,151,58,0.4)',
            }}
          />
        </div>
      </div>
    </motion.div>
  )
}
