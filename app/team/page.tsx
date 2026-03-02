import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { FadeUp, StaggerChildren } from "@/components/animations"
import { TeamCard } from "@/components/team-card"

export const metadata: Metadata = {
  title: "Team | Dotcom Capital Group",
  description:
    "Meet the Dotcom Capital Group team — experienced property advisors dedicated to delivering strategic guidance across Sydney and Australia.",
}

const team = [
  {
    name: "Tim Lam",
    role: "Managing Director",
    photo: "/images/team-1.jpg",
    expertise:
      "Property investment strategy, portfolio construction, and buyer advisory across Sydney and national markets.",
    details:
      "Tim founded Dotcom Capital Group with a vision to deliver genuinely independent property advice. With a background in finance and property, he leads the firm's strategic direction and client advisory services.",
  },
  {
    name: "Sarah Mitchell",
    role: "Senior Property Strategist",
    photo: "/images/team-2.jpg",
    expertise:
      "Residential market analysis, first home buyer guidance, and auction strategy.",
    details:
      "Sarah brings deep expertise in Sydney's residential market, helping buyers navigate competitive conditions with confidence. She specialises in tailored search strategies and negotiation.",
  },
  {
    name: "James Crawford",
    role: "Investment Analyst",
    photo: "/images/team-3.jpg",
    expertise:
      "Multi-state investment analysis, risk assessment, and portfolio performance tracking.",
    details:
      "James leads market research across Australia, identifying high-growth opportunities that align with client investment frameworks. His analytical approach ensures every recommendation is data-backed.",
  },
]

export default function TeamPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Our Team
          </p>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl font-bold leading-tight tracking-tight text-primary-foreground md:text-5xl">
            <span className="text-balance">The People Behind Your Strategy</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/70">
            A dedicated team of property professionals committed to delivering
            strategic clarity and exceptional client outcomes.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6">
          <FadeUp>
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                Meet the Team
              </p>
              <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                <span className="text-balance">Experienced. Independent. Client-Focused.</span>
              </h2>
            </div>
          </FadeUp>

          <StaggerChildren
            className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
            staggerMs={150}
          >
            {team.map((member) => (
              <TeamCard key={member.name} {...member} />
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6 text-center">
          <FadeUp>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-primary-foreground md:text-4xl">
              <span className="text-balance">Work With Our Team</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/70">
              Book a free consultation and let our team guide your next property decision.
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
