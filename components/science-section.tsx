"use client"

import { Microscope, Shield, FlaskConical, Award } from "lucide-react"

const PILLARS = [
  {
    icon: FlaskConical,
    color: "#f97316",
    title: "Solid-Phase Synthesis",
    body: "All peptides are produced via Fmoc solid-phase peptide synthesis (SPPS) with HPLC purification, ensuring structural fidelity at every sequence position.",
  },
  {
    icon: Microscope,
    color: "#3b82f6",
    title: "Mass Spectrometry Verified",
    body: "Each batch undergoes LC-MS/MS analysis at an ISO-accredited UK laboratory. Molecular weight confirmation and sequence integrity are standard, not optional.",
  },
  {
    icon: Shield,
    color: "#8b5cf6",
    title: "Sterility & Endotoxin Testing",
    body: "LAL endotoxin assays and USP sterility protocols are applied to all lyophilised vials prior to dispatch, ensuring the highest microbiological safety standards.",
  },
  {
    icon: Award,
    color: "#10b981",
    title: "Certificate of Analysis",
    body: "Every product is shipped with a full CoA report including HPLC chromatogram, MS data, purity percentage, and batch identification number.",
  },
]

export function ScienceSection() {
  return (
    <section id="science" className="py-24 px-6 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-[#f97316] text-xs tracking-widest uppercase font-medium mb-3">
            Our Process
          </p>
          <h2
            className="text-4xl sm:text-5xl font-bold text-[#f5f0eb] leading-tight mb-4"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            The Science Behind{" "}
            <span
              className="italic"
              style={{ color: "#f97316" }}
            >
              Every Vial
            </span>
          </h2>
          <p className="text-[#666666] leading-relaxed">
            We believe transparency is non-negotiable in research biochemistry.
            Our entire manufacturing and testing pipeline is documented and
            auditable.
          </p>
        </div>

        {/* Pillar grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {PILLARS.map(({ icon: Icon, color, title, body }) => (
            <div
              key={title}
              className="flex flex-col gap-4 p-6 bg-[#0f0f0f] border border-[#1e1e1e] rounded-sm hover:border-[#2a2a2a] transition-colors"
            >
              <div
                className="w-10 h-10 rounded-sm flex items-center justify-center"
                style={{ background: `${color}12`, border: `1px solid ${color}28` }}
              >
                <Icon className="w-5 h-5" style={{ color }} strokeWidth={1.5} />
              </div>
              <h3 className="font-semibold text-[#f5f0eb] leading-snug">{title}</h3>
              <p className="text-[#666666] text-sm leading-relaxed flex-1">{body}</p>
            </div>
          ))}
        </div>

        {/* Research citation block */}
        <div className="relative overflow-hidden rounded-sm border border-[#1e1e1e] bg-[#0d0d0d] p-8 sm:p-12">
          <div
            className="absolute top-0 right-0 w-64 h-64 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at top right, rgba(249,115,22,0.06), transparent 60%)",
            }}
            aria-hidden="true"
          />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-[#f97316] text-xs tracking-widest uppercase font-medium mb-4">
                Research Context
              </p>
              <h3
                className="text-2xl sm:text-3xl font-bold text-[#f5f0eb] leading-tight mb-4"
                style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
              >
                Backed by Peer-Reviewed Literature
              </h3>
              <p className="text-[#666666] leading-relaxed text-sm">
                The peptides we supply have been the subject of extensive pre-clinical and
                clinical investigation. BPC-157 alone has been studied in over 130 published
                papers, with research spanning tissue regeneration, neurological function,
                and systemic anti-inflammatory effects.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: "130+", desc: "BPC-157 Publications" },
                { num: "98", desc: "TB-500 Studies" },
                { num: "45", desc: "Epithalon Papers" },
                { num: "200+", desc: "CJC-1295 Citations" },
              ].map(({ num, desc }) => (
                <div
                  key={desc}
                  className="p-5 border border-[#1e1e1e] rounded-sm bg-[#111111] flex flex-col gap-1"
                >
                  <span
                    className="text-3xl font-bold"
                    style={{ color: "#f97316" }}
                  >
                    {num}
                  </span>
                  <span className="text-[#555555] text-xs">{desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
