import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { about } from "@/app/content/site";
import PageHeader from "@/app/components/page-header";
import SectionHeading from "@/app/components/section-heading";
import TreeMark from "@/app/components/tree-mark";
import Timeline from "./components/timeline";

export const metadata: Metadata = {
  title: "About",
  description:
    "Golden Tree Coffee is a Vietnamese coffee pop-up named for the tree that gathers a community around it.",
};

export default function About() {
  return (
    <>
      <PageHeader eyebrow={about.eyebrow} title={about.heading} />

      {/* Story */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div className="space-y-6">
            {about.body.map((paragraph, i) => (
              <p
                key={paragraph.slice(0, 24)}
                className={
                  i === 0
                    ? "font-display text-2xl font-light leading-relaxed text-cream"
                    : "text-base leading-relaxed text-muted-foreground"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="relative aspect-3/4 overflow-hidden border border-border">
            {/* TODO: swap for a real crew photo once the reshoot is done */}
            <Image
              src="/hero3.png"
              alt="Coffee dripping through a phin filter"
              fill
              sizes="(min-width: 1024px) 32rem, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* What the name means */}
      <section className="border-y border-border bg-espresso py-20 lg:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
          <TreeMark className="h-16 w-16 text-gold" />
          <h2 className="mt-8 font-display text-3xl font-light leading-snug text-cream sm:text-4xl">
            A tree that gives shade, and a tree that means good fortune.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            The mark is a stamp: a canopy, a trunk, and three blossoms for the
            golden shower tree. It stands for the two things we took the name
            from — the great tree at the center of a world that gathers everyone
            into its shade, and the gold trees of Vietnamese and Chinese
            tradition that stand for prosperity, longevity, and luck.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <SectionHeading eyebrow="Timeline" title="How we got here." />
        <div className="mt-16">
          <Timeline />
        </div>
      </section>

      {/* Close */}
      <section className="on-cream bg-paper py-20 lg:py-28">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h2 className="font-display text-3xl font-light text-foreground sm:text-4xl">
            Come find the table.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            We pop up most weekends, and we cater events. Bring a friend, or
            don&apos;t — you&apos;ll meet one.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/menu"
              className="bg-primary px-8 py-4 text-[0.7rem] uppercase tracking-[0.22em] text-primary-foreground transition-opacity duration-300 hover:opacity-90"
            >
              See the Menu
            </Link>
            <Link
              href="/#find-us"
              className="border border-border px-8 py-4 text-[0.7rem] uppercase tracking-[0.22em] text-foreground transition-colors duration-300 hover:border-accent-gold hover:text-accent-gold"
            >
              Book Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
