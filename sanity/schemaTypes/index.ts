import { type SchemaTypeDefinition } from 'sanity'
import { header } from './header'
import { tab } from './tab'
import { socialSidebar } from './socialSidebar'
import { homePage } from './homepage'
import { about } from './about'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [header, tab, socialSidebar, homePage, about],
}
