import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Mail, Globe, MessageSquare } from 'lucide-react'
import gsap from 'gsap'

const marqueeText = 'MEGA BEAM STEELS · STRENGTH IN EVERY BEAM · '

const footerLinks = [
  { label: 'Privacy', href: '#' },
  { label: 'Terms', href: '#' },
  { label: 'Certifications', href: '#' },
]

export default function Contact() {
  const marqueeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.marquee-track', {
        xPercent: -50,
        duration: 35,
        ease: 'none',
        repeat: -1,
      })
    }, marqueeRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="contact" className="bg-bg pt-20 pb-10 overflow-hidden">
      {/* GSAP Marquee */}
      <div ref={marqueeRef} className="relative mb-16">
        <div className="marquee-track flex whitespace-nowrap select-none">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="text-[60px] md:text-[100px] text-stroke/30 shrink-0"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {marqueeText}
            </span>
          ))}
        </div>

        {/* CTA Block */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="text-center px-6"
          >
            <h2
              className="text-5xl md:text-7xl text-text-primary mb-4"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              READY TO ORDER?
            </h2>
            <p className="text-sm md:text-base text-muted max-w-lg mx-auto mb-8">
              Our team of steel specialists is available 24/7 for quotes,
              logistics, and technical advice.
            </p>
            <a
              href="mailto:sales@megabeamsteels.com"
              className="inline-flex items-center gap-2 rounded-full border border-stroke px-8 py-3.5 text-sm text-text-primary hover:border-accent-1 hover:shadow-[0_0_20px_rgba(192,151,58,0.2)] transition-all"
            >
              <Mail size={16} />
              sales@megabeamsteels.com
            </a>
          </motion.div>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="border-t border-stroke pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Left */}
          <div className="flex items-center gap-3">
            <div className="flex items-baseline gap-1" style={{ fontFamily: 'var(--font-display)' }}>
              <span className="text-lg text-text-primary tracking-wider">MEGA BEAM</span>
              <span className="text-lg tracking-wider gold-text">STEELS</span>
            </div>
            <span className="text-xs text-muted">
              © 2025 Mega Beam Steels Pvt. Ltd. All rights reserved.
            </span>
          </div>

          {/* Center Links */}
          <div className="flex items-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs text-muted hover:text-text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <span className="text-xs text-muted">Taking new orders</span>
            </div>
            <div className="flex items-center gap-3 ml-4">
              <a href="#" className="text-muted hover:text-text-primary transition-colors" aria-label="LinkedIn">
                <Globe size={16} />
              </a>
              <a href="#" className="text-muted hover:text-text-primary transition-colors" aria-label="Twitter">
                <MessageSquare size={16} />
              </a>
              <a href="mailto:sales@megabeamsteels.com" className="text-muted hover:text-text-primary transition-colors" aria-label="Email">
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
