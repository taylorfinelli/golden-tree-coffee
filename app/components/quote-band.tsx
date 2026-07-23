import Image from "next/image";
import { quote } from "@/app/content/site";

export default function QuoteBand() {
  return (
    <section className="relative overflow-hidden py-28 lg:py-40">
      <Image
        src="/hero3.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-ink/85" />

      <figure className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <span
          className="font-display text-6xl leading-none text-gold/50"
          aria-hidden="true"
        >
          &ldquo;
        </span>
        <blockquote className="mt-4 font-display text-3xl font-light italic leading-snug text-cream sm:text-4xl">
          {quote.text}
        </blockquote>
        <figcaption className="eyebrow mt-8">{quote.attribution}</figcaption>
      </figure>
    </section>
  );
}
