import Image from "next/image";
import { findUs, brand } from "@/app/content/site";
import SectionHeading from "./section-heading";

export default function FindUs() {
  return (
    <section id="find-us" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <div className="relative aspect-4/3 overflow-hidden border border-border">
          <Image
            src="/hero2.png"
            alt="A phin filter dripping coffee at a pop-up table"
            fill
            sizes="(min-width: 1024px) 40rem, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-ink/70 to-transparent" />
        </div>

        <div>
          <SectionHeading
            eyebrow={findUs.eyebrow}
            title={findUs.heading}
            body={findUs.body}
          />

          <dl className="mt-10 divide-y divide-border border-y border-border">
            {findUs.upcoming.map((event) => (
              <div
                key={`${event.date}-${event.name}`}
                className="flex flex-wrap items-baseline gap-x-6 gap-y-1 py-5"
              >
                <dt className="w-24 shrink-0 text-[0.7rem] uppercase tracking-[0.22em] text-gold">
                  {event.date}
                </dt>
                <dd className="flex-1">
                  <span className="font-display text-xl font-light text-foreground">
                    {event.name}
                  </span>
                  <span className="ml-3 text-sm text-muted-foreground">
                    {event.location}
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={findUs.cta.href}
              className="bg-gold px-8 py-4 text-[0.7rem] uppercase tracking-[0.22em] text-ink transition-colors duration-300 hover:bg-gold-light"
            >
              {findUs.cta.label}
            </a>
            <a
              href={brand.instagram}
              target="_blank"
              rel="noreferrer"
              className="border border-border px-8 py-4 text-[0.7rem] uppercase tracking-[0.22em] text-foreground transition-colors duration-300 hover:border-gold hover:text-gold"
            >
              {brand.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
