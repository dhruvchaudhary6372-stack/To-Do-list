import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

export type Currency = 'USD' | 'INR' | 'EUR'

interface CurrencyContextType {
  currency: Currency
  region: string | null
  setCurrencyByCountry: (country: string | null) => void
  formatPrice: (usdPrice: number) => string
}

const EUROPEAN_COUNTRIES = new Set([
  'Germany', 'France', 'Italy', 'Spain', 'United Kingdom',
  'Russia', 'Turkey', 'Netherlands', 'Poland', 'Sweden',
  'Norway', 'Denmark', 'Finland', 'Portugal', 'Greece',
  'Austria', 'Belgium', 'Switzerland', 'Czech Republic', 'Hungary',
])

const RATES: Record<Currency, number> = {
  USD: 1,
  INR: 83.5,
  EUR: 0.92,
}

const SYMBOLS: Record<Currency, string> = {
  USD: '$',
  INR: '₹',
  EUR: '€',
}

function formatNumber(n: number): string {
  if (n >= 1_00_00_000) return (n / 1_00_00_000).toFixed(2) + ' Cr'
  if (n >= 1_00_000) return (n / 1_00_000).toFixed(2) + ' L'
  return n.toLocaleString('en-IN')
}

const CurrencyContext = createContext<CurrencyContextType>({
  currency: 'USD',
  region: null,
  setCurrencyByCountry: () => {},
  formatPrice: (p) => `$${p.toLocaleString()}`,
})

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<Currency>('USD')
  const [region, setRegion] = useState<string | null>(null)

  const setCurrencyByCountry = (country: string | null) => {
    setRegion(country)
    if (!country) {
      setCurrency('USD')
    } else if (country === 'India') {
      setCurrency('INR')
    } else if (EUROPEAN_COUNTRIES.has(country)) {
      setCurrency('EUR')
    } else {
      setCurrency('USD')
    }
  }

  const formatPrice = (usdPrice: number): string => {
    const converted = usdPrice * RATES[currency]
    const symbol = SYMBOLS[currency]
    if (currency === 'INR') {
      return `${symbol}${formatNumber(Math.round(converted))}`
    }
    return `${symbol}${converted.toLocaleString('en-US', { maximumFractionDigits: 0 })}`
  }

  return (
    <CurrencyContext.Provider value={{ currency, region, setCurrencyByCountry, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  return useContext(CurrencyContext)
}
