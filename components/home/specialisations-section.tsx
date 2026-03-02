import Link from "next/link"
import { Home, TrendingUp, Megaphone, ArrowRight } from "lucide-react"
import { FadeUp, StaggerChildren } from "@/components/animations"

const specialisations = [
  {
    title: "For Home Buyers",
    icon: Home,
    features: [
      "Strategy-led property search",
      "Off-market opportunities",
      "Auction support",
      "First home guidance",
    ],
    href: "/services",
  },
  {
    title: "For Property Investors",
    icon: TrendingUp,
    features: [
      "Portfolio strategy",
      "Multi-state investment insights",
      "Budget-aligned plans",
      "Ongoing advisory support",
    ],
    href: "/investment-strategy",
  },
  {
    title: "For Sellers",
    icon: Megaphone,
    features: [
      "Premium marketing",
      "Strategic pricing",
      "Targeted exposure",
      "Negotiation expertise",
    ],
    href: "/services",
  },
]

export function SpecialisationsSection() {
  return (
    <section className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-[1320px] px-6">
        <FadeUp>
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              Our Specialisations
            </p>
            <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              <span className="text-balance">Tailored Guidance for Every Property Journey</span>
            </h2>
          </div>
        </FadeUp>

        <StaggerChildren
          className="mt-16 grid gap-8 md:grid-cols-3"
          staggerMs={150}
        >
          {specialisations.map((spec) => (
            <div
              key={spec.title}
              className="group flex flex-col rounded-sm border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-accent/10">
                <spec.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="mt-6 font-serif text-xl font-bold text-foreground">
                {spec.title}
              </h3>
              <ul className="mt-5 flex flex-col gap-3">
                {spec.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-muted-foreground"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Link
                  href={spec.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-all group-hover:gap-3"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </StaggerChildren>
      </div>
    </section>
  )
}
