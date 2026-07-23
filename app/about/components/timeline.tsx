import { timeline } from "@/app/content/site";

export default function Timeline() {
  return (
    <ol className="relative">
      {/*
        The spine — a gold thread running the length of the story.
        Dots are w-2.5 (0.625rem), so their centre is left + 0.3125rem. The spine
        is anchored to that centre and pulled back half its own width.
      */}
      <span
        className="absolute left-[0.3125rem] top-2 bottom-2 w-px -translate-x-1/2 bg-linear-to-b from-gold/60 via-gold/25 to-transparent md:left-[7.3125rem]"
        aria-hidden="true"
      />

      {timeline.map((entry) => (
        <li
          key={entry.title}
          className="relative pb-14 pl-10 last:pb-0 md:pl-40"
        >
          <span
            className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full bg-gold ring-4 ring-background md:left-[7rem]"
            aria-hidden="true"
          />

          <p className="eyebrow md:absolute md:left-0 md:top-1 md:w-24 md:text-right">
            {entry.period}
          </p>

          <h3 className="mt-3 font-display text-2xl font-light text-cream md:mt-0">
            {entry.title}
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            {entry.body}
          </p>
        </li>
      ))}
    </ol>
  );
}
