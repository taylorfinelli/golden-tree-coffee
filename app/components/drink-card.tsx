import Image from "next/image";
import { cn } from "@/lib/utils";

export function formatPrice(price?: number) {
  if (typeof price !== "number" || Number.isNaN(price)) return null;
  return `$${price.toFixed(2)}`;
}

export default function DrinkCard({
  name,
  description,
  price,
  imageUrl,
  soldOut = false,
  className,
}: {
  name: string;
  description?: string;
  price?: number;
  imageUrl?: string;
  soldOut?: boolean;
  className?: string;
}) {
  const formatted = formatPrice(price);

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden border border-border bg-card transition-colors duration-500 hover:border-gold/45",
        soldOut && "opacity-60",
        className
      )}
    >
      <div className="relative aspect-4/5 overflow-hidden bg-espresso">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={name}
            fill
            sizes="(min-width: 1280px) 22rem, (min-width: 768px) 33vw, 100vw"
            className={cn(
              "object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]",
              soldOut && "grayscale"
            )}
          />
        ) : (
          // No photo yet — the crew is reshooting the drinks
          <div className="flex h-full items-center justify-center bg-coffee">
            <span className="eyebrow opacity-50">Photo coming soon</span>
          </div>
        )}
        <div className="absolute inset-0 bg-linear-to-t from-card via-card/10 to-transparent" />

        {soldOut ? (
          <span className="absolute left-4 top-4 border border-cream/40 bg-ink/70 px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.22em] text-cream backdrop-blur-xs">
            Sold out
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline gap-3">
          <h3 className="font-display text-2xl font-light leading-none text-card-foreground">
            {name}
          </h3>
          <span
            className="h-px flex-1 translate-y-[-0.15em] bg-border"
            aria-hidden="true"
          />
          {formatted ? (
            <span className="text-sm tabular-nums text-gold">{formatted}</span>
          ) : null}
        </div>

        {description ? (
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
    </article>
  );
}
