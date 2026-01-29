/**
 * Ensure that app\types\drink.ts and sanity\schemas\drink.ts are kept in sync.
 */

export type Drink = {
    _id: string
    _type: "drink"

    name: string
    price?: number
    description?: string

    image?: {
        _type: "image"
        asset: {
            _ref: string
            _type: "reference"
        }
    }
}
