"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ChevronDown } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-home.jpg"
          alt="Sydney harbour skyline at golden hour"
          fill
          className="object-cover transition-transform duration-[8s] ease-out"
          style={{ transform: loaded ? "scale(1.05)" : "scale(1)" }}
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-primary/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 py-32">
        <div className="max-w-2xl">
          <p
            className="text-xs font-semibold uppercase tracking-[0.25em] text-accent"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(16px)",
              transition: "opacity 0.6s ease-out 0.2s, transform 0.6s ease-out 0.2s",
            }}
          >
            Sydney Property & Investment Experts
          </p>
          <h1
            className="mt-6 font-serif text-4xl font-bold leading-tight tracking-tight text-primary-foreground md:text-5xl lg:text-6xl"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.7s ease-out 0.4s, transform 0.7s ease-out 0.4s",
            }}
          >
            <span className="text-balance">Smarter Property Decisions, Stronger Wealth Outcomes</span>
          </h1>
          <p
            className="mt-6 text-lg leading-relaxed text-primary-foreground/80"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.7s ease-out 0.6s, transform 0.7s ease-out 0.6s",
            }}
          >
            We help homeowners and investors make confident, data-driven property
            decisions in Sydney and across Australia.
          </p>
          <div
            className="mt-10 flex flex-wrap items-center gap-4"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.7s ease-out 0.8s, transform 0.7s ease-out 0.8s",
            }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground transition-all duration-200 hover:scale-[1.03] hover:shadow-lg"
            >
              Book a Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-sm border border-primary-foreground/30 px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:border-primary-foreground/60 hover:bg-primary-foreground/10"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-6 w-6 text-primary-foreground/50" />
      </div>
    </section>
  )
}
