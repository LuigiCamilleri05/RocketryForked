import { defineType, defineField } from 'sanity'

export const structures = defineType({
  name: 'structures',
  title: 'Structures',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string' }),
    defineField({ name: 'introText', title: 'Intro Text', type: 'text' }),
    defineField({ name: 'hero', title: 'Hero Image', type: 'image' }),
    defineField({ name: 'contentTitle', title: 'Content Title', type: 'string' }),
    defineField({ name: 'content', title: 'Content', type: 'array', of: [{ type: 'block' }] }),
  ],
  preview: { select: { title: 'title', media: 'hero' } },
})
