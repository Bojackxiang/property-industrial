import { FadeUp } from "@/components/animations"
import { Shield, BarChart3, Users } from "lucide-react"

const stats = [
  { icon: Shield, label: "Independent Advisory", value: "100%" },
  { icon: BarChart3, label: "Data-Driven Strategy", value: "Proven" },
  { icon: Users, label: "Client-First Approach", value: "Always" },
]

export function AboutSnapshot() {
  return (
    <section className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeUp>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                Who We Are
              </p>
              <h2 className="mt-4 font-serif text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl">
                <span className="text-balance">A Sydney-Based Consultancy With National Reach</span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                Dotcom Capital Group is a Sydney-based real estate consultancy
                providing strategy-driven property guidance and end-to-end
                support. We combine local market expertise with a national
                investment perspective to deliver measurable outcomes for our
                clients.
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={200}>
            <div className="grid gap-6 sm:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center rounded-sm border border-border bg-card p-6 text-center"
                >
                  <stat.icon className="h-6 w-6 text-accent" />
                  <span className="mt-3 font-serif text-2xl font-bold text-foreground">
                    {stat.value}
                  </span>
                  <span className="mt-1 text-xs font-medium text-muted-foreground">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
