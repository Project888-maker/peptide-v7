"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"

const FAQS = [
  {
    q: "Are your peptides legal to purchase in the UK?",
    a: "Yes. Peptides are legally sold in the UK for research purposes. They are not licensed medicines and are intended solely for in-vitro or laboratory research applications. It is illegal to administer them to humans or animals without appropriate licences.",
  },
  {
    q: "How do I verify the purity of my order?",
    a: "Every batch is accompanied by a Certificate of Analysis (CoA) produced by an accredited third-party UK laboratory. The CoA includes HPLC chromatogram, mass spectrometry data, purity percentage, and unique batch ID. You can request a digital CoA via our support email before or after purchase.",
  },
  {
    q: "How should peptides be stored?",
    a: "Lyophilised (freeze-dried) peptides should be stored at -20°C in their original sealed vials, away from light and moisture. Once reconstituted with bacteriostatic water, they should be refrigerated at 2–8°C and used within 28 days. Do not freeze reconstituted solutions.",
  },
  {
    q: "What is your shipping policy?",
    a: "We dispatch all UK orders within 24 hours of confirmed payment (Monday–Friday). Standard tracked delivery (2–3 days) is £7.99. Free tracked shipping is applied automatically on orders over £150. All orders ship in discreet, temperature-controlled packaging.",
  },
  {
    q: "Can I return a product?",
    a: "Due to the nature of biochemical research compounds, we cannot accept returns once a vial's seal has been broken. Unopened, sealed products may be returned within 14 days of receipt. Damaged or incorrect items will be replaced free of charge — please contact us within 48 hours of delivery.",
  },
  {
    q: "Do you offer bulk pricing for research institutions?",
    a: "Yes. We offer tiered wholesale pricing for registered research institutions, universities, and clinical practices. Contact our team with your institution details and research brief, and we will provide a tailored quotation with full documentation support.",
  },
  {
    q: "What reconstitution solution should I use?",
    a: "We recommend bacteriostatic water (0.9% benzyl alcohol in sterile water) for reconstitution, as it extends the usable life of the peptide solution. Sterile water for injection can also be used but requires more rapid utilisation. Acetic acid (0.1–1%) may be required for some peptides — always consult the product's CoA.",
  },
]

interface FAQItemProps {
  q: string
  a: string
  isOpen: boolean
  onToggle: () => void
}

function FAQItem({ q, a, isOpen, onToggle }: FAQItemProps) {
  return (
    <div className="border-b border-[#1a1a1a] last:border-0">
      <button
        className="flex items-center justify-between w-full py-5 text-left gap-4 group"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span
          className={`font-medium text-sm transition-colors ${
            isOpen ? "text-[#f97316]" : "text-[#c8c0b8] group-hover:text-[#f5f0eb]"
          }`}
        >
          {q}
        </span>
        <span
          className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center border transition-all ${
            isOpen
              ? "border-[#f97316]/40 bg-[#f97316]/10 text-[#f97316]"
              : "border-[#2a2a2a] text-[#555555] group-hover:border-[#f97316]/30"
          }`}
        >
          {isOpen ? <Minus className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
        </span>
      </button>
      {isOpen && (
        <div className="pb-5 pr-10">
          <p className="text-[#666666] text-sm leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  )
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-24 px-6 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: sticky header */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-[#f97316] text-xs tracking-widest uppercase font-medium mb-3">
              FAQ
            </p>
            <h2
              className="text-4xl sm:text-5xl font-bold text-[#f5f0eb] leading-tight mb-6"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              Common{" "}
              <span className="italic" style={{ color: "#f97316" }}>
                Questions
              </span>
            </h2>
            <p className="text-[#555555] leading-relaxed text-sm mb-8">
              Answers to the most frequently asked questions about our products,
              shipping, storage, and legal compliance.
            </p>
            <a
              href="mailto:support@peptideprotocol.co.uk"
              className="inline-flex items-center gap-2 text-sm text-[#f97316] hover:text-[#ea6c0f] transition-colors"
            >
              Still have questions? Contact us
              <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Right: accordion */}
          <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-sm px-6">
            {FAQS.map((faq, i) => (
              <FAQItem
                key={faq.q}
                q={faq.q}
                a={faq.a}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
