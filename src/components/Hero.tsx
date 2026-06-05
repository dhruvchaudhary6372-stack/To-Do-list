import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import VideoPlayer from './VideoPlayer'

const tickerText = 'MONTHLY VOLUME: 300 MT  ·  ANNUAL VOLUME: 5,600 MT  ·  COUNTRIES SERVED: 15+  ·  FOUNDED: 1994  ·  PREMIUM GRADE CERTIFIED  ·  '

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .fromTo(
          '.hero-item',
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, stagger: 0.15, duration: 1, delay: 0.2 }
        )
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="home" ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0">
        <VideoPlayer src="https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8" />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/70 to-transparent" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-[700px] pl-[5%] md:pl-[8%] py-32">
        {/* Eyebrow */}
        <div className="hero-item flex items-center gap-3 mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-accent-1 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-1" />
          </span>
          <span className="text-xs text-muted tracking-[0.3em] uppercase">
            LIVE · OPERATIONAL SINCE 1994
          </span>
        </div>

        {/* Headline */}
        <h1 className="hero-item" style={{ fontFamily: 'var(--font-display)' }}>
          <span className="block text-[60px] sm:text-[80px] md:text-[110px] lg:text-[130px] leading-[0.9] text-text-primary">
            FORGING THE
          </span>
          <span
            className="block text-[60px] sm:text-[80px] md:text-[110px] lg:text-[130px] leading-[0.9] gold-text animate-shimmer"
            style={{
              background: 'linear-gradient(135deg, #C0973A 0%, #F5D78E 25%, #C0973A 50%, #F5D78E 75%, #C0973A 100%)',
              backgroundSize: '200% 100%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            WORLD'S STEEL
          </span>
        </h1>

        {/* Sub-headline */}
        <p className="hero-item text-sm md:text-base text-muted tracking-wider mt-4">
          300 MT Monthly · 5,600 MT Annually · Present in 15+ Countries
        </p>

        {/* Description */}
        <p className="hero-item text-sm text-muted/80 max-w-md mt-4 leading-relaxed">
          From premium stainless coils to structural TMT bars — Mega Beam Steels delivers
          certified, high-grade steel to industries and contractors across six continents.
        </p>

        {/* CTA Row */}
        <div className="hero-item flex flex-wrap gap-4 mt-8">
          <a
            href="#products"
            className="gold-gradient text-[#0a0a0a] font-semibold rounded-full px-8 py-3.5 text-sm hover:scale-105 transition-transform inline-block"
          >
            Explore Products
          </a>
          <a
            href="#reach"
            className="border border-stroke bg-surface/50 backdrop-blur-sm text-text-primary rounded-full px-8 py-3.5 text-sm hover:border-accent-1 transition-all inline-block"
          >
            View Global Offices
          </a>
        </div>
      </div>

      {/* Stats Ticker */}
      <div className="absolute bottom-0 left-0 right-0 bg-surface/60 backdrop-blur-md border-t border-stroke h-10 flex items-center overflow-hidden">
        <div className="animate-ticker whitespace-nowrap flex">
          {[0, 1].map((i) => (
            <span key={i} className="text-xs tracking-[0.2em] text-muted px-2">
              {tickerText.split(/(\d[\d,.+]*\s*(?:MT|Countries|CERTIFIED)?)/g).map((part, j) =>
                /\d/.test(part) ? (
                  <span key={j} className="text-accent-1">{part}</span>
                ) : (
                  <span key={j}>{part}</span>
                )
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
