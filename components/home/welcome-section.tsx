import Image from "next/image"
import { FadeUp } from "@/components/animations"

export function WelcomeSection() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Text */}
          <div>
            <FadeUp>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                About Us
              </p>
            </FadeUp>
            <FadeUp delay={100}>
              <h2 className="mt-4 font-serif text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl">
                <span className="text-balance">Welcome to Dotcom Capital Group</span>
              </h2>
            </FadeUp>
            <FadeUp delay={200}>
              <p className="mt-2 text-lg font-medium text-muted-foreground">
                Your Property Journey, Built with Confidence
              </p>
            </FadeUp>
            <FadeUp delay={300}>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                Property decisions are among the most significant financial commitments
                you will ever make. We believe every decision should be linked to your
                lifestyle, goals, and long-term financial growth.
              </p>
            </FadeUp>
            <FadeUp delay={400}>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                With deep Sydney expertise and a national investment perspective,
                Dotcom Capital Group provides the strategic clarity you need to buy,
                invest, or sell with confidence.
              </p>
            </FadeUp>
          </div>

          {/* Image */}
          <FadeUp delay={200}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
              <Image
                src="/images/welcome-property.jpg"
                alt="Modern luxury property interior showcasing premium design"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
