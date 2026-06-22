"use client"

import { ShoppingCart, CheckCircle, FlaskConical } from "lucide-react"
import { useState } from "react"
import type { Product } from "@/lib/cart-types"

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [added, setAdded] = useState(false)

  function handleAdd() {
    onAddToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <article className="group relative flex flex-col bg-[#111111] border border-[#222222] rounded-sm overflow-hidden hover:border-[#f97316]/40 transition-all duration-300 hover:shadow-[0_0_40px_rgba(249,115,22,0.07)]">
      {/* Tag */}
      <div className="absolute top-4 left-4 z-10">
        <span
          className="text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full"
          style={{
            background: `${product.tagColor}18`,
            color: product.tagColor,
            border: `1px solid ${product.tagColor}40`,
          }}
        >
          {product.tag}
        </span>
      </div>

      {/* Visual header */}
      <div className="relative h-48 flex items-center justify-center bg-[#0d0d0d] overflow-hidden">
        {/* Subtle hex grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, #f97316 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
          aria-hidden="true"
        />
        {/* Glow behind icon */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          <div
            className="w-32 h-32 rounded-full"
            style={{
              background: `radial-gradient(circle, ${product.tagColor}14 0%, transparent 70%)`,
            }}
          />
        </div>
        {/* Flask icon */}
        <div
          className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center border"
          style={{
            background: `${product.tagColor}10`,
            borderColor: `${product.tagColor}30`,
          }}
        >
          <FlaskConical
            className="w-7 h-7"
            style={{ color: product.tagColor }}
            strokeWidth={1.5}
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6 gap-4">
        {/* Name */}
        <div>
          <h3 className="text-xl font-bold text-[#f5f0eb] tracking-tight">
            {product.name}
          </h3>
          <p className="text-xs text-[#666666] tracking-widest uppercase mt-0.5">
            {product.subtitle}
          </p>
        </div>

        {/* Specs row */}
        <div className="flex items-center gap-4 text-xs">
          <div className="flex flex-col gap-0.5">
            <span className="text-[#444444] uppercase tracking-wider">Purity</span>
            <span className="text-[#f97316] font-semibold">{product.purity}</span>
          </div>
          <div className="w-px h-8 bg-[#222222]" />
          <div className="flex flex-col gap-0.5">
            <span className="text-[#444444] uppercase tracking-wider">Weight</span>
            <span className="text-[#f5f0eb] font-semibold">{product.weight}</span>
          </div>
          <div className="w-px h-8 bg-[#222222]" />
          <div className="flex flex-col gap-0.5">
            <span className="text-[#444444] uppercase tracking-wider">COA</span>
            <span className="text-[#10b981] font-semibold">Verified</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-[#888888] text-sm leading-relaxed flex-1">
          {product.description}
        </p>

        {/* Benefits chips */}
        <div className="flex flex-wrap gap-2">
          {product.benefits.map((b) => (
            <span
              key={b}
              className="text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#1a1a1a] text-[#888888] border border-[#2a2a2a]"
            >
              {b}
            </span>
          ))}
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-[#1e1e1e]">
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-[#f5f0eb]">
              £{product.price}
            </span>
            <span className="text-[10px] text-[#444444] tracking-wider uppercase">
              Per vial · ex. VAT
            </span>
          </div>
          <button
            onClick={handleAdd}
            disabled={added}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-sm text-sm font-semibold transition-all duration-200 ${
              added
                ? "bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/40"
                : "bg-[#f97316] text-[#0a0a0a] hover:bg-[#ea6c0f] active:scale-95"
            }`}
            aria-label={`Add ${product.name} to cart`}
          >
            {added ? (
              <>
                <CheckCircle className="w-4 h-4" />
                Added
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
