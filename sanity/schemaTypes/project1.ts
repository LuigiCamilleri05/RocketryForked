// sanity/projectsPage.ts
import { defineType, defineField } from "sanity";

export const project1 = defineType({
  name: "project1",
  title: "Projects Page 1",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Page Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "emblem",
      title: "Emblem Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "sectionTitle",
      title: "Section Title",
      type: "string",
      initialValue: "About the Project",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "rocketFigure",
      title: "Rocket Figure Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "contributorsTitle",
      title: "Contributors Section Title",
      type: "string",
      initialValue: "Contributors",
    }),
    defineField({
      name: "contributors",
      title: "Contributors",
      type: "array",
      of: [
        {
          type: "object",
          title: "Contributor",
          fields: [
            { name: "name", title: "Name", type: "string" },
          ],
          preview: {
            select: { title: "name"},
          },
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "emblem",
    },
  },
});
