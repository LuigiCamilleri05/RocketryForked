import { type SchemaTypeDefinition } from 'sanity'
import { header } from './header'
import { tab } from './tab'
import { socialSidebar } from './socialSidebar'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [header, tab, socialSidebar],
}
