export type ArchitectureLayer = {
  label: string
  items: string[]
}

export type Project = {
  slug: string
  name: string
  summary: string
  role: string
  team?: string
  link: string
  /** ISO dates, used in the sitemap and structured data */
  published: string
  updated: string
  image: string
  imageAlt: string
  stack: string[]
  challenge: string
  approach: string
  outcome: string
  highlights: string[]
  architecture?: ArchitectureLayer[]
  architectureNote?: string
}

export const projects: Project[] = [
  {
    slug: "winmore",
    name: "Winmore",
    summary:
      "AI-native platform for freight buying and selling: pricing, tenders and RFPs for forwarders, brokers and carriers.",
    role: "Tech Lead",
    link: "https://winmore.io",
    published: "2026-12-16",
    updated: "2026-12-29",
    image: "/winmore-app.png",
    imageAlt: "Winmore tender management dashboard",
    stack: [
      "Node.js",
      "Express.js",
      "AWS Lambda",
      "SNS / SQS",
      "EKS",
      "PostgreSQL",
      "S3",
      "CloudWatch",
    ],
    challenge:
      "Freight pricing is high-stakes and messy: a single tender spans many lanes, carriers and currencies, and the work is full of manual handoffs. Winmore set out to bring pricing, contracts and execution onto one platform, which needed a backend that could handle data-heavy processing reliably and stay maintainable as the product grew.",
    approach:
      "I architected a microservices platform: Express.js APIs for the core domains (users, spaces, records) running on EKS, with long-running processing pushed to AWS Lambda through SNS and SQS. I now lead development of RateAI, a pricing feature for bid management.",
    outcome:
      "Three years in, forwarders, brokers and carriers use Winmore to run freight buying and selling end to end, from pricing to tenders. I'm currently re-architecting currency handling to support complex international pricing.",
    highlights: [
      "Microservices split by domain: users, spaces, records",
      "Event-driven background processing on Lambda",
      "Leading RateAI, a pricing feature for bid management",
      "Re-architecting multi-currency pricing",
    ],
    architecture: [
      { label: "Clients", items: ["Web app"] },
      {
        label: "API services · EKS",
        items: ["Users", "Spaces", "Records"],
      },
      { label: "Messaging", items: ["SNS", "SQS"] },
      { label: "Workers", items: ["Lambda: long-running jobs"] },
      { label: "Storage", items: ["PostgreSQL", "S3"] },
    ],
    architectureNote:
      "Simplified view. Observability through CloudWatch across all layers.",
  },
  {
    slug: "whipflip",
    name: "WhipFlip",
    summary:
      "Sell your car in three steps: instant offer, photo check, paid on the spot.",
    role: "Architect & full-stack engineer",
    team: "2 engineers",
    link: "https://whipflip.com",
    published: "2026-12-16",
    updated: "2026-12-29",
    image: "/whipflip-com.png",
    imageAlt: "WhipFlip vehicle valuation landing page",
    stack: [
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "AI integration",
      "Custom camera API",
      "AWS",
    ],
    challenge:
      "WhipFlip wanted selling a car to take three steps: enter the vehicle's details for an instant offer, confirm its condition with a few photos, and get paid when the car is collected. That meant a smooth consumer flow, solid APIs, and an AI valuation engine wired into both.",
    approach:
      "As one of two engineers, I built the platform from scratch on Next.js: the customer-facing flows, the full backend, and the integration with the AI valuation and damage-assessment engine.",
    outcome:
      "A complete platform behind WhipFlip's three-step flow: instant offers from basic vehicle details, an in-browser photo tool feeding AI damage assessment, and transparent final quotes. The Next.js architecture also brought significant performance gains.",
    highlights: [
      "Built from zero with a two-person team",
      "AI damage assessment from customer photos",
      "In-browser photo tool for condition checks",
      "Instant offers from year, make, model and trim",
    ],
  },
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}
