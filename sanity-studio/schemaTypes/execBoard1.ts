// sanity/execBoard.ts
import { defineType, defineField } from "sanity";

export const execBoard1 = defineType({
  name: "execBoard1",
  title: "Executive Board Page 2023/24",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Page Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "mainImage",
      title: "Main Page Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "teamSection",
      title: "Team Section",
      type: "text",
      rows: 2,
      initialValue: "These were the amazing people who started it all.",
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "mainImage",
    },
  },
});
