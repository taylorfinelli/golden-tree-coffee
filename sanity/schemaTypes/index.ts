import { type SchemaTypeDefinition } from 'sanity'
import { drink } from '../schemas/drink'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [drink],
}
