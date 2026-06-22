"use client"

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-16">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(#f97316 1px, transparent 1px), linear-gradient(90deg, #f97316 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
        aria-hidden="true"
      />

      {/* Radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(249,115,22,0.08) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Horizontal rule accent */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto gap-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#f97316]/30 bg-[#f97316]/5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#f97316] animate-pulse" />
          <span className="text-[#f97316] text-xs font-medium tracking-widest uppercase">
            Pharmaceutical Grade · UK Lab Tested
          </span>
        </div>

        {/* Headline */}
        <h1
          className="font-serif text-balance leading-[1.1] tracking-tight"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          <span className="block text-5xl sm:text-7xl lg:text-8xl text-[#f5f0eb] font-bold">
            Precision
          </span>
          <span
            className="block text-5xl sm:text-7xl lg:text-8xl font-bold italic"
            style={{
              color: "#f97316",
              textShadow: "0 0 60px rgba(249,115,22,0.35)",
            }}
          >
            Peptide
          </span>
          <span className="block text-5xl sm:text-7xl lg:text-8xl text-[#f5f0eb] font-bold">
            Science
          </span>
        </h1>

        {/* Subheading */}
        <p className="max-w-xl text-[#888888] text-lg leading-relaxed">
          Rigorously synthesised research peptides, independently verified for
          purity and potency. Trusted by clinicians and researchers across the UK.
        </p>

        {/* CTA row */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <a
            href="#products"
            className="px-8 py-3.5 bg-[#f97316] text-[#0a0a0a] font-semibold text-sm tracking-wide rounded-sm hover:bg-[#ea6c0f] transition-colors duration-200"
          >
            Shop Peptides
          </a>
          <a
            href="#science"
            className="px-8 py-3.5 border border-[#333333] text-[#f5f0eb] font-medium text-sm rounded-sm hover:border-[#f97316]/60 hover:text-[#f97316] transition-all duration-200"
          >
            Read the Science
          </a>
        </div>

        {/* Trust stats */}
        <div className="mt-8 grid grid-cols-3 gap-8 sm:gap-16 pt-8 border-t border-[#222222]">
          {[
            { value: "99.8%", label: "Avg. Purity" },
            { value: "12,000+", label: "Orders Shipped" },
            { value: "COA", label: "Every Batch" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              <span
                className="text-2xl sm:text-3xl font-bold"
                style={{ color: "#f97316" }}
              >
                {stat.value}
              </span>
              <span className="text-[#666666] text-xs tracking-widest uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-[#888888] text-xs tracking-widest uppercase">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-[#f97316] to-transparent" />
      </div>
    </section>
  )
}
