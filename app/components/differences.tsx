import { differences } from "@/app/content/site";
import SectionHeading from "./section-heading";

export default function Differences() {
  return (
    <section className="on-cream bg-paper py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="What Makes Us Different"
          title={
            <>
              We&apos;d order every drink
              <br className="hidden sm:block" /> on this menu ourselves.
            </>
          }
        />

        {/* 1px grid gaps double as the dividing rules */}
        <div className="mt-16 grid gap-px border border-border bg-border sm:grid-cols-3">
          {differences.map((item, i) => (
            <div key={item.title} className="bg-background p-8 lg:p-10">
              <span className="font-display text-3xl font-light text-accent-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 font-display text-2xl font-normal text-foreground">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
