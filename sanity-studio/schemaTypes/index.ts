import { type SchemaTypeDefinition } from 'sanity'
import { header } from './header'
import { tab } from './tab'
import { socialSidebar } from './socialSidebar'
import { homePage } from './homepage'
import { execBoard1 } from './execBoard1'
import { execBoard2 } from './execBoard2'
import { project1 } from './project1'
import { project2 } from './project2'
import { contactPage } from './contactPage'
import { partnersPage } from './partnersPage'
import { avionics } from './avionics'
import { marketing } from './marketing'
import { payload } from './payload'
import { propulsion } from './propulsion'
import { recovery } from './recovery'
import { safety } from './safety'
import { structures } from './structures'
import { aerodynamics } from './aerodynamics'
import { execBoard3 } from './execBoard3'
import { projectsPage } from './projectsPage'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    header,
    tab,
    socialSidebar,
    homePage,
    execBoard1,
    execBoard2,
    execBoard3,
    projectsPage,
    project1,
    project2,
    contactPage,
    partnersPage,
    avionics,
    marketing,
    payload,
    propulsion,
    recovery,
    safety,
    structures,
    aerodynamics,
  ],
}
