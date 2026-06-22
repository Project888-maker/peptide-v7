"use client"

import { ProductCard } from "./product-card"
import type { Product } from "@/lib/cart-types"
import { PRODUCTS } from "@/lib/cart-types"

interface ProductsSectionProps {
  onAddToCart: (product: Product) => void
}

export function ProductsSection({ onAddToCart }: ProductsSectionProps) {
  return (
    <section id="products" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[#f97316] text-xs tracking-widest uppercase font-medium mb-3">
              Research Peptides
            </p>
            <h2
              className="text-4xl sm:text-5xl font-bold text-[#f5f0eb] leading-tight"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              Our Collection
            </h2>
          </div>
          <p className="text-[#666666] text-sm max-w-xs leading-relaxed">
            Every vial undergoes third-party mass spectrometry analysis. Certificates
            of analysis available on request.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 py-6 border-t border-[#1a1a1a]">
          {[
            "Free UK shipping over £150",
            "Dispatched within 24 hours",
            "Discreet packaging guaranteed",
          ].map((note) => (
            <span key={note} className="flex items-center gap-2 text-[#555555] text-sm">
              <span className="w-1 h-1 rounded-full bg-[#f97316]" />
              {note}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
