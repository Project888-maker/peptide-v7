"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { ProductsSection } from "@/components/products-section"
import { CartSidebar } from "@/components/cart-sidebar"
import { ScienceSection } from "@/components/science-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { FAQSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"
import type { CartItem, Product } from "@/lib/cart-types"

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)

  function addToCart(product: Product) {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id)
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        )
      }
      return [...prev, { product, quantity: 1 }]
    })
    setCartOpen(true)
  }

  function increment(id: string) {
    setCartItems((prev) =>
      prev.map((i) =>
        i.product.id === id ? { ...i, quantity: i.quantity + 1 } : i
      )
    )
  }

  function decrement(id: string) {
    setCartItems((prev) =>
      prev
        .map((i) =>
          i.product.id === id ? { ...i, quantity: i.quantity - 1 } : i
        )
        .filter((i) => i.quantity > 0)
    )
  }

  function remove(id: string) {
    setCartItems((prev) => prev.filter((i) => i.product.id !== id))
  }

  const cartCount = cartItems.reduce((a, i) => a + i.quantity, 0)

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-[#f5f0eb]">
      <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />

      <CartSidebar
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onIncrement={increment}
        onDecrement={decrement}
        onRemove={remove}
      />

      <Hero />
      <ProductsSection onAddToCart={addToCart} />
      <ScienceSection />
      <TestimonialsSection />
      <FAQSection />
      <Footer />
    </main>
  )
}
