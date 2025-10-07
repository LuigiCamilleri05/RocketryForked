import { type SchemaTypeDefinition } from 'sanity'
import { header } from './header'
import { tab } from './tab'
import { socialSidebar } from './socialSidebar'
import { homePage } from './homepage'
import { about } from './about'
import { execBoard1 } from './execBoard1'
import { execBoard2 } from './execBoard2'
import { project1 } from './project1'
import { project2 } from './project2'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [header, tab, socialSidebar, homePage, about, execBoard1, execBoard2, project1, project2],
}
