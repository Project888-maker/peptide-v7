"use client"

import { Star } from "lucide-react"

const TESTIMONIALS = [
  {
    name: "Dr. Marcus Webb",
    role: "Sports Medicine Physician, London",
    initials: "MW",
    color: "#f97316",
    rating: 5,
    text: "The purity certificates are exactly what I need for my research records. BPC-157 from PeptideProtocol has become my go-to source — consistent quality, every batch.",
  },
  {
    name: "Alexis Turner",
    role: "Competitive Powerlifter, UK",
    initials: "AT",
    color: "#3b82f6",
    rating: 5,
    text: "TB-500 quality is unmatched. I've ordered from several UK suppliers and the difference in peptide integrity is immediately apparent in the LC-MS data they provide.",
  },
  {
    name: "Prof. Sienna Hartley",
    role: "Biochemistry Researcher, Edinburgh",
    initials: "SH",
    color: "#8b5cf6",
    rating: 5,
    text: "Epithalon sourced here. The CoA documentation is extremely thorough — exactly what you'd expect from a serious biochemistry supplier, not a grey-market vendor.",
  },
  {
    name: "James Caldwell",
    role: "Biohacker & Longevity Researcher",
    initials: "JC",
    color: "#10b981",
    rating: 5,
    text: "I've been stacking CJC-1295 and Epithalon for six months. Ordering is seamless, packaging is discreet, and the peptides arrive cold and pristine every single time.",
  },
  {
    name: "Dr. Priya Nair",
    role: "Integrative Medicine, Manchester",
    initials: "PN",
    color: "#f59e0b",
    rating: 5,
    text: "Professional-grade supply chain with real lab verification. I recommend PeptideProtocol to fellow clinicians who require research-quality peptides in the UK.",
  },
  {
    name: "Tobias Reinhardt",
    role: "Physical Therapist & Researcher",
    initials: "TR",
    color: "#ef4444",
    rating: 5,
    text: "Quick dispatch, stellar purity numbers, and customer service that actually understands the science. BPC-157 here consistently hits 99%+ on my independent tests.",
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-3.5 h-3.5 fill-[#f97316] text-[#f97316]" />
      ))}
    </div>
  )
}

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#f97316] text-xs tracking-widest uppercase font-medium mb-3">
            Verified Reviews
          </p>
          <h2
            className="text-4xl sm:text-5xl font-bold text-[#f5f0eb] mb-4"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Trusted by Researchers
          </h2>
          <p className="text-[#666666] text-sm max-w-lg mx-auto">
            From sports medicine clinicians to longevity researchers — see what
            scientists and practitioners say about PeptideProtocol.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="flex flex-col gap-5 p-6 bg-[#0f0f0f] border border-[#1e1e1e] rounded-sm hover:border-[#2a2a2a] transition-colors"
            >
              <Stars count={t.rating} />
              <blockquote className="text-[#888888] text-sm leading-relaxed flex-1">
                &ldquo;{t.text}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3 pt-4 border-t border-[#1a1a1a]">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                  style={{ background: `${t.color}15`, color: t.color, border: `1px solid ${t.color}30` }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-[#f5f0eb] text-sm font-semibold">{t.name}</p>
                  <p className="text-[#444444] text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Aggregate score */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
          <div className="flex flex-col items-center gap-1">
            <span className="text-5xl font-bold text-[#f97316]">4.9</span>
            <Stars count={5} />
            <span className="text-[#555555] text-xs mt-1">Average Rating</span>
          </div>
          <div className="hidden sm:block w-px h-16 bg-[#1e1e1e]" />
          <div className="flex flex-col items-center gap-1">
            <span className="text-5xl font-bold text-[#f5f0eb]">1,240</span>
            <span className="text-[#555555] text-xs mt-1">Verified Reviews</span>
          </div>
          <div className="hidden sm:block w-px h-16 bg-[#1e1e1e]" />
          <div className="flex flex-col items-center gap-1">
            <span className="text-5xl font-bold text-[#f5f0eb]">98%</span>
            <span className="text-[#555555] text-xs mt-1">Would Recommend</span>
          </div>
        </div>
      </div>
    </section>
  )
}
