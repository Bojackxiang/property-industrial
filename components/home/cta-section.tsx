import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { FadeUp } from "@/components/animations"

export function CTASection() {
  return (
    <section className="bg-primary py-24 lg:py-32">
      <div className="mx-auto max-w-[1320px] px-6 text-center">
        <FadeUp>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-primary-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">{"Let's Talk About Your Next Move"}</span>
          </h2>
        </FadeUp>
        <FadeUp delay={150}>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/70">
            Share your goals and receive a personalised property strategy
            tailored to your situation.
          </p>
        </FadeUp>
        <FadeUp delay={300}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground transition-all duration-200 hover:scale-[1.03] hover:shadow-lg"
            >
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm border border-primary-foreground/30 px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:border-primary-foreground/60 hover:bg-primary-foreground/10"
            >
              Book a Free Consultation
            </Link>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
