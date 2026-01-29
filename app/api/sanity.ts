import { sanityFetch } from "@/sanity/lib/live"

export const getDrinks = async () => {
  const { data } = await sanityFetch({ query: `*[_type == "drink"]` })
  return data
}
