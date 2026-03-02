import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Target, Eye, Compass, Handshake } from "lucide-react"
import { FadeUp, StaggerChildren } from "@/components/animations"

export const metadata: Metadata = {
  title: "About | Dotcom Capital Group",
  description:
    "Learn about Dotcom Capital Group, a Sydney-based independent property advisory firm providing strategy-driven guidance for buyers, investors, and sellers.",
}

const values = [
  {
    icon: Target,
    title: "Strategy-Led Approach",
    description:
      "Every recommendation is backed by rigorous market data and aligned with your personal and financial goals.",
  },
  {
    icon: Eye,
    title: "Independent Perspective",
    description:
      "We are not tied to any agency or developer. Our advice is impartial, ensuring your interests always come first.",
  },
  {
    icon: Compass,
    title: "National Market Vision",
    description:
      "While rooted in Sydney, we monitor and analyse investment opportunities across all major Australian markets.",
  },
  {
    icon: Handshake,
    title: "Client-First Methodology",
    description:
      "We build long-term relationships grounded in trust, transparency, and measurable results.",
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[50vh] items-center overflow-hidden bg-primary">
        <div className="absolute inset-0">
          <Image
            src="/images/about-office.jpg"
            alt="Modern Sydney advisory office"
            fill
            className="object-cover opacity-30"
            priority
            sizes="100vw"
          />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            About Us
          </p>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl font-bold leading-tight tracking-tight text-primary-foreground md:text-5xl">
            <span className="text-balance">Built on Strategy. Driven by Expertise.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/70">
            Dotcom Capital Group is a Sydney-based independent property advisory
            firm that combines deep market knowledge with disciplined strategy.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <FadeUp>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                  Our Story
                </p>
                <h2 className="mt-4 font-serif text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl">
                  <span className="text-balance">Independent Advisory for the Modern Property Market</span>
                </h2>
                <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                  In a market saturated with transactional agents, Dotcom Capital
                  Group was founded to offer something different: genuine
                  strategic partnership. We believe property decisions should
                  never be rushed or reactive.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  Our team combines financial acumen with property expertise to
                  guide clients through every stage of their property journey,
                  from first home purchases to multi-state investment portfolios.
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={200}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                <Image
                  src="/images/about-office.jpg"
                  alt="Professional consultation at Dotcom Capital Group"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Mission & Approach */}
      <section className="bg-secondary py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6">
          <FadeUp>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                Mission & Approach
              </p>
              <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                <span className="text-balance">Structured Expertise for Confident Decisions</span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                Our mission is to empower every client with the clarity, confidence,
                and strategic foundation needed to make informed property decisions.
                We combine deep local insight with a national perspective, applying a
                methodical approach that has delivered results for home buyers,
                investors, and sellers alike.
              </p>
            </div>
          </FadeUp>

          <StaggerChildren
            className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4"
            staggerMs={120}
          >
            {values.map((value) => (
              <div
                key={value.title}
                className="flex flex-col rounded-sm border border-border bg-card p-8 transition-all duration-300 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-accent/10">
                  <value.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mt-5 text-base font-bold text-foreground">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* National Perspective */}
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="mx-auto max-w-3xl">
            <FadeUp>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                National Reach
              </p>
              <h2 className="mt-4 font-serif text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl">
                <span className="text-balance">Sydney Roots, Australia-Wide Vision</span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                While our foundation is in Sydney, our advisory scope spans the
                nation. We track and evaluate emerging opportunities in Queensland,
                Victoria, Western Australia, and the ACT, ensuring our clients
                benefit from the strongest growth corridors regardless of location.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                This national lens allows us to construct diversified, resilient
                portfolios that are not dependent on a single market cycle.
              </p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6 text-center">
          <FadeUp>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-primary-foreground md:text-4xl">
              <span className="text-balance">Ready to Work With a Trusted Advisor?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/70">
              Start a conversation about your property goals and discover how
              strategy-led advisory can transform your outcomes.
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
