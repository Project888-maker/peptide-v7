import { FlaskConical } from "lucide-react"

const LINKS = {
  Products: ["BPC-157", "TB-500", "Epithalon", "CJC-1295", "GHRP-6", "Ipamorelin"],
  Research: ["Science Overview", "CoA Database", "Dosing Guides", "Blog"],
  Company: ["About Us", "Contact", "Careers", "Press"],
  Legal: ["Terms of Service", "Privacy Policy", "Refund Policy", "Compliance"],
}

export function Footer() {
  return (
    <footer className="border-t border-[#1a1a1a] bg-[#070707]">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-sm bg-[#f97316] flex items-center justify-center">
                <FlaskConical className="w-4 h-4 text-[#0a0a0a]" strokeWidth={2.5} />
              </div>
              <span className="font-semibold text-[#f5f0eb]">
                Peptide<span className="text-[#f97316]">Protocol</span>
              </span>
            </div>
            <p className="text-[#555555] text-sm leading-relaxed max-w-xs">
              Premium pharmaceutical-grade research peptides, independently
              verified for purity. Serving the UK research community since 2018.
            </p>
            {/* Newsletter */}
            <div className="mt-2">
              <p className="text-[#f5f0eb] text-xs font-medium mb-3 tracking-wider uppercase">
                Research Updates
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 bg-[#111111] border border-[#222222] rounded-sm px-3 py-2 text-[#f5f0eb] text-sm placeholder:text-[#3a3a3a] focus:outline-none focus:border-[#f97316]/50 transition-colors"
                  aria-label="Email for newsletter"
                />
                <button className="px-4 py-2 bg-[#f97316] text-[#0a0a0a] font-semibold text-sm rounded-sm hover:bg-[#ea6c0f] transition-colors shrink-0">
                  Join
                </button>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([heading, links]) => (
            <div key={heading} className="flex flex-col gap-4">
              <h4 className="text-[#f5f0eb] text-xs font-semibold tracking-widest uppercase">
                {heading}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[#555555] text-sm hover:text-[#f97316] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Trust bar */}
      <div className="border-t border-[#141414] py-5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-6 text-xs text-[#3a3a3a]">
            {[
              "SSL Encrypted",
              "ISO Lab Certified",
              "UK Registered Business",
              "GDPR Compliant",
            ].map((badge) => (
              <span key={badge} className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-[#f97316]/50" />
                {badge}
              </span>
            ))}
          </div>
          <p className="text-[#2a2a2a] text-xs text-center sm:text-right">
            &copy; {new Date().getFullYear()} PeptideProtocol Ltd. For research use only. Not for human consumption.
          </p>
        </div>
      </div>
    </footer>
  )
}
