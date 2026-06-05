import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'

const faqs = [
  {
    q: 'What are your payment terms for international orders?',
    a: 'We accept Letters of Credit (LC at sight or usance), Telegraphic Transfer (TT / Wire), and Documentary Collection (D/A or D/P). For new customers, we typically require a 30% advance with the balance against shipping documents. Established clients may negotiate open-account terms on a case-by-case basis.',
  },
  {
    q: 'What is your minimum order quantity (MOQ)?',
    a: 'Our standard MOQ is 25 metric tons per product grade. For certain specialty grades (duplex stainless, high-alloy sheets), the MOQ is 50 MT. We do accommodate smaller trial orders of 5–10 MT for new clients, subject to a handling surcharge.',
  },
  {
    q: 'How long does delivery take after order confirmation?',
    a: 'Ex-stock items ship within 5–7 business days. Made-to-order products (custom gauges, finishes, or lengths) have a lead time of 21–45 days depending on the mill schedule. Export shipments are typically 10–20 days sea freight depending on destination port.',
  },
  {
    q: 'Which steel grades do you stock?',
    a: 'We stock a comprehensive range including: Mild Steel (IS 2062, ASTM A36), Stainless Steel (SS 304, 304L, 316, 316L, 430), Cold Rolled (CR2, CR3, CR4 – JIS G3141), Hot Rolled (HR, HRC – ASTM A1018), TMT Bars (Fe-415, Fe-500, Fe-500D), and High-Tensile structural grades.',
  },
  {
    q: 'Do you handle the full export documentation process?',
    a: 'Yes. Our export team manages all documentation including commercial invoice, packing list, bill of lading, certificate of origin, mill test certificates (MTC), phytosanitary / fumigation certificates if required, and customs clearance support. We work with all major freight forwarders globally.',
  },
  {
    q: 'Can you do custom cutting, slitting, or shearing?',
    a: "Absolutely. We offer cut-to-length, slitting, shearing, plasma cutting, and laser profiling services at our processing facility. Tolerances as tight as \u00b10.1mm are achievable for precision orders. Just specify your dimensions and we'll quote accordingly.",
  },
  {
    q: 'What certifications do your products carry?',
    a: 'Our products are certified under ISO 9001:2015, BIS (Bureau of Indian Standards), ASTM, JIS, EN standards as applicable. All material is supplied with original mill test certificates (MTCs) traceable to the heat number. We can also arrange third-party inspection by SGS, Bureau Veritas, or TÜV.',
  },
  {
    q: 'Do you offer price hedging or fixed-price contracts?',
    a: 'Yes, we offer quarterly fixed-price supply contracts for clients with predictable consumption. These contracts lock in the price at time of signing with a periodic review clause. We also offer index-linked pricing tied to LME or domestic steel indices for large-volume buyers.',
  },
  {
    q: 'What is your return or rejection policy?',
    a: 'In the rare event of quality discrepancies, we conduct a joint inspection with the client and the third-party agency. If material is found non-conforming per the agreed specification, we replace the material at no additional cost or offer a full credit note. Claims must be raised within 30 days of receipt.',
  },
  {
    q: 'How do I get a quote?',
    a: "Email our sales team at sales@megabeamsteels.com with your product specification (grade, thickness, width, length), quantity (MT), delivery incoterm (FOB/CIF/DAP), and destination port. You'll receive a detailed quotation within 4–6 business hours during working days.",
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="py-20 md:py-28" style={{ backgroundColor: 'hsl(0 0% 7%)' }}>
      <div className="max-w-[900px] mx-auto px-6">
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
            <span className="text-xs text-muted uppercase tracking-[0.3em]">Frequently Asked Questions</span>
          </div>
          <h2
            className="text-4xl md:text-6xl text-text-primary"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            COMMON <span className="gold-text italic">QUESTIONS</span>
          </h2>
          <p className="text-sm text-muted mt-4 max-w-lg leading-relaxed">
            Everything you need to know about ordering, payment, and delivery from Mega Beam Steels.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <div
                className={`rounded-xl border transition-all ${
                  open === i ? 'border-accent-1 bg-surface-2' : 'border-stroke bg-surface hover:border-accent-1/50'
                }`}
              >
                <button
                  id={`faq-btn-${i}`}
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span
                    className={`text-sm font-medium leading-snug transition-colors ${
                      open === i ? 'text-text-primary' : 'text-muted'
                    }`}
                  >
                    <span className="gold-text mr-3 font-display text-lg" style={{ fontFamily: 'var(--font-display)' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {faq.q}
                  </span>
                  <span className={`shrink-0 transition-colors ${open === i ? 'text-accent-1' : 'text-muted'}`}>
                    {open === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      key="content"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-0">
                        <div className="w-full h-px bg-stroke mb-4" />
                        <p className="text-sm text-muted leading-relaxed">{faq.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-muted mb-4">Still have questions?</p>
          <a
            href="mailto:sales@megabeamsteels.com"
            className="inline-flex items-center gap-2 gold-gradient text-[#0a0a0a] font-semibold rounded-full px-8 py-3 text-sm hover:scale-105 transition-transform"
          >
            Contact Our Team
          </a>
        </motion.div>
      </div>
    </section>
  )
}
