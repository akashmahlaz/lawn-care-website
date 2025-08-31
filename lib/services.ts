export type Service = {
  slug: string
  title: string
  description: string
  benefit: string
  cardImage: string
  heroImage: string
  longDescription: string
  features: string[]
  faqs?: { q: string; a: string }[]
}

export const services: Service[] = [
  {
    slug: "lawn-mowing",
    title: "Lawn Mowing",
    description: "Regular or one-off mowing with edging and tidy blow-down.",
    benefit: "Save time and maintain a pristine, healthy lawn.",
    cardImage: "/lawn-mowing-stripes.png",
    heroImage: "/lawn-mowing-stripes-wide.png",
    longDescription:
      "Consistent, reliable lawn mowing tailored to your grass type and season. We include careful edging and a tidy blow-down so your property looks great every visit.",
    features: ["Regular and one-off service", "Edging and tidy blow-down included", "Seasonal height adjustments"],
    faqs: [
      { q: "How often should I mow?", a: "Weekly in peak growth, otherwise every 2–3 weeks depending on season." },
      { q: "Do you remove clippings?", a: "Yes, we can mulch or remove clippings based on your preference." },
    ],
  },
  {
    slug: "garden-maintenance",
    title: "Garden Maintenance",
    description: "Weeding, mulching, pruning, planting, and seasonal care.",
    benefit: "Healthy gardens that flourish year-round.",
    cardImage: "/garden-maintenance-tidy-beds.png",
    heroImage: "/garden-clean-up-wide.png",
    longDescription:
      "Keep beds weed-free and thriving. We handle mulching, pruning, planting, and seasonal tidy-ups to protect soil health and promote strong growth.",
    features: ["Weeding and mulching", "Pruning and planting", "Seasonal tidy-ups"],
  },
  {
    slug: "hedge-trimming",
    title: "Hedge Trimming",
    description: "Shaping, pruning, and ongoing plant health checks.",
    benefit: "Crisp lines and healthier hedges and shrubs.",
    cardImage: "/hedge-trimming.png",
    heroImage: "/hedge-trimming-wide.png",
    longDescription:
      "Sharp, consistent hedge lines with careful pruning techniques that encourage healthy, even growth across seasons.",
    features: ["Formal shaping", "Health-focused pruning", "Green waste removal"],
  },
  {
    slug: "landscaping",
    title: "Landscaping",
    description: "Turfing, edging, small features, and pathway installs.",
    benefit: "Boost kerb appeal with thoughtful design upgrades.",
    cardImage: "/small-garden-landscaping-features.png",
    heroImage: "/lush-residential-landscaping.png",
    longDescription:
      "Small landscaping upgrades that make a big difference—new turf, edging, features, and paths designed to suit your space and budget.",
    features: ["New turf and repairs", "Edging and borders", "Small features and pathways"],
  },
  {
    slug: "gutter-cleaning",
    title: "Gutter Cleaning",
    description: "Safe, efficient clearing and responsible waste removal.",
    benefit: "Prevent blockages and avoid costly damage.",
    cardImage: "/gutter-cleaning.png",
    heroImage: "/gutter-cleaning.png",
    longDescription:
      "Prevent water damage with safe, efficient gutter clearing. We remove debris and ensure downpipes flow correctly.",
    features: ["Full gutter and downpipe check", "Safe, efficient clearing", "Green waste disposal"],
  },
  {
    slug: "rubbish-removal",
    title: "Rubbish Removal",
    description: "Reliable, scheduled maintenance for business properties.",
    benefit: "Professional presentation, week in and week out.",
    cardImage: "/commercial-lawn-care.png",
    heroImage: "/commercial-lawn-care.png",
    longDescription:
      "Flexible rubbish and green waste removal services for homes and businesses, including scheduled pickups.",
    features: ["One-off or scheduled pickups", "Green waste and hard fill", "Responsible disposal"],
  },
]

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug)
}
