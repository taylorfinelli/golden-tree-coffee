/**
 * Ensure that app\types\drink.ts and sanity\schemas\drink.ts are kept in sync.
 */

import type { SanityImageSource } from "@sanity/image-url/lib/types/types";

export const DRINK_CATEGORIES = [
  { value: "coffee", title: "Coffee" },
  { value: "matcha-tea", title: "Matcha & Tea" },
  { value: "smoothies", title: "Smoothies & Blended" },
  { value: "seasonal", title: "Seasonal" },
] as const;

export type DrinkCategory = (typeof DRINK_CATEGORIES)[number]["value"];

export type Drink = {
  _id: string;
  _type: "drink";

  name: string;
  price?: number;
  description?: string;

  image?: SanityImageSource | null;

  category?: DrinkCategory;
  /** Surfaced in the Featured Drinks strip on the home page. */
  featured?: boolean;
  /** Lets the crew grey out a drink without deleting it. */
  isAvailable?: boolean;
  /** Manual sort within a category; lower sorts first. */
  displayOrder?: number;
};
