import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Mail, MessageSquare, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Dotcom Capital Group. Speak with our Sydney property advisors about buying, selling, or investing in property across Australia.",
  alternates: {
    canonical: "https://property-industrial.vercel.app/contact",
  },
};

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary py-20 md:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-[1320px] px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              Get in Touch
            </p>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-tight tracking-tight text-primary-foreground md:text-5xl lg:text-6xl">
              Let's Discuss Your Property Goals
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-primary-foreground/80">
              Whether you're buying, selling, or investing, our team is here to
              provide expert guidance tailored to your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Contact Form */}
            <div className="order-2 lg:order-1">
              <ContactForm />
            </div>

            {/* Contact Information */}
            <div className="order-1 lg:order-2">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
                    Contact Information
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                    Reach out to us directly through any of the following
                    channels.
                  </p>
                </div>

                {/* Contact Cards */}
                <div className="space-y-4">
                  {/* Email */}
                  <div className="flex items-start gap-4 rounded-lg border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/10">
                      <Mail className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Email</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Send us an email anytime
                      </p>
                      <a
                        href="mailto:tim.lam@buildotcom.net"
                        className="mt-2 inline-block text-sm font-medium text-accent hover:underline"
                      >
                        tim.lam@buildotcom.net
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4 rounded-lg border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/10">
                      <Phone className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Phone</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Mon-Fri from 9am to 6pm
                      </p>
                      <a
                        href="tel:+61280000000"
                        className="mt-2 inline-block text-sm font-medium text-accent hover:underline"
                      >
                        +61 479 033 056
                      </a>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="flex items-start gap-4 rounded-lg border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/10">
                      <MessageSquare className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        Quick Response
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        We typically respond within 2-4 hours during business
                        hours.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-muted/30 py-16">
        <div className="mx-auto max-w-[1320px] px-6 text-center">
          <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
            Ready to Start Your Property Journey?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Book a free consultation with our property experts and discover how
            we can help you achieve your investment goals.
          </p>
          <Button size="lg" className="mt-8">
            Schedule a Call
          </Button>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
