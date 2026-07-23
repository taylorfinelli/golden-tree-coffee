/**
 * Ensure that app\types\drink.ts and sanity\schemas\drink.ts are kept in sync.
 */

import { defineField, defineType } from "sanity"
import { DRINK_CATEGORIES } from "../../app/types/drink"

export const drink = defineType({
  name: "drink",
  title: "Drink",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: "price",
      title: "Price",
      type: "number",
      validation: Rule => Rule.min(0),
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      description: "Groups the drink on the menu page.",
      options: {
        list: DRINK_CATEGORIES.map(({ value, title }) => ({ value, title })),
        layout: "radio",
      },
    }),
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      description: "Show this drink in the Featured Drinks strip on the home page.",
      initialValue: false,
    }),
    defineField({
      name: "isAvailable",
      title: "Available",
      type: "boolean",
      description: "Turn off to mark a drink sold out without deleting it.",
      initialValue: true,
    }),
    defineField({
      name: "displayOrder",
      title: "Display order",
      type: "number",
      description:
        "Lower numbers sort first within a category. Leave blank to sort alphabetically.",
    }),
    // Potential additional field:
    // allergenInfo - enum of common allergens
  ],
  preview: {
    select: { title: "name", subtitle: "category", media: "image" },
  },
})
