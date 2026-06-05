import { useState } from 'react'
import { useEffect } from 'react'
import { Menu, X, User, LogIn, UserPlus, Eye, EyeOff, CheckCircle } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'Our Reach', href: '#reach' },
  { label: 'Pricing', href: '#products' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Glossary', href: '#glossary' },
]

type AuthMode = 'login' | 'signup'

function AuthModal({ onClose }: { onClose: () => void }) {
  const [mode, setMode] = useState<AuthMode>('login')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSuccess(true)
    setTimeout(() => {
      setSuccess(false)
      onClose()
    }, 2000)
  }

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-md rounded-2xl border border-stroke p-8"
        style={{ background: 'rgba(15,15,15,0.96)', backdropFilter: 'blur(24px)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button onClick={onClose} className="absolute top-4 right-4 text-muted hover:text-text-primary transition-colors">
          <X size={18} />
        </button>

        {/* Logo */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center mb-3">
            <User size={20} className="text-[#0a0a0a]" />
          </div>
          <h2 className="text-2xl text-text-primary" style={{ fontFamily: 'var(--font-display)' }}>
            {mode === 'login' ? 'WELCOME BACK' : 'CREATE ACCOUNT'}
          </h2>
          <p className="text-xs text-muted mt-1">Mega Beam Steels Portal</p>
        </div>

        {/* Tabs */}
        <div className="flex rounded-full border border-stroke mb-6 overflow-hidden">
          <button
            onClick={() => setMode('login')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm transition-all ${mode === 'login' ? 'gold-gradient text-[#0a0a0a] font-semibold' : 'text-muted hover:text-text-primary'}`}
          >
            <LogIn size={14} /> Login
          </button>
          <button
            onClick={() => setMode('signup')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm transition-all ${mode === 'signup' ? 'gold-gradient text-[#0a0a0a] font-semibold' : 'text-muted hover:text-text-primary'}`}
          >
            <UserPlus size={14} /> Sign Up
          </button>
        </div>

        {success ? (
          <div className="flex flex-col items-center gap-3 py-8">
            <CheckCircle size={48} className="text-accent-1" />
            <p className="text-text-primary font-semibold">{mode === 'login' ? 'Logged in successfully!' : 'Account created!'}</p>
            <p className="text-xs text-muted">Redirecting…</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {mode === 'signup' && (
              <div>
                <label className="text-xs text-muted uppercase tracking-wider mb-1.5 block">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-surface border border-stroke rounded-lg px-4 py-3 text-sm text-text-primary placeholder:text-muted focus:border-accent-1 outline-none transition-colors"
                />
              </div>
            )}

            <div>
              <label className="text-xs text-muted uppercase tracking-wider mb-1.5 block">Email Address</label>
              <input
                type="email"
                required
                placeholder="you@company.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-surface border border-stroke rounded-lg px-4 py-3 text-sm text-text-primary placeholder:text-muted focus:border-accent-1 outline-none transition-colors"
              />
            </div>

            <div>
              <label className="text-xs text-muted uppercase tracking-wider mb-1.5 block">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full bg-surface border border-stroke rounded-lg px-4 py-3 text-sm text-text-primary placeholder:text-muted focus:border-accent-1 outline-none transition-colors pr-10"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-text-primary">
                  {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            {mode === 'signup' && (
              <div>
                <label className="text-xs text-muted uppercase tracking-wider mb-1.5 block">Confirm Password</label>
                <div className="relative">
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    value={form.confirm}
                    onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                    className="w-full bg-surface border border-stroke rounded-lg px-4 py-3 text-sm text-text-primary placeholder:text-muted focus:border-accent-1 outline-none transition-colors pr-10"
                  />
                  <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-text-primary">
                    {showConfirm ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>
            )}

            {mode === 'login' && (
              <div className="text-right">
                <button type="button" className="text-xs text-accent-1 hover:underline">Forgot Password?</button>
              </div>
            )}

            <button
              type="submit"
              className="w-full gold-gradient text-[#0a0a0a] font-semibold rounded-full py-3 text-sm mt-2 hover:scale-[1.02] transition-transform"
            >
              {mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>

            <p className="text-center text-xs text-muted">
              {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button type="button" onClick={() => setMode(mode === 'login' ? 'signup' : 'login')} className="text-accent-1 hover:underline">
                {mode === 'login' ? 'Sign Up' : 'Login'}
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'backdrop-blur-xl border-b border-stroke'
            : 'border-b border-transparent'
        }`}
        style={{
          backgroundColor: scrolled ? 'rgba(10,10,10,0.8)' : 'transparent',
        }}
      >
        <div className="max-w-[1300px] mx-auto px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#home" className="flex flex-col leading-tight">
            <div className="flex items-baseline gap-1" style={{ fontFamily: 'var(--font-display)' }}>
              <span className="text-2xl text-text-primary tracking-wider">MEGA BEAM</span>
              <span className="text-2xl tracking-wider gold-text">STEELS</span>
            </div>
            <span className="text-[10px] text-muted tracking-[0.4em] uppercase">
              EST. 1994 · GLOBAL STEEL MERCHANT
            </span>
          </a>

          {/* Center Links - Desktop */}
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-muted hover:text-text-primary transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] gold-gradient group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Right CTA */}
          <div className="flex items-center gap-3">
            {/* User Sign In Button */}
            <button
              onClick={() => setAuthOpen(true)}
              className="flex items-center gap-2 rounded-full border border-stroke px-4 py-2 text-sm text-text-primary hover:border-accent-1 transition-all hover:shadow-[0_0_20px_rgba(192,151,58,0.2)]"
              aria-label="Sign In"
            >
              <User size={15} />
              <span className="hidden sm:inline">Sign In</span>
            </button>

            <a
              href="mailto:sales@megabeamsteels.com"
              className="hidden md:inline-flex rounded-full border border-stroke px-5 py-2 text-sm text-text-primary hover:border-accent-1 transition-all hover:shadow-[0_0_20px_rgba(192,151,58,0.2)]"
            >
              Request a Quote
            </a>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden text-text-primary"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-stroke" style={{ backgroundColor: 'rgba(10,10,10,0.95)' }}>
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm text-muted hover:text-text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => { setMobileOpen(false); setAuthOpen(true) }}
                className="rounded-full border border-stroke px-5 py-2 text-sm text-text-primary text-center hover:border-accent-1 transition-all flex items-center justify-center gap-2"
              >
                <User size={14} /> Sign In / Sign Up
              </button>
              <a
                href="mailto:sales@megabeamsteels.com"
                className="rounded-full border border-stroke px-5 py-2 text-sm text-text-primary text-center hover:border-accent-1 transition-all"
              >
                Request a Quote
              </a>
            </div>
          </div>
        )}
      </nav>

      {authOpen && <AuthModal onClose={() => setAuthOpen(false)} />}
    </>
  )
}
