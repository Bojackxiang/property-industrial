import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  Target,
  Map,
  ShieldCheck,
  Layers,
  TrendingUp,
} from "lucide-react"
import { FadeUp, StaggerChildren } from "@/components/animations"

export const metadata: Metadata = {
  title: "Investment Strategy | Dotcom Capital Group",
  description:
    "Discover our structured investment methodology — a disciplined, data-driven approach to building long-term property wealth across Australian markets.",
}

const processSteps = [
  {
    number: "01",
    icon: Target,
    title: "Goals & Finance Clarity",
    description:
      "We map your financial position, risk tolerance, and wealth targets to establish a clear investment framework.",
  },
  {
    number: "02",
    icon: Map,
    title: "Market Allocation",
    description:
      "Identify the strongest-performing markets aligned with your strategy using data, demographics, and infrastructure trends.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Risk Filtering",
    description:
      "Apply rigorous filters to eliminate underperforming assets and focus only on opportunities meeting our benchmarks.",
  },
  {
    number: "04",
    icon: Layers,
    title: "Unified Management",
    description:
      "Coordinate the entire acquisition process and integrate each property into your broader portfolio strategy.",
  },
]

const markets = [
  {
    state: "NSW",
    name: "New South Wales",
    highlight: "Sydney metro, growth corridors, and coastal markets",
  },
  {
    state: "QLD",
    name: "Queensland",
    highlight: "Brisbane, Gold Coast, and South East QLD growth hubs",
  },
  {
    state: "VIC",
    name: "Victoria",
    highlight: "Melbourne metro and regional Victorian opportunity zones",
  },
  {
    state: "WA",
    name: "Western Australia",
    highlight: "Perth recovery markets and resource-driven growth areas",
  },
  {
    state: "ACT",
    name: "Australian Capital Territory",
    highlight: "Canberra stable-yield and government-supported corridors",
  },
]

export default function InvestmentStrategyPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[50vh] items-center overflow-hidden bg-primary">
        <div className="absolute inset-0">
          <Image
            src="/images/investment-hero.jpg"
            alt="Aerial view of premium Sydney waterfront properties"
            fill
            className="object-cover opacity-30"
            priority
            sizes="100vw"
          />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Investment Strategy
          </p>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl font-bold leading-tight tracking-tight text-primary-foreground md:text-5xl">
            <span className="text-balance">A Disciplined Approach to Property Wealth</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/70">
            Long-term wealth creation through structured, data-driven property
            investment across Australia.
          </p>
        </div>
      </section>

      {/* Investment Philosophy */}
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <FadeUp>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                  Our Philosophy
                </p>
                <h2 className="mt-4 font-serif text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl">
                  <span className="text-balance">Strategy Over Speculation</span>
                </h2>
                <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                  We believe that successful property investment is not about
                  timing the market, but about applying a disciplined framework
                  that withstands market cycles. Our methodology prioritises
                  long-term capital growth, diversification, and risk-adjusted
                  returns.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  Every investment recommendation is supported by rigorous data
                  analysis, demographic research, and infrastructure planning
                  insights, never by speculation or market hype.
                </p>
              </div>
            </FadeUp>
            <FadeUp delay={200}>
              <div className="flex items-center justify-center rounded-sm border border-border bg-card p-12">
                <div className="text-center">
                  <TrendingUp className="mx-auto h-16 w-16 text-accent" />
                  <h3 className="mt-6 font-serif text-2xl font-bold text-foreground">
                    Long-Term Wealth Strategy
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    Disciplined approach focused on sustainable capital growth
                    and portfolio resilience across market cycles.
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Advisory Process */}
      <section className="bg-secondary py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6">
          <FadeUp>
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                Our Process
              </p>
              <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                <span className="text-balance">Structured Investment Advisory Process</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                A four-stage framework that transforms your investment goals
                into a clear, executable strategy.
              </p>
            </div>
          </FadeUp>

          <StaggerChildren
            className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4"
            staggerMs={140}
          >
            {processSteps.map((step) => (
              <div
                key={step.number}
                className="relative flex flex-col rounded-sm border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="font-serif text-4xl font-bold text-accent/20">
                  {step.number}
                </span>
                <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-sm bg-accent/10">
                  <step.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mt-5 text-base font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Markets Covered */}
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6">
          <FadeUp>
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                Markets Covered
              </p>
              <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                <span className="text-balance">Nationwide Investment Reach</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                We actively monitor and evaluate opportunities across all major
                Australian property markets.
              </p>
            </div>
          </FadeUp>

          <StaggerChildren
            className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            staggerMs={100}
          >
            {markets.map((market) => (
              <div
                key={market.state}
                className="flex items-start gap-5 rounded-sm border border-border bg-card p-6 transition-all duration-300 hover:shadow-md"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm bg-accent/10">
                  <span className="font-serif text-lg font-bold text-accent">
                    {market.state}
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground">
                    {market.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {market.highlight}
                  </p>
                </div>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6 text-center">
          <FadeUp>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-primary-foreground md:text-4xl">
              <span className="text-balance">Ready to Build Your Property Portfolio?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/70">
              Start with a free consultation and discover how our structured
              approach can accelerate your wealth objectives.
            </p>
            <div className="mt-10">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-sm bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground transition-all duration-200 hover:scale-[1.03] hover:shadow-lg"
              >
                Book a Free Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  )
}
