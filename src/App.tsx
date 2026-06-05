import { useState } from 'react'
import { CurrencyProvider } from './context/CurrencyContext'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import GlobalOffices from './components/GlobalOffices'
import Products from './components/Products'
import Timeline from './components/Timeline'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import SteelGlossary from './components/SteelGlossary'
import Contact from './components/Contact'

function App() {
  const [loading, setLoading] = useState(true)

  return (
    <CurrencyProvider>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      <div style={{ visibility: loading ? 'hidden' : 'visible' }}>
        <Navbar />
        <main>
          <Hero />
          <Stats />
          <GlobalOffices />
          <Products />
          <Timeline />
          <Testimonials />
          <FAQ />
          <SteelGlossary />
          <Contact />
        </main>
      </div>
    </CurrencyProvider>
  )
}

export default App
