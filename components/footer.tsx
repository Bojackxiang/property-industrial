import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"

const footerNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/investment-strategy", label: "Investment Strategy" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1320px] px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-serif text-xl font-bold tracking-tight">
              Dotcom Capital Group
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">
              An independent property advisory firm providing strategy-driven
              property guidance and end-to-end support for buyers, investors,
              and sellers across Sydney and Australia.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-primary-foreground/50">
              Navigation
            </h4>
            <ul className="mt-4 flex flex-col gap-3">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-primary-foreground/50">
              Services
            </h4>
            <ul className="mt-4 flex flex-col gap-3">
              <li className="text-sm text-primary-foreground/70">
                Property Buying Advisory
              </li>
              <li className="text-sm text-primary-foreground/70">
                Investment Strategy
              </li>
              <li className="text-sm text-primary-foreground/70">
                Selling Advisory
              </li>
              <li className="text-sm text-primary-foreground/70">
                Portfolio Management
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-primary-foreground/50">
              Contact
            </h4>
            <ul className="mt-4 flex flex-col gap-4">
              <li className="flex items-center gap-3 text-sm text-primary-foreground/70">
                <Phone className="h-4 w-4 shrink-0" />
                <a href="tel:+61479033056" className="hover:text-primary-foreground transition-colors">
                  +61 479 033 056
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-foreground/70">
                <Mail className="h-4 w-4 shrink-0" />
                <a
                  href="mailto:tim.lam@buildotcom.net"
                  className="hover:text-primary-foreground transition-colors"
                >
                  tim.lam@buildotcom.net
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-primary-foreground/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>Sydney, Australia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/10 pt-8 md:flex-row">
          <p className="text-xs text-primary-foreground/40">
            {new Date().getFullYear()} Dotcom Capital Group. All rights reserved.
          </p>
          <p className="text-xs text-primary-foreground/40">
            Sydney-based services with Australia-wide coverage
          </p>
        </div>
      </div>
    </footer>
  )
}
