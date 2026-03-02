import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  Search,
  BarChart3,
  Gavel,
  Shield,
  PieChart,
  MapPin,
  AlertTriangle,
  Briefcase,
  Megaphone,
  DollarSign,
  Users,
  MessageSquare,
} from "lucide-react"
import { FadeUp } from "@/components/animations"

export const metadata: Metadata = {
  title: "Services | Dotcom Capital Group",
  description:
    "Explore Dotcom Capital Group's property advisory services for buyers, investors, and sellers across Sydney and Australia.",
}

const buyingServices = [
  {
    icon: Search,
    title: "Property Search Strategy",
    description:
      "A tailored search plan built around your goals, timeline, and budget, covering on and off-market opportunities.",
  },
  {
    icon: BarChart3,
    title: "Market Evaluation",
    description:
      "Comprehensive due diligence including suburb analysis, growth projections, and comparable sales data.",
  },
  {
    icon: MessageSquare,
    title: "Negotiation Support",
    description:
      "Expert negotiation to secure the best possible terms, whether purchasing via private treaty or expressions of interest.",
  },
  {
    icon: Gavel,
    title: "Auction Representation",
    description:
      "Experienced auction bidding on your behalf, with pre-set strategies designed to protect your position.",
  },
]

const investmentServices = [
  {
    icon: PieChart,
    title: "Portfolio Planning",
    description:
      "Build a diversified property portfolio aligned with your risk profile and long-term wealth strategy.",
  },
  {
    icon: MapPin,
    title: "Market Selection",
    description:
      "Data-driven identification of high-growth markets across NSW, QLD, VIC, WA, and ACT.",
  },
  {
    icon: AlertTriangle,
    title: "Risk Assessment",
    description:
      "Thorough risk evaluation covering market cycles, tenant demand, infrastructure, and regulatory factors.",
  },
  {
    icon: Briefcase,
    title: "Acquisition Support",
    description:
      "End-to-end coordination from property identification through to settlement and portfolio integration.",
  },
]

const sellingServices = [
  {
    icon: Megaphone,
    title: "Marketing Strategy",
    description:
      "Premium positioning and marketing plans designed to attract qualified buyers and maximise exposure.",
  },
  {
    icon: DollarSign,
    title: "Pricing Advisory",
    description:
      "Strategic pricing based on current market conditions, comparable data, and buyer demand indicators.",
  },
  {
    icon: Users,
    title: "Buyer Targeting",
    description:
      "Focused outreach to the right buyer segments through targeted channels and professional networks.",
  },
  {
    icon: Shield,
    title: "Negotiation Management",
    description:
      "Skilled negotiation to protect your interests and achieve the strongest possible sale outcome.",
  },
]

interface ServiceBlockProps {
  label: string
  title: string
  whoFor: string
  whatDelivered: string
  value: string
  services: {
    icon: React.ElementType
    title: string
    description: string
  }[]
  reversed?: boolean
}

function ServiceBlock({
  label,
  title,
  whoFor,
  whatDelivered,
  value,
  services,
  reversed,
}: ServiceBlockProps) {
  return (
    <section className={reversed ? "bg-secondary" : "bg-background"}>
      <div className="mx-auto max-w-[1320px] px-6 py-24 lg:py-32">
        <div
          className={`grid items-start gap-12 lg:grid-cols-2 lg:gap-20 ${
            reversed ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          {/* Info */}
          <FadeUp>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                {label}
              </p>
              <h2 className="mt-4 font-serif text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl">
                <span className="text-balance">{title}</span>
              </h2>
              <div className="mt-8 flex flex-col gap-6">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Who it&apos;s for
                  </h4>
                  <p className="mt-2 text-base leading-relaxed text-foreground">
                    {whoFor}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    What we deliver
                  </h4>
                  <p className="mt-2 text-base leading-relaxed text-foreground">
                    {whatDelivered}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Value created
                  </h4>
                  <p className="mt-2 text-base leading-relaxed text-foreground">
                    {value}
                  </p>
                </div>
              </div>
              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-sm bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-all duration-200 hover:scale-[1.03] hover:shadow-md"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </FadeUp>

          {/* Service Cards */}
          <FadeUp delay={200}>
            <div className="grid gap-6 sm:grid-cols-2">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="flex flex-col rounded-sm border border-border bg-card p-6 transition-all duration-300 hover:shadow-md"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-accent/10">
                    <service.icon className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Our Services
          </p>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl font-bold leading-tight tracking-tight text-primary-foreground md:text-5xl">
            <span className="text-balance">Comprehensive Property Advisory</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/70">
            Whether you are buying your first home, building an investment
            portfolio, or selling a property, our structured advisory approach
            delivers clarity and results.
          </p>
        </div>
      </section>

      {/* Buying */}
      <ServiceBlock
        label="Buying Services"
        title="Strategic Property Acquisition"
        whoFor="Home buyers and owner-occupiers seeking a structured, data-informed approach to property purchase in Sydney."
        whatDelivered="End-to-end buyer representation including search strategy, market evaluation, shortlisting, negotiation, and auction bidding."
        value="Save time, reduce risk, and secure the right property at the best possible price with expert guidance."
        services={buyingServices}
      />

      {/* Investment */}
      <ServiceBlock
        label="Investment Advisory"
        title="Portfolio-Driven Investment Strategy"
        whoFor="Property investors looking to build or expand a high-performing portfolio across Australian markets."
        whatDelivered="Strategic portfolio planning, market selection, risk assessment, and coordinated acquisition support."
        value="Build diversified, growth-oriented portfolios that align with your risk profile and long-term financial goals."
        services={investmentServices}
        reversed
      />

      {/* Selling */}
      <ServiceBlock
        label="Selling Services"
        title="Premium Property Selling Advisory"
        whoFor="Property owners who want to maximise sale outcomes through strategic preparation and marketing."
        whatDelivered="Marketing strategy, competitive pricing, buyer targeting, and expert negotiation management."
        value="Achieve premium sale results with a methodical approach that attracts the right buyers and drives competitive outcomes."
        services={sellingServices}
      />

      {/* CTA */}
      <section className="bg-primary py-24 lg:py-32">
        <div className="mx-auto max-w-[1320px] px-6 text-center">
          <FadeUp>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-primary-foreground md:text-4xl">
              <span className="text-balance">Not Sure Which Service You Need?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/70">
              Book a free consultation and we will help you identify the right
              approach for your property goals.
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
