import Link from "next/link";
import { Instagram, Mail } from "lucide-react";
import { brand, navLinks, newsletter } from "@/app/content/site";
import Logo from "./logo";
import NewsletterForm from "./newsletter-form";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-espresso">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-20">
          <div>
            <Logo className="text-cream" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {brand.tagline} A pop-up built around the table, not the counter.
            </p>
            <div className="mt-7 flex items-center gap-4">
              <a
                href={brand.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="border border-border p-3 text-cream/70 transition-colors duration-300 hover:border-gold hover:text-gold"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${brand.email}`}
                aria-label="Email us"
                className="border border-border p-3 text-cream/70 transition-colors duration-300 hover:border-gold hover:text-gold"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <nav className="flex flex-col gap-4">
            <p className="eyebrow">Explore</p>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-cream/70 transition-colors duration-300 hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#find-us"
              className="text-sm text-cream/70 transition-colors duration-300 hover:text-gold"
            >
              Book Us
            </Link>
          </nav>

          <div>
            <p className="eyebrow">Newsletter</p>
            <h2 className="mt-4 font-display text-2xl font-light text-cream">
              {newsletter.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {newsletter.body}
            </p>
            <div className="mt-6">
              <NewsletterForm />
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {brand.name} {brand.suffix}. All
            rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            {brand.email}
          </p>
        </div>
      </div>
    </footer>
  );
}
