/**
 * Ensure that app\types\drink.ts and sanity\schemas\drink.ts are kept in sync.
 */

import { defineField, defineType } from "sanity"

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
    }),
    // Potential additional fields:
    // allergenInfo - enum of common allergens,
    // categories - salty/sweet/caffeinated/fruity, etc 
    // isAvailable - used to toggle availability without deleting the item
  ],
})
