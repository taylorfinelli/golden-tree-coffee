import Link from "next/link";
import { getFeaturedDrinks } from "@/app/api/sanity";
import { urlFor } from "@/sanity/lib/image";
import DrinkCard from "./drink-card";
import SectionHeading from "./section-heading";

export default async function FeaturedDrinks() {
  const drinks = await getFeaturedDrinks(4);

  if (drinks.length === 0) return null;

  return (
    <section className="bg-ink-sheen py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Featured Drinks"
            title="The ones we're proud of."
          />
          <Link
            href="/menu"
            className="group text-[0.7rem] uppercase tracking-[0.22em] text-gold transition-colors hover:text-gold-light"
          >
            Full menu
            <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </Link>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {drinks.map((drink) => (
            <DrinkCard
              key={drink._id}
              name={drink.name}
              description={drink.description}
              price={drink.price}
              imageUrl={
                drink.image
                  ? urlFor(drink.image).width(800).height(1000).url()
                  : undefined
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
