import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, BookOpen } from 'lucide-react'

const terms = [
  { term: 'Alloy Steel', definition: 'Steel alloyed with elements such as chromium, nickel, molybdenum, or vanadium to enhance specific properties like strength, hardness, or corrosion resistance beyond plain carbon steel.' },
  { term: 'ASTM', definition: 'American Society for Testing and Materials — an international standards organization that publishes voluntary consensus technical standards for materials, products, systems, and services including steel.' },
  { term: 'Austenite', definition: 'A face-centered cubic (FCC) crystal structure of iron or steel, stable at high temperatures. Austenitic stainless steels (e.g., 304, 316) retain this structure at room temperature due to their high nickel content.' },
  { term: 'Billet', definition: 'A semi-finished steel product with a square or circular cross-section, typically less than 155mm, used as the starting material for rolling into rods, bars, wire, or profiles.' },
  { term: 'Cold Rolling', definition: 'A metalworking process in which steel is passed through rollers below its recrystallization temperature, producing a smoother surface finish, tighter tolerances, and increased strength compared to hot-rolled products.' },
  { term: 'Coil', definition: 'Steel sheet or strip that has been wound into a roll after rolling. Coils are the most common packaging form for flat-rolled steel products, allowing efficient storage and transport.' },
  { term: 'Duplex Stainless Steel', definition: 'A family of stainless steels with a two-phase microstructure of austenite and ferrite. Duplex grades (e.g., 2205) offer superior strength and chloride stress corrosion cracking resistance versus single-phase grades.' },
  { term: 'Ferrite', definition: 'A body-centered cubic (BCC) crystal structure of iron at room temperature. Ferritic stainless steels contain 10.5–30% chromium with little or no nickel, are magnetic, and have moderate corrosion resistance.' },
  { term: 'Grade', definition: 'A designation identifying the specific chemical composition and mechanical properties of a steel product, conforming to a recognized standard (e.g., ASTM A36, Grade 304, Fe-500).' },
  { term: 'Heat Number', definition: 'A unique identifier assigned to a batch of steel produced from a single melt. Heat numbers enable full traceability from the finished product back to the raw materials used in production.' },
  { term: 'Hot Rolling', definition: 'A metalworking process where steel is rolled at temperatures above its recrystallization point (typically 1100–1300°C). Hot-rolled products have a characteristic scaled surface and wider dimensional tolerances.' },
  { term: 'HRC (Hot Rolled Coil)', definition: 'Hot Rolled Coil — flat-rolled steel product produced by hot-rolling and wound into a coil. HRC is a benchmark commodity in global steel markets and serves as feedstock for cold-rolling mills and fabricators.' },
  { term: 'Incoterms', definition: 'International Commercial Terms — a set of standardized trade terms published by the International Chamber of Commerce defining the responsibilities of buyers and sellers in international transactions (e.g., FOB, CIF, DAP, EXW).' },
  { term: 'IS:1786', definition: 'The Bureau of Indian Standards specification for High Strength Deformed Steel Bars and Wires for Concrete Reinforcement. Commonly applied to TMT bars graded Fe-415, Fe-500, and Fe-500D.' },
  { term: 'LC (Letter of Credit)', definition: 'A financial instrument issued by a buyer\'s bank guaranteeing payment to the seller upon presentation of compliant shipping documents. A widely used payment method in steel export trade.' },
  { term: 'Mild Steel', definition: 'Steel with a carbon content typically below 0.25%, offering good ductility, weldability, and machinability. The most widely used form of steel in general construction and fabrication.' },
  { term: 'Mill Test Certificate (MTC)', definition: 'A quality assurance document certifying the chemical composition and mechanical properties of a steel product as tested at the producing mill, traceable to the specific heat or batch.' },
  { term: 'Passivation', definition: 'A chemical process in which stainless steel is treated with an acidic solution (typically nitric or citric acid) to remove free iron from the surface, enhancing the natural chromium-oxide passive layer and corrosion resistance.' },
  { term: 'Pickling', definition: 'A surface treatment process in which steel is immersed in an acid solution (hydrochloric or sulfuric acid) to remove mill scale, rust, and oxides, producing a clean metallic surface ready for further processing or coating.' },
  { term: 'Quench and Temper (Q&T)', definition: 'A heat treatment process involving rapid quenching from high temperature followed by reheating (tempering). Q&T produces high-strength, wear-resistant steel plates used in structural, mining, and defense applications.' },
  { term: 'Rebar (Reinforcing Bar)', definition: 'Steel bars used to reinforce concrete structures. Deformed rebars (TMT bars) have ribs that improve bonding with concrete. Grades are defined by yield strength (e.g., Fe-500 = 500 MPa minimum yield).' },
  { term: 'Slab', definition: 'A semi-finished flat steel product with a width much greater than its thickness, produced from continuous casting and used as starting material for hot-rolling into plates, strips, or sheets.' },
  { term: 'Stainless Steel', definition: 'A steel alloy containing a minimum of 10.5% chromium by mass. The chromium content creates a self-healing passive oxide layer on the surface, providing corrosion resistance without the need for surface coatings.' },
  { term: 'TMT Bar', definition: 'Thermo-Mechanically Treated Bar — a reinforcing bar processed by water-quenching immediately after hot-rolling to create a hard outer martensitic rim and a tough inner ferritic-pearlitic core, improving strength and ductility.' },
  { term: 'Yield Strength', definition: 'The stress level at which a steel specimen begins to deform plastically (permanently). Beyond yield strength, the material will not return to its original dimensions. A key design parameter in structural engineering.' },
]

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

export default function SteelGlossary() {
  const [search, setSearch] = useState('')
  const [activeLetter, setActiveLetter] = useState<string | null>(null)

  const filtered = useMemo(() => {
    return terms.filter((t) => {
      const matchSearch = t.term.toLowerCase().includes(search.toLowerCase()) ||
        t.definition.toLowerCase().includes(search.toLowerCase())
      const matchLetter = activeLetter ? t.term.toUpperCase().startsWith(activeLetter) : true
      return matchSearch && matchLetter
    })
  }, [search, activeLetter])

  const availableLetters = useMemo(() => {
    const set = new Set(terms.map((t) => t.term[0].toUpperCase()))
    return set
  }, [])

  return (
    <section id="glossary" className="py-20 md:py-28 bg-bg">
      <div className="max-w-[1100px] mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">Reference Guide</span>
          </div>
          <h2
            className="text-4xl md:text-6xl text-text-primary"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            STEEL <span className="gold-text italic">GLOSSARY</span>
          </h2>
          <p className="text-sm text-muted mt-4 max-w-lg leading-relaxed">
            Your reference guide to essential steel industry terminology, grades, and standards.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative mb-6"
        >
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Search terms or definitions…"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setActiveLetter(null) }}
            className="w-full bg-surface border border-stroke rounded-xl pl-10 pr-4 py-3 text-sm text-text-primary placeholder:text-muted focus:border-accent-1 outline-none transition-colors"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-text-primary text-xs"
            >
              Clear
            </button>
          )}
        </motion.div>

        {/* Alphabet Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap gap-1.5 mb-10"
        >
          <button
            onClick={() => { setActiveLetter(null); setSearch('') }}
            className={`px-3 py-1.5 text-xs rounded-lg border transition-all ${
              !activeLetter && !search
                ? 'border-accent-1 gold-gradient text-[#0a0a0a] font-bold'
                : 'border-stroke text-muted hover:border-accent-1 hover:text-text-primary'
            }`}
          >
            ALL
          </button>
          {alphabet.map((letter) => {
            const available = availableLetters.has(letter)
            const isActive = activeLetter === letter
            return (
              <button
                key={letter}
                disabled={!available}
                onClick={() => { setActiveLetter(isActive ? null : letter); setSearch('') }}
                className={`w-8 h-8 rounded-lg border text-xs font-mono transition-all ${
                  !available
                    ? 'border-stroke/30 text-stroke cursor-not-allowed opacity-30'
                    : isActive
                    ? 'border-accent-1 gold-gradient text-[#0a0a0a] font-bold'
                    : 'border-stroke text-muted hover:border-accent-1 hover:text-text-primary'
                }`}
              >
                {letter}
              </button>
            )
          })}
        </motion.div>

        {/* Results Count */}
        <div className="flex items-center gap-2 mb-6">
          <BookOpen size={14} className="text-muted" />
          <span className="text-xs text-muted">
            {filtered.length} {filtered.length === 1 ? 'term' : 'terms'} found
          </span>
        </div>

        {/* Terms List */}
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16 text-muted text-sm"
            >
              No terms match your search. Try a different keyword.
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              {filtered.map((item, i) => (
                <motion.div
                  key={item.term}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  className="rounded-xl border border-stroke bg-surface p-5 hover:border-accent-1/50 transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <span
                      className="text-2xl font-bold shrink-0 mt-0.5 leading-none"
                      style={{ fontFamily: 'var(--font-display)', color: '#C0973A', opacity: 0.6 }}
                    >
                      {item.term[0]}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-text-primary mb-1.5 group-hover:text-accent-1 transition-colors">
                        {item.term}
                      </h4>
                      <p className="text-xs text-muted leading-relaxed">{item.definition}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
