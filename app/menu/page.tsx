import type { Metadata } from "next";
import { getDrinks } from "@/app/api/sanity";
import { DRINK_CATEGORIES, type Drink } from "@/app/types/drink";
import { urlFor } from "@/sanity/lib/image";
import DrinkCard from "@/app/components/drink-card";
import PageHeader from "@/app/components/page-header";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Phin-brewed Vietnamese coffee, strong matcha, and homemade syrups — the full Golden Tree menu.",
};

type Section = { key: string; title: string; drinks: Drink[] };

/**
 * Categories are optional in the CMS. If nobody has categorised anything yet we
 * render one flat grid rather than a lone "Uncategorised" heading.
 */
function toSections(drinks: Drink[]): Section[] {
  const known = DRINK_CATEGORIES.map(({ value, title }) => ({
    key: value,
    title,
    drinks: drinks.filter((drink) => drink.category === value),
  })).filter((section) => section.drinks.length > 0);

  const rest = drinks.filter(
    (drink) =>
      !drink.category ||
      !DRINK_CATEGORIES.some((category) => category.value === drink.category)
  );

  if (known.length === 0) {
    return rest.length > 0 ? [{ key: "all", title: "", drinks: rest }] : [];
  }

  return rest.length > 0
    ? [...known, { key: "more", title: "More", drinks: rest }]
    : known;
}

export default async function Menu() {
  const drinks = await getDrinks();
  const sections = toSections(drinks);

  return (
    <>
      <PageHeader
        eyebrow="The Menu"
        title="Everything we'd order ourselves."
        body="Strong coffee, honest sweetness, syrups cooked in our own kitchen. Prices and availability change with what we can get fresh — the menu below is always current."
      />

      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        {sections.length === 0 ? (
          <p className="py-16 text-center text-muted-foreground">
            The menu is being updated. Check back shortly.
          </p>
        ) : (
          <div className="space-y-20 lg:space-y-28">
            {sections.map((section) => (
              <section key={section.key}>
                {section.title ? (
                  <div className="mb-10 flex items-center gap-6">
                    <h2 className="font-display text-3xl font-light text-cream">
                      {section.title}
                    </h2>
                    <span className="h-px flex-1 bg-border" aria-hidden="true" />
                  </div>
                ) : null}

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {section.drinks.map((drink) => (
                    <DrinkCard
                      key={drink._id}
                      name={drink.name}
                      description={drink.description}
                      price={drink.price}
                      soldOut={drink.isAvailable === false}
                      imageUrl={
                        drink.image
                          ? urlFor(drink.image).width(800).height(1000).url()
                          : undefined
                      }
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
