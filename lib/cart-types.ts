export interface Product {
  id: string
  name: string
  subtitle: string
  price: number
  purity: string
  weight: string
  description: string
  benefits: string[]
  tag: string
  tagColor: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export const PRODUCTS: Product[] = [
  {
    id: "bpc-157",
    name: "BPC-157",
    subtitle: "Body Protection Compound",
    price: 89,
    purity: "99.4%",
    weight: "5mg",
    description:
      "A stable gastric pentadecapeptide fragment studied for its regenerative properties across musculoskeletal, neurological and gastrointestinal tissue.",
    benefits: ["Tissue Repair", "Gut Health", "Anti-Inflammatory"],
    tag: "Best Seller",
    tagColor: "#f97316",
  },
  {
    id: "tb-500",
    name: "TB-500",
    subtitle: "Thymosin Beta-4 Fragment",
    price: 95,
    purity: "99.1%",
    weight: "5mg",
    description:
      "Synthetic analogue of the naturally occurring Thymosin Beta-4 protein, researched for its role in actin regulation and accelerated recovery.",
    benefits: ["Recovery", "Flexibility", "Wound Healing"],
    tag: "Top Rated",
    tagColor: "#3b82f6",
  },
  {
    id: "epithalon",
    name: "Epithalon",
    subtitle: "Tetrapeptide AEDG",
    price: 110,
    purity: "99.6%",
    weight: "10mg",
    description:
      "A tetrapeptide derived from the pineal gland with research focused on telomere elongation, circadian rhythm regulation and longevity biomarkers.",
    benefits: ["Longevity", "Sleep Quality", "Telomere Support"],
    tag: "Premium",
    tagColor: "#8b5cf6",
  },
  {
    id: "cjc-1295",
    name: "CJC-1295",
    subtitle: "Growth Hormone Releasing Hormone",
    price: 85,
    purity: "99.3%",
    weight: "2mg",
    description:
      "A modified GHRH analogue engineered for extended half-life, studied for sustained elevation of growth hormone and IGF-1 secretion.",
    benefits: ["GH Pulse", "Body Composition", "Recovery"],
    tag: "Research Grade",
    tagColor: "#10b981",
  },
]
