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

  ],
  preview: {
    select: {
      title: "title",
      media: "emblem",
    },
  },
});
