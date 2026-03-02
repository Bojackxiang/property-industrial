import { Target, Map, Filter, Cog } from "lucide-react"
import { FadeUp, StaggerChildren } from "@/components/animations"

const steps = [
  {
    number: "01",
    title: "Goal & Finance Assessment",
    description: "We begin by understanding your financial position, risk profile, and long-term wealth objectives.",
    icon: Target,
  },
  {
    number: "02",
    title: "Strategic Market Allocation",
    description: "Identify high-potential markets across Australia aligned with your investment criteria.",
    icon: Map,
  },
  {
    number: "03",
    title: "Opportunity Filtering",
    description: "Rigorous analysis to shortlist properties that meet strict performance and growth benchmarks.",
    icon: Filter,
  },
  {
    number: "04",
    title: "Coordinated Execution",
    description: "Seamless acquisition support from negotiation through to settlement and beyond.",
    icon: Cog,
  },
]

export function InvestmentOverview() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-[1320px] px-6">
        <FadeUp>
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              Investment Services
            </p>
            <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              <span className="text-balance">Sydney Expertise Meets Nationwide Vision</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Our structured investment process ensures every decision is backed by
              data, strategy, and deep market knowledge.
            </p>
          </div>
        </FadeUp>

        <StaggerChildren
          className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4"
          staggerMs={120}
        >
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative flex flex-col rounded-sm border border-border bg-card p-8 transition-all duration-300 hover:shadow-md"
            >
              <span className="font-serif text-3xl font-bold text-accent/20">
                {step.number}
              </span>
              <div className="mt-4 flex h-10 w-10 items-center justify-center rounded-sm bg-accent/10">
                <step.icon className="h-5 w-5 text-accent" />
              </div>
              <h3 className="mt-4 text-base font-bold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </StaggerChildren>
      </div>
    </section>
  )
}
