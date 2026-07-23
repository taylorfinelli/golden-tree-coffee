import { sanityFetch } from "@/sanity/lib/live"
import type { Drink } from "@/app/types/drink"

const DRINK_FIELDS = `
  _id,
  _type,
  name,
  price,
  description,
  image,
  category,
  featured,
  isAvailable,
  displayOrder
`

// Unset displayOrder sorts last rather than first, then falls back to A–Z.
const DRINK_ORDER = `order(coalesce(displayOrder, 9999) asc, name asc)`

/**
 * Sanity is the source of truth for drinks, but a CMS outage shouldn't take the
 * whole site down — the surrounding pages degrade to "menu coming soon".
 */
async function fetchDrinks(filter: string): Promise<Drink[]> {
  try {
    const { data } = await sanityFetch({
      query: `*[_type == "drink" ${filter}] | ${DRINK_ORDER} { ${DRINK_FIELDS} }`,
    })
    return (data as Drink[] | null) ?? []
  } catch (error) {
    console.error("Failed to fetch drinks from Sanity:", error)
    return []
  }
}

export const getDrinks = () => fetchDrinks("")

/**
 * Featured drinks for the home page. Nothing flagged yet? Fall back to the
 * first few drinks so the section never renders empty.
 */
export const getFeaturedDrinks = async (limit = 4): Promise<Drink[]> => {
  const featured = await fetchDrinks("&& featured == true")
  if (featured.length > 0) return featured.slice(0, limit)

  const all = await getDrinks()
  return all.slice(0, limit)
}
