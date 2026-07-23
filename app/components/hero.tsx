import Image from "next/image";
import Link from "next/link";
import { hero } from "@/app/content/site";

export default function Hero() {
  return (
    <section className="relative flex min-h-[38rem] items-center overflow-hidden md:h-screen md:max-h-[54rem]">
      <Image
        src="/hero.png"
        alt="Vietnamese coffee dripping through a phin filter into a glass of condensed milk"
        fill
        priority
        sizes="100vw"
        className="animate-drift object-cover object-[65%_center]"
      />

      {/* Scrim: dark on the left where the type sits, clear over the phin */}
      <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/80 to-ink/10" />
      <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-ink/40" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24 lg:px-10">
        <div className="max-w-2xl">
          <p className="eyebrow animate-fade-in">{hero.eyebrow}</p>

          <h1 className="animate-fade-up delay-1 mt-6 font-display text-5xl font-light leading-[1.05] tracking-tight text-cream sm:text-6xl lg:text-7xl">
            {hero.headline[0]}
            <br />
            <span className="italic text-metallic">{hero.headline[1]}</span>
          </h1>

          <p className="animate-fade-up delay-2 mt-7 max-w-lg text-base leading-relaxed text-cream/70">
            {hero.body}
          </p>

          <div className="animate-fade-up delay-3 mt-10 flex flex-wrap items-center gap-4">
            <Link
              href={hero.primaryCta.href}
              className="bg-gold px-8 py-4 text-[0.7rem] uppercase tracking-[0.22em] text-ink transition-colors duration-300 hover:bg-gold-light"
            >
              {hero.primaryCta.label}
            </Link>
            <Link
              href={hero.secondaryCta.href}
              className="border border-cream/25 px-8 py-4 text-[0.7rem] uppercase tracking-[0.22em] text-cream transition-colors duration-300 hover:border-gold hover:text-gold"
            >
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute inset-x-0 bottom-8 z-10 hidden justify-center md:flex">
        <div className="h-14 w-px bg-linear-to-b from-transparent via-gold/50 to-transparent" />
      </div>
    </section>
  );
}
