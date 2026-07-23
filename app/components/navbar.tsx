"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "./logo";
import { navLinks } from "@/app/content/site";
import { cn } from "@/lib/utils";

export default function NavBar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Only the home page has a full-bleed hero for the bar to float over.
  const overHero = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Don't let the page scroll behind the mobile overlay
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const solid = scrolled || !overHero;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          solid
            ? "border-b border-border bg-ink/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <Logo className="text-cream" />

          <nav className="hidden items-center gap-9 md:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative py-1 text-[0.7rem] uppercase tracking-[0.22em] transition-colors duration-300",
                    "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100",
                    active
                      ? "text-gold after:scale-x-100"
                      : "text-cream/70 hover:text-cream"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/#find-us"
              className="border border-gold/60 px-5 py-2.5 text-[0.7rem] uppercase tracking-[0.22em] text-gold transition-colors duration-300 hover:bg-gold hover:text-ink"
            >
              Book Us
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
            className="p-2 text-cream md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-ink transition-opacity duration-300 md:hidden",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <div className="flex items-center justify-between px-6 py-4">
          <Logo className="text-cream" onClick={() => setIsOpen(false)} />
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
            className="p-2 text-cream"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex flex-col gap-2 px-6 pt-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="border-b border-border py-5 font-display text-3xl font-light text-cream"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#find-us"
            onClick={() => setIsOpen(false)}
            className="mt-8 bg-gold px-6 py-4 text-center text-[0.7rem] uppercase tracking-[0.22em] text-ink"
          >
            Book Us
          </Link>
        </nav>
      </div>
    </>
  );
}
