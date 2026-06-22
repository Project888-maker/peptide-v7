"use client"

import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react"
import type { CartItem } from "@/lib/cart-types"
import { useEffect } from "react"

interface CartSidebarProps {
  isOpen: boolean
  items: CartItem[]
  onClose: () => void
  onIncrement: (id: string) => void
  onDecrement: (id: string) => void
  onRemove: (id: string) => void
}

export function CartSidebar({
  isOpen,
  items,
  onClose,
  onIncrement,
  onDecrement,
  onRemove,
}: CartSidebarProps) {
  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [isOpen])

  const subtotal = items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  )
  const shipping = subtotal >= 150 ? 0 : 7.99
  const total = subtotal + shipping

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md z-50 bg-[#0f0f0f] border-l border-[#222222] flex flex-col transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Shopping cart"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#1e1e1e]">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-[#f97316]" />
            <h2 className="font-semibold text-[#f5f0eb] text-lg">Your Cart</h2>
            {items.length > 0 && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#f97316]/15 text-[#f97316] border border-[#f97316]/25">
                {items.reduce((a, i) => a + i.quantity, 0)} items
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-[#666666] hover:text-[#f5f0eb] transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items list */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <ShoppingBag className="w-12 h-12 text-[#333333]" />
              <p className="text-[#555555] text-sm">Your cart is empty.</p>
              <button
                onClick={onClose}
                className="text-[#f97316] text-sm hover:underline"
              >
                Continue shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.product.id}
                className="flex gap-4 p-4 rounded-sm bg-[#151515] border border-[#1e1e1e] hover:border-[#2a2a2a] transition-colors"
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-sm flex items-center justify-center shrink-0 border"
                  style={{
                    background: `${item.product.tagColor}0e`,
                    borderColor: `${item.product.tagColor}25`,
                  }}
                >
                  <span
                    className="text-xs font-bold"
                    style={{ color: item.product.tagColor }}
                  >
                    {item.product.name.split("-")[0]}
                  </span>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[#f5f0eb] font-semibold text-sm">
                        {item.product.name}
                      </p>
                      <p className="text-[#555555] text-xs mt-0.5">
                        {item.product.weight} · {item.product.purity} pure
                      </p>
                    </div>
                    <button
                      onClick={() => onRemove(item.product.id)}
                      className="text-[#333333] hover:text-[#ef4444] transition-colors shrink-0 mt-0.5"
                      aria-label={`Remove ${item.product.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    {/* Qty controls */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onDecrement(item.product.id)}
                        className="w-6 h-6 rounded-sm border border-[#2a2a2a] text-[#888888] hover:border-[#f97316]/40 hover:text-[#f97316] flex items-center justify-center transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-[#f5f0eb] text-sm w-5 text-center font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onIncrement(item.product.id)}
                        className="w-6 h-6 rounded-sm border border-[#2a2a2a] text-[#888888] hover:border-[#f97316]/40 hover:text-[#f97316] flex items-center justify-center transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-[#f97316] font-bold text-sm">
                      £{(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary + Checkout */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#1e1e1e] space-y-4">
            {/* Shipping progress */}
            {subtotal < 150 && (
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-[#555555]">
                  <span>Add £{(150 - subtotal).toFixed(2)} for free shipping</span>
                  <span>{Math.round((subtotal / 150) * 100)}%</span>
                </div>
                <div className="h-1 bg-[#1a1a1a] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#f97316] rounded-full transition-all duration-500"
                    style={{ width: `${Math.min((subtotal / 150) * 100, 100)}%` }}
                  />
                </div>
              </div>
            )}
            {subtotal >= 150 && (
              <p className="text-xs text-[#10b981] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                Free shipping applied!
              </p>
            )}

            {/* Totals */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#666666]">
                <span>Subtotal</span>
                <span className="text-[#f5f0eb]">£{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#666666]">
                <span>Shipping</span>
                <span className={shipping === 0 ? "text-[#10b981]" : "text-[#f5f0eb]"}>
                  {shipping === 0 ? "Free" : `£${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between font-bold text-base pt-2 border-t border-[#1e1e1e]">
                <span className="text-[#f5f0eb]">Total</span>
                <span className="text-[#f97316]">£{total.toFixed(2)}</span>
              </div>
            </div>

            <button className="w-full py-3.5 bg-[#f97316] text-[#0a0a0a] font-bold text-sm rounded-sm hover:bg-[#ea6c0f] active:scale-[0.98] transition-all duration-200">
              Proceed to Checkout
            </button>
            <p className="text-center text-[#3a3a3a] text-xs">
              Secure checkout · SSL encrypted · For research use only
            </p>
          </div>
        )}
      </aside>
    </>
  )
}
